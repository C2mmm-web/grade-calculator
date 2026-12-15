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
  const ctx=load(['valid','format'],{base:[60,1,0,0,1].map(field),nextScore:field(90),target:field(0),message(){},hint:{},scoreHint:{},tr:k=>k});
  vm.runInNewContext(html.slice(html.indexOf('function update(){'),html.indexOf('base.forEach(el=>el.addEventListener')),ctx);
  ctx.driver=ctx.nextScore; ctx.update(); assert.equal(ctx.target.value,'80.000');
  ctx.driver=ctx.target; ctx.target.value='70';ctx.update();assert.equal(ctx.nextScore.value,'75.000');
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
test('exam target and incorrect weights',()=>{
  const els={examTarget:{value:'80'},examGrade:{},examHint:{},examResult:{classList:{remove(){},add(){}}}};
  const ctx=load(['valid','validText','gradeFor','format','updateExam'],{
    document:{querySelectorAll:()=>[]},$:id=>els[id],examImport:null,tr:k=>k,
    message:(el,text)=>el.textContent=text,
    examFields:[70,60,40,80].map(n=>({value:String(n),valueAsNumber:n,setAttribute(){}}))
  });
  ctx.updateExam();assert.equal(els.examResult.textContent,'95.000');
  ctx.examFields[1].valueAsNumber=61;ctx.updateExam();
  assert.equal(els.examHint.textContent,'examWeightError');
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
