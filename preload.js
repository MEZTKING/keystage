'use strict';
const { contextBridge, ipcRenderer } = require('electron');
// Narrow bridge: the page can ask for save/open dialogs, but never names a path itself.
contextBridge.exposeInMainWorld('ks', {
  desktop: true,
  saveFile: (name, data) => ipcRenderer.invoke('save-file', String(name), data),
  saveFolder: (files, label) => ipcRenderer.invoke('save-folder', files, String(label)),
  saveProject: (json, saveAs, name) => ipcRenderer.invoke('save-project', { json: String(json), saveAs: !!saveAs, name: String(name || '') }),
  openProject: () => ipcRenderer.invoke('open-project'),
  openMidi: kind => ipcRenderer.invoke('open-midi', kind === 'score' ? 'score' : 'midi'),
  openAudio: (title) => ipcRenderer.invoke('open-audio', typeof title === 'string' ? title : ''),
  acceptOpen: token => ipcRenderer.invoke('accept-open', String(token)),
  newDoc: () => ipcRenderer.invoke('new-doc'),
  docPath: () => ipcRenderer.invoke('doc-path'),
  confirmDiscard: () => ipcRenderer.invoke('confirm-discard'),
  setDirty: d => ipcRenderer.send('set-dirty', !!d),
  setTitle: t => ipcRenderer.send('set-title', String(t)),
  closeNow: () => ipcRenderer.send('close-now'),
  reveal: p => ipcRenderer.send('reveal', String(p)),
  version: () => ipcRenderer.invoke('version'),
  onMenu: f => ipcRenderer.on('menu', (e, c) => f(String(c))),
  onOpenFile: f => ipcRenderer.on('open-file', (e, o) => f(o)),
  onImportMidi: f => ipcRenderer.on('import-midi', (e, o) => f(o)),
  onNotice: f => ipcRenderer.on('notice', (e, m) => f(String(m))),
  phoneStart: sounds => ipcRenderer.invoke('phone-start', { sounds }),
  phoneStop: () => ipcRenderer.invoke('phone-stop'),
  phoneInfo: () => ipcRenderer.invoke('phone-info'),
  onPhone: f => ipcRenderer.on('phone', (e, m) => f(m))
});
