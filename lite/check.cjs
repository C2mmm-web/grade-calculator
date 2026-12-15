const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = p => fs.readFileSync(p,'utf8');
const html = read('website/index.html');
const scripts = text => [...text.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
function load(names, ctx={}) {
  const code = names.map(n=>html.split('\n').find(l=>l.startsWith('function '+n+'('))).join('\n');
  vm.runInNewContext(code,ctx);
  return ctx;
}
test('parse the calculator and check offline assets',()=>{
  for(const page of [html]){
    assert.ok(scripts(page).length);
    scripts(page).forEach(src=>new vm.Script(src));
  }
  const assets=JSON.parse(read('website/sw.js').match(/const ASSETS = (\[.*?\])/)[1].replaceAll("'",'"'));
  for(const f of [...assets,...JSON.parse(read('website/manifest.webmanifest')).icons.map(i=>i.src)])
    assert.ok(fs.statSync('website/'+f).size);
});
test('weighted WAM, reverse target and invalid mark',()=>{
  const field=n=>({value:String(n),get valueAsNumber(){return Number(this.value)},setAttribute(){}});
  const ctx=load(['valid','format'],{syncRanges(){},base:[60,1,0,0,1].map(field),nextScore:field(90),target:field(0),message(){},hint:{},scoreHint:{},tr:k=>k});
  vm.runInNewContext(html.slice(html.indexOf('function update(){'),html.indexOf('base.forEach(el=>el.addEventListener')),ctx);
  ctx.driver=ctx.nextScore; ctx.update(); assert.equal(ctx.target.value,'80');
  ctx.driver=ctx.target; ctx.target.value='70';ctx.update();assert.equal(ctx.nextScore.value,'75');
  ctx.target.value='101';ctx.update();assert.equal(ctx.nextScore.value,'');
});
test('assessment weights, unfinished rows, grade thresholds',()=>{
  const {unitSummary,gradeFor}=load(['validText','unitSummary','gradeFor']);
  const rows=[{weight:'40',max:'20',score:'15'},{weight:'60',max:'100',score:''}];
  assert.equal(unitSummary({rows}).points,30);
  assert.equal(unitSummary({rows}).w,40);
  rows[1].weight='61';assert.equal(unitSummary({rows}),null);
  assert.deepEqual([49,50,60,70,80].map(gradeFor),['N','P','C','D','HD']);
});
test('catalog import and search',()=>{
  const ctx=load(['parseCSV','matchUnits']);
  ctx.catalog=ctx.parseCSV('code,title\r\nABC1234,"Math, test"\nABC1234,"Math, test"');
  assert.equal(ctx.catalog.length,1);
  assert.equal(ctx.matchUnits('abc 12')[0].title,'Math, test');
  assert.throws(()=>ctx.parseCSV('bad header'));
});
test('six sliders with bidirectional exam calculations and weight validation',()=>{
 const field=value=>({value:String(value),get valueAsNumber(){return Number(this.value)},style:{},classList:{remove(){}},after(r){this.range=r},setAttribute(){},addEventListener(k,fn){this[k]=fn},dispatchEvent(e){this[e.type]?.()}});
 const ids=['otherScore','otherWeight','examWeight','examTarget'], els={};
 ids.forEach((id,i)=>els[id]=field([70,60,40,80][i]));
 const get=id=>els[id]??=field(0);
 const ctx=load(['valid','validText','gradeFor','format'],{
   document:{querySelectorAll:()=>[],querySelector:get,createElement:()=>field(0)},$:get,examImport:null,tr:k=>k,translations:{en:{},zh:{}},Event,saveAll(){},
   message:(el,text)=>el.textContent=text,examFields:ids.map(get)
 });
 vm.runInNewContext(html.slice(html.indexOf('let simulate='),html.lastIndexOf("for(const k of ['wam','unit','exam']){$('tab-")),ctx);
 assert.equal(vm.runInNewContext('ranges.size',ctx),6);
 ctx.updateExam();assert.equal(els.examResult.value,'95');
 els.otherWeight.value='61';ctx.updateExam();assert.equal(els.examHint.textContent,'examWeightError');
 const set=(id,v)=>get(id).value=String(v);
 set('otherScore',80);set('otherWeight',50);set('examWeight',50);
 ctx.updateExam();assert.equal(els.examResult.value,'80');
 els.examResult.range.value='90';els.examResult.range.input();
 assert.equal(els.examTarget.value,'85');
 set('examResult',72.124);els.examResult.input();assert.equal(els.examTarget.value,'76.062');
 set('examTarget',70);els.examTarget.input();ctx.updateExam();assert.equal(els.examResult.value,'60');
 set('examTarget',99);ctx.updateExam();assert.equal(els.examHint.textContent,'examImpossible');
 set('examWeight',0);set('otherWeight',100);set('examResult',90);els.examResult.input();assert.equal(els.examTarget.value,'80');
});
test('My Units backup validation and duplicate IDs',()=>{
  const ctx=load(['validBackup','validYear','validTerm'],{wamFields:[{id:'current'}],examFields:[]});
  const unit={id:'test',name:'ABC1234',year:'2026',term:'S1',rows:[]};
  const b={format:'grade-calculator-backup',version:1,language:'en',theme:'dark',
    data:{inputs:{current:''},units:[unit],activeId:unit.id,driver:'target'}};
  assert.equal(ctx.validBackup(b),true);
  b.data.units.push(unit);assert.equal(ctx.validBackup(b),false);
});

test('language selection propagates both ways and survives reopening',()=>{
 const store=new Map(),noop=()=>{},element=()=>({dataset:{},setAttribute:noop,replaceChildren:noop,append:noop,querySelector:()=>element(),addEventListener(k,f){this[k]=f}})
 function open(file){
 const src=read('website/'+file+'.html'), parts=scripts(src),nodes={},get=k=>nodes[k]??=element(),doc={documentElement:{lang:'en',dataset:{}},getElementById:get,querySelector:get,querySelectorAll:()=>[],createElement:element,addEventListener:noop}
 const ctx={document:doc,window:{addEventListener:noop},navigator:{},matchMedia:()=>({matches:false,addEventListener:noop}),localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},$:get,effectiveTheme:()=> 'light'}
 for(const k of 'update updateUnit updateExam updateRowLabels renderUnitList updateCatalogStatus renderSuggestions renderMyUnits refreshSettings refreshSearchLabels refreshImportStatus renderPwa'.split(' '))ctx[k]=noop
 vm.createContext(ctx)
 const run=s=>vm.runInContext(s,ctx)
 run(parts[0])
 if(file==='index'){
 run(src.split('\n').filter(l=>/^(const translations=|Object.assign\(translations\.|let language=|const tr=|function savePreference|function setLanguage|\$\('language'\).addEventListener)/.test(l)).join('\n'))
 run('setLanguage(language)')
 }else run(parts[1])
 run(parts.at(-1))
 return {language:()=>doc.documentElement.lang,toggle:()=>file==='index'?get('language').click():get('lang').onclick(),sync:ctx.syncLocale}
 }
 const a=open('index'),b=open('index')
 assert.equal(a.language(),'en');assert.equal(b.language(),'en')
 a.toggle();b.sync();assert.equal(b.language(),'zh-CN');assert.equal(open('index').language(),'zh-CN')
 b.toggle();a.sync();assert.equal(a.language(),'en');assert.equal(open('index').language(),'en')
})

test('Native installation only',()=>{
 assert.doesNotMatch(html,/installApp|installHelp|downloadEntry|beforeinstallprompt|download\.html|pwa\.html|renderPwa|安装指导|安装方法/i);
 assert.match(html,/rel="manifest"/);
 assert.match(html,/serviceWorker.register/);
 new vm.Script(read('website/sw.js'));
});

test('all entry URLs prefer the current deployment and share an offline copy',async()=>{
 const scope='https://example.test/',events={},store=new Map(),requests=[];
 let offline=false,version='1.5.3';
 const cache={put:async(k,r)=>store.set(k,r),addAll:async()=>{}};
 const ctx={URL,Request,Response,console,self:{location:new URL(scope),registration:{scope},skipWaiting(){},addEventListener:(k,fn)=>events[k]=fn},
 caches:{open:async()=>cache,match:async k=>store.get(k)?.clone()},
 fetch:async(k,opts)=>{requests.push(k);assert.equal(opts.cache,'no-store');if(offline)throw Error('offline');return new Response('<meta name="grade-calculator-version" content="'+version+'">')}};
 vm.runInNewContext(read('website/sw.js'),ctx);
 let result;
 events.install({waitUntil:r=>result=r});await result;
 async function visit(path){
   events.fetch({request:{url:scope+path,method:'GET',mode:'navigate'},respondWith:r=>result=r});
   return (await result).text();
 }
 version='1.5.4';
 for(const path of ['','?review=1','index.html','index?other=1'])assert.ok((await visit(path)).includes(version));
 offline=true;assert.ok((await visit('?offline')).includes('1.5.4'));
 offline=false;version='1.5.5';assert.ok((await visit('')).includes(version));
 assert.ok(requests.every(k=>k===scope));
});
test('release markers agree and version comparisons are numeric',()=>{
 const version=JSON.parse(read('website/version.json')).version;
 assert.ok(html.includes('name="grade-calculator-version" content="'+version+'"'));
 assert.ok(read('website/sw.js').includes('lite-v'+version+"'"));
 const ctx={};vm.runInNewContext(html.slice(html.indexOf('function newerVersion'),html.indexOf('Object.assign(translations.en,{about:')),ctx);
 assert.ok(ctx.newerVersion('1.5.10','1.5.9'));
 for(const v of [version,'1.5.2','broken'])assert.equal(ctx.newerVersion(v,version),false);
});

test('My units deletes by ID, respects cancellation and preserves the active marks',()=>{
 const a={id:'a',name:'FIT',rows:[{score:'80'}]},b={id:'b',name:'FIT',rows:[{score:'90'}]};
 let accepted=false,saves=0;
 const noop=()=>{};
 const ctx={units:[a,b],activeId:'b',rows:b.rows,confirm:text=>{assert.match(text,/FIT/);return accepted},tr:k=>k,termLabel:u=>u.id,blankRows:()=>[],hideSuggestions:noop,renderUnitList:noop,renderRows:noop,updateUnit:noop,renderMyUnits:noop,saveAll:()=>saves++};
 vm.runInNewContext(html.slice(html.indexOf('function removeSavedUnit'),html.indexOf("$('deleteUnit').addEventListener"))+'\n'+html.split('\n').find(l=>l.startsWith('function activeUnit(')),ctx);
 ctx.removeSavedUnit('a');assert.equal(ctx.units.length,2);assert.equal(saves,0);
 accepted=true;ctx.removeSavedUnit('a');assert.equal(ctx.activeId,'b');assert.equal(ctx.rows,b.rows);
 ctx.units.push(a);ctx.removeSavedUnit('b');assert.equal(ctx.activeId,'a');assert.equal(ctx.rows,a.rows);
 ctx.removeSavedUnit('a');assert.equal(ctx.units[0].name,'');assert.equal(ctx.rows.length,0);assert.equal(saves,3);
});

test('compact numbers preserve significant decimals and blank entries',()=>{
 const c=load(['format','compactInput']);
 for(const [v,w] of [['80.000','80'],['76.500','76.5'],['76.818','76.818'],['0.010','0.01'],['0.000','0']]){
  assert.equal(c.format(Number(v)),w);assert.equal(c.compactInput(v),w);
 }
 assert.equal(c.compactInput(''),'');
});
test('About distinguishes newer, older, current and malformed deployment versions',()=>{
 const c={};vm.runInNewContext(html.slice(html.indexOf('function newerVersion'),html.indexOf('Object.assign(translations.en,{about:'))+html.split('\n').find(l=>l.startsWith('function versionState')),c);
 for(const [v,state] of [['1.5.6','updateReady'],['1.5.5','latest'],['1.5.4','ahead'],[null,'failedCheck']])assert.equal(c.versionState(v,'1.5.5'),state);
});
