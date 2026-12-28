import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage({viewport:{width:375,height:812},deviceScaleFactor:3})
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
p.setDefaultTimeout(3000)
const go=async demo=>{await p.goto('http://localhost:5173/?demo='+demo);await p.waitForSelector('.skeleton',{state:'hidden'});await p.waitForSelector('.cash')}
const click=s=>p.locator(s).first().click()
const press=s=>p.getByText(s,{exact:true}).first().click()
const see=s=>p.getByText(s,{exact:true}).first().waitFor()
await go('normal')
await see('785,677.89')
await p.waitForTimeout(400)
await p.screenshot({path:'preview.png'})
await click('.fold');await click('.privacy')
assert(!(await p.locator('.fund').innerText()).includes('.00'))
await click('.breakdown button');await see('什么是待结算金额？');await click('.close');await click('.privacy')
await p.waitForTimeout(350)
await p.screenshot({path:'expanded.png',fullPage:true})
for(const width of [320,375,390,430]){
 await p.setViewportSize({width,height:812})
 assert(await p.evaluate(()=>document.querySelector('.sum').getBoundingClientRect().right<document.querySelector('.fund img').getBoundingClientRect().left && document.querySelector('.fund').scrollWidth<=document.querySelector('.fund').clientWidth))
}
for(const demo of ['normal','timeout','fail','return']){
 if(demo!=='normal')await go(demo)
 await click('.cash button')
 await p.fill('input','600000');await press('使用最大金额');assert.equal(await p.inputValue('input'),'560000.00')
 await p.fill('input','10000');await press('下一步');await press('返回修改');await p.waitForSelector('dialog',{state:'detached'})
 assert.equal(await p.inputValue('input'),'10000')
 await press('下一步');await press('确认提现');await see('正在提交提现申请')
 if(demo==='timeout')await press('查询结果')
 if(demo==='fail'){await see('提现申请失败');continue}
 await see('提现申请已提交')
 await press('返回我的');await see('550,000.00');await click('.progress');await click('.finance button.line:last-child')
 await press('查看进度');await see(demo==='return'?'已退回':'已到账')
 await press('返回我的');await see(demo==='return'?'785,677.89':'775,677.89')
}
for(const demo of ['error','partial','zero','all','locked']){
 await go(demo)
 if(['error','partial'].includes(demo)){await press('重新加载');await see('560,000.00')}
 else await see(demo==='all'?'提现':'暂不可提现')
}
assert.deepEqual(errors,[])
console.log('flow passed')
}finally{await b.close()}
