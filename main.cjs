const {app,BrowserWindow,protocol,net,shell,session}=require('electron');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
protocol.registerSchemesAsPrivileged([{scheme:'grade',privileges:{standard:true,secure:true,supportFetchAPI:true,corsEnabled:true}}]);
const origin='grade://app';
const assets=new Set(['index.html','favicon.svg','favicon.ico','apple-touch-icon.png','icon-192.png','icon-512.png','icon-maskable-512.png','unit-catalog.csv','manifest.webmanifest']);
function external(url){try{const u=new URL(url);if(u.protocol==='https:' && ['handbook.monash.edu','www.monash.edu','github.com'].includes(u.host) && !u.username && !u.password)shell.openExternal(u.href).catch(()=>{});}catch{}}
function createWindow(){
  const win=new BrowserWindow({title:'Grade Calculator',width:1120,height:800,minWidth:360,minHeight:460,autoHideMenuBar:true,backgroundColor:'#f5f5f7',webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true,webSecurity:true}});
  win.webContents.setWindowOpenHandler(({url})=>{external(url);return {action:'deny'};});
  win.webContents.on('will-navigate',(e,url)=>{if(url!==origin+'/index.html'){e.preventDefault();external(url);}});
  win.webContents.on('will-attach-webview',e=>e.preventDefault());
  win.loadURL(origin+'/index.html');
}
app.whenReady().then(()=>{
  app.setAppUserModelId('app.gradecalculator.desktop');
  session.defaultSession.setPermissionRequestHandler((_wc,_permission,cb)=>cb(false));
  session.defaultSession.setPermissionCheckHandler(()=>false);
  protocol.handle('grade',req=>{const u=new URL(req.url);const file=u.pathname==='/'?'index.html':u.pathname.slice(1);if(u.hostname!=='app'||!assets.has(file))return new Response('Not found',{status:404});return net.fetch(pathToFileURL(path.join(__dirname,'website',file)).href).catch(()=>new Response('Not found',{status:404}));});
  createWindow();app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)createWindow();});
});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});
