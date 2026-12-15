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
test('parse both pages and check offline assets',()=>{
  for(const page of [html, read('website/download.html')]){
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
test('four distinct direct downloads in generated site',()=>{
  const repo='C2mmm-web/grade-calculator',tag='desktop-v1.4.0-test';
  require('node:child_process').execFileSync(process.execPath,['scripts/prepare-website.cjs',repo,tag]);
  const dl=read('netlify-site/download.html');
  assert.ok(dl.includes('https://github.com/'+repo+'/releases/download/'+tag+'/'));
  assert.ok(read('netlify-site/sw.js').includes(tag));
  const files=[...dl.matchAll(/data-file="([^"]+)"/g)].map(x=>x[1]);
  assert.equal(files.length,4);
  for(const arch of ['arm64','x64'])for(const os of ['mac','win'])
    assert.ok(files.includes(require('../package.json').build[os].artifactName.replace('${arch}',arch)));
});
