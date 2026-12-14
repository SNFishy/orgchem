import { generateTextures, renderPortrait, type TexRequest } from "./texture";

interface Msg { id: number; req: TexRequest; portrait?: { size: number; atmo?: string; spin?: number } }

self.onmessage = (e: MessageEvent<Msg>) => {
  const { id, req, portrait } = e.data;
  const tex = generateTextures(req);
  if (portrait) {
    const px = renderPortrait(tex, portrait.size, portrait.atmo, portrait.spin);
    (self as unknown as Worker).postMessage({ id, portrait: px }, [px.buffer]);
    return;
  }
  const transfer = [tex.color.buffer, tex.height.buffer];
  if (tex.emissive) transfer.push(tex.emissive.buffer);
  if (tex.clouds) transfer.push(tex.clouds.buffer);
  (self as unknown as Worker).postMessage({ id, tex }, transfer as Transferable[]);
};
