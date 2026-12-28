import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage({viewport:{width:375,height:812},deviceScaleFactor:3,permissions:['clipboard-read','clipboard-write']})
p.setDefaultTimeout(2300)
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
await p.goto('http://localhost:5173/?mode=original')
const click=s=>p.locator(s).first().click()
await p.waitForSelector('.list')
await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))})
await p.screenshot({path:'baseline.png'})
for(const width of [320,375,390,430]){
 await p.setViewportSize({width,height:812})
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && document.querySelector('.number').getBoundingClientRect().right<document.querySelector('.balance img').getBoundingClientRect().left+6))
}
await click('.eye');await p.reload();await p.getByText('******').waitFor();await click('.eye')
await click('[aria-label="复制账号"]');await p.getByText('复制成功').waitFor()
assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),'1696790909')
await click('.tools button:last-child');await click('aside button')
await click('.tools button:last-child');await p.mouse.click(10,300)
for(const s of ['.tools button:first-child','.tools button:nth-child(2)','.person','.badge','.balance',...[1,2,3,4].flatMap(i=>['.quick','.list'].map(k=>k+' button:nth-child('+i+')'))]){
 await click(s);await p.waitForSelector('.detail,.finance')
 if(p.url().endsWith('/notification'))await click('.detail button')
 if(p.url().endsWith('/withdrawal')){await p.waitForSelector('.finance')}
 await click('h2 button');await p.waitForSelector('.list')
}
for(const i of [1,2,3,4]){await click('nav button:nth-child('+i+')');await p.waitForSelector('nav button.active:nth-child('+i+')')}
await p.goto('http://localhost:5173/?mode=h5')
await p.waitForSelector('.list');assert.equal(await p.locator('header,footer').count(),0)
assert.deepEqual(errors,[])
console.log('passed')
}finally{await b.close()}

