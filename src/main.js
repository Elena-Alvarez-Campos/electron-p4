//backend aquí :)
const {BrowserWindow, ipcMain} = require('electron');
function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 700,
        webPreferences:{
            preload: path.join(__dirname,'preload.js')
        }
    })
    win.loadFile('src/index.html')
}
ipcMain.handle('new-task', async (e, task)=>{
    try{
        const newT =await Task.create({
            
        })
    }
})