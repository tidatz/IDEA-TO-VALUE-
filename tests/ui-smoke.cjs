// Run with Playwright and Chromium installed against a local guest build.
const {chromium}=require('playwright-core');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 for(const width of [390,1440,320]){
 const p=await browser.newPage({viewport:{width,height:width===1440?900:844},isMobile:width<700,hasTouch:width<700});
 p.setDefaultTimeout(9000);
 p.on('dialog',d=>d.accept());
 const check=async name=>{
 await p.waitForTimeout(160);
 const extra=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
 await p.screenshot({path:'/tmp/'+name+width+'.png',fullPage:true});
 console.log(width,name,extra);
 if(extra>1)throw Error('overflow');
 };
 const click=name=>p.getByRole('button',{name,exact:true}).first().click();
 await p.goto('http://127.0.0.1:3478/',{waitUntil:'networkidle'});
 await check('home');
 await click('Anza tathmini bure');
 for(let i=0;i<12;i++){
 await p.locator('.answer').nth(i%4).click();
 if(!i)await check('quiz');
 await click(i===11?'Hatua ya mwisho':'Endelea');
 }
 await p.locator('.contextChoice').first().click();
 await check('result');
 await click('Anza siku 7 bure');
 await p.locator('textarea').first().fill('Ninaweza kusaidia kuandika barua.');
 await click('Hifadhi kazi');
 await p.locator('.record').first().waitFor();
 await check('lesson');
 await click('Siku inayofuata');
 await click('Kazi ya leo');
 await p.locator('.today').waitFor();
 await check('today');
 await click('Hifadhi kwenye kifaa');
 await p.reload({waitUntil:'networkidle'});
 await p.getByText('Futa nakala').first().waitFor();
 await p.close();
 }
 }finally{await browser.close()}
})();
