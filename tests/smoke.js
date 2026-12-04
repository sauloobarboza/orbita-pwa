const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1365,height:900}});
 const errors=[];page.on('pageerror',e=>errors.push('PAGE '+e.message));page.on('console',m=>{if(m.type()==='error')errors.push('CONSOLE '+m.text())});
 page.setDefaultTimeout(15000);await page.route('https://fonts.googleapis.com/**',r=>r.abort());
 await page.goto('http://127.0.0.1:4173/',{waitUntil:'load'});
 await page.waitForFunction(()=>document.querySelector('#view .monthnav'),null,{timeout:15000}).catch(async()=>{throw Error('Tela não renderizou. body='+await page.locator('body').innerText()+'; errors='+errors.join('|')});
 async function launch(type,amount,desc,category){
   await page.locator('#fab').click();await page.locator('#f-val').fill(String(amount));await page.locator('#f-desc').fill(desc);await page.locator('#f-date').fill(new Date().toISOString().slice(0,10));
   if(type==='in')await page.getByRole('button',{name:'Entrada',exact:true}).click();
   await page.locator('#f-cat').selectOption({label:category});
   await page.getByRole('button',{name:'Lançar',exact:true}).click();
 }
 await launch('in',2500,'Salário de teste','Salário');
 await launch('out',800,'Compra mercado','Mercado');
 const body=await page.locator('#view').innerText();
 if(!body.includes('2.500'))throw Error('Entrada do mês não apareceu: '+body);
 if(!body.includes('800'))throw Error('Saída do mês não apareceu: '+body);
 if(!body.includes('Mercado'))throw Error('Categoria não aparece');
 await page.getByRole('button',{name:/Compra mercado/}).click();
 await page.locator('#f-val').fill('850');
 await page.locator('#f-cat').selectOption({label:'Alimentação'});
 await page.getByRole('button',{name:'Salvar',exact:true}).click();
 const updated=await page.locator('#view').innerText();
 if(!updated.includes('850')||!updated.includes('Alimentação'))throw Error('Edição não refletiu');
 await page.setViewportSize({width:390,height:844});
 if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Overflow horizontal mobile');
 if(errors.length)throw Error('Console JS: '+errors.join('; '));
 console.log('PASS: lançamento, totais, categoria, edição e responsividade');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});