// Supabase Edge Function: your shapez 2 Steam achievements.
// The Steam Web API key stays here as a secret (STEAM_API_KEY) and is never sent to the browser.
// Deploy: Supabase dashboard → Edge Functions → Deploy a new function → name it "steam-achievements",
// paste this file, then Edge Functions → Secrets → add STEAM_API_KEY (get one at https://steamcommunity.com/dev/apikey).
const APP = 2162800; // shapez 2
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
  try {
    const key = Deno.env.get("STEAM_API_KEY");
    if (!key) return json({ error: "STEAM_API_KEY secret isn't set" }, 500);
    const { profile } = await req.json();
    let id = String(profile ?? "").trim();
    // Accept a 17-digit id, a profile URL, or a custom URL name.
    const m = id.match(/steamcommunity\.com\/(id|profiles)\/([^/?#]+)/);
    if (m) id = m[2];
    if (!/^\d{17}$/.test(id)) {
      const r = await fetch(`https://api.steampowered.com/ISteamUser/ResolveVanityURL/v1/?key=${key}&vanityurl=${encodeURIComponent(id)}`).then(r => r.json());
      if (r?.response?.success !== 1) return json({ error: "Couldn't find that Steam profile" }, 404);
      id = r.response.steamid;
    }
    const [mine, schema, global] = await Promise.all([
      fetch(`https://api.steampowered.com/ISteamUserStats/GetPlayerAchievements/v1/?appid=${APP}&key=${key}&steamid=${id}&l=english`).then(r => r.json()),
      fetch(`https://api.steampowered.com/ISteamUserStats/GetSchemaForGame/v2/?appid=${APP}&key=${key}&l=english`).then(r => r.json()),
      fetch(`https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v2/?gameid=${APP}`).then(r => r.json()),
    ]);
    if (!mine?.playerstats?.success) return json({ error: mine?.playerstats?.error ?? "Steam didn't return achievements. Is the profile's game details set to public?" }, 403);
    const pct = new Map<string, number>((global?.achievementpercentages?.achievements ?? []).map((a: { name: string; percent: string }) => [a.name, Number(a.percent)]));
    const got = new Map<string, number>(mine.playerstats.achievements.map((a: { apiname: string; achieved: number; unlocktime: number }) => [a.apiname, a.achieved ? a.unlocktime : 0]));
    const list = (schema?.game?.availableGameStats?.achievements ?? []).map((a: { name: string; displayName: string; description?: string; icon: string; icongray: string; hidden: number }) => ({
      id: a.name, name: a.displayName, description: a.description ?? "", icon: a.icon, iconGray: a.icongray, hidden: !!a.hidden,
      unlocked: (got.get(a.name) ?? 0) > 0, unlockTime: got.get(a.name) || null, globalPercent: pct.get(a.name) ?? null,
    }));
    return json({ steamid: id, achievements: list });
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
});
