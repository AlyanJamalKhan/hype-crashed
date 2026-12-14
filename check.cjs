const { chromium }=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN});
 try {
 const page=await browser.newPage({reducedMotion:'reduce'});
 const errors=[];
 page.on('pageerror',err=>errors.push(err.message));
 for(const [width,height] of [[1440,900],[390,844],[320,620],[768,1024],[844,390]]){
  await page.setViewportSize({width,height});
  await page.goto('http://127.0.0.1:3210/');
  const check=async name=>{
   await page.evaluate(()=>document.fonts.ready);
   assert(await page.evaluate(()=>{
    const logo=document.querySelector('.brand img');
    return logo.naturalWidth===512 && document.querySelector('link[rel="icon"]')?.href===logo.src;
   }), 'Header and favicon should use the studio logo');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+width);
   if(process.env.SHOTS) await page.screenshot({path:process.env.SHOTS+'/'+name+width+'.png'});
  };
  await check('home');
  const brand=await page.locator('.brand').boundingBox();
  const contact=await page.locator('.contact').boundingBox();
  assert(brand.x+brand.width+8<=contact.x, 'Brand and contact need clearance at '+width);
  await page.locator('.play').click();
  await page.waitForURL('**/#games');
  await check('games');
  await page.locator('nav a[href="/privacy"]').click();
  await page.waitForURL('**/privacy');
  await check('privacy');
  assert.equal(await page.locator('.contact').getAttribute('href'),'mailto:alyanjamalkhattak@gmail.com');
  await page.locator('main a[href="/"]').click();
  await page.waitForURL('http://127.0.0.1:3210/');
  console.log(width,'passed');
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
