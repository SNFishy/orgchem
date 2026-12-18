// Gives the launcher page (and only it) a way to ask the launcher to open an app by its id.
const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("revisionDesktop", {
  status: () => ipcRenderer.invoke("status"),
  open: (id, hash, mode) => ipcRenderer.invoke("open", String(id), String(hash ?? ""), String(mode ?? "auto")),
  download: (id) => ipcRenderer.invoke("download", String(id)),
});
