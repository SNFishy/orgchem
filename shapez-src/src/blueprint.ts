// Reads a shapez 2 blueprint code ("SHAPEZ2-<version>-<base64 gzip JSON>$") and counts what's in it.
// The format isn't officially documented, so anything unexpected just returns null.

export interface BlueprintInfo { kind: string; version: string; buildings: Record<string, number>; total: number; islands: number }

async function gunzip(bytes: Uint8Array): Promise<string> {
  const ds = new DecompressionStream("gzip");
  const out = new Response(new Blob([bytes as unknown as BlobPart]).stream().pipeThrough(ds));
  return out.text();
}

/** Turns "BeltDefaultForwardInternalVariant" into "Belt". */
export function buildingName(t: string) {
  const base = t.replace(/InternalVariant$/, "").replace(/(Default|Forward|Left|Right|Mirrored|Variant|Internal)+/g, " ").trim();
  const first = base.split(/\s+/)[0] || t;
  return first.replace(/([a-z])([A-Z])/g, "$1 $2");
}

export async function readBlueprint(code: string): Promise<BlueprintInfo | null> {
  const m = code.trim().match(/^SHAPEZ2-(\d+)-([A-Za-z0-9+/=_-]+)\$?$/);
  if (!m) return null;
  try {
    const bin = atob(m[2].replace(/-/g, "+").replace(/_/g, "/"));
    const json = JSON.parse(await gunzip(Uint8Array.from(bin, c => c.charCodeAt(0))));
    const buildings: Record<string, number> = {};
    let islands = 0;
    const walk = (o: unknown, inIsland = false) => {
      if (Array.isArray(o)) { o.forEach(x => walk(x, inIsland)); return; }
      if (!o || typeof o !== "object") return;
      const r = o as Record<string, unknown>;
      if (typeof r.T === "string" && ("X" in r || "Y" in r || "R" in r || Object.keys(r).length <= 6)) {
        if (r.B && typeof r.B === "object") { islands++; walk(r.B, true); return; }
        const name = buildingName(r.T);
        buildings[name] = (buildings[name] ?? 0) + 1;
        return;
      }
      Object.values(r).forEach(v => walk(v, inIsland));
    };
    walk(json.BP ?? json);
    const total = Object.values(buildings).reduce((a, b) => a + b, 0);
    return { kind: String((json.BP?.$type ?? "Building")), version: m[1], buildings, total, islands };
  } catch { return null; }
}

/** Blueprint point cost to paste (shapez2.wiki.gg/wiki/Blueprints): ceil((machines − 1)^1.3) × difficulty multiplier. */
export const pasteCost = (machines: number, multiplier = 1) => (machines <= 1 ? 0 : Math.ceil(Math.pow(machines - 1, 1.3)) * multiplier);
