const {contextBridge,ipcRenderer}=require('electron');contextBridge.exposeInMainWorld('xoyz',{launch:()=>ipcRenderer.invoke('launch'),overlay:s=>ipcRenderer.invoke('overlay',s)});
