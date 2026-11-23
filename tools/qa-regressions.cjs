// Run with an existing Playwright installation: node tools/qa-regressions.cjs
// PLAYWRIGHT_MODULE and BROWSER_EXECUTABLE may point to an existing runtime.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../app/nova-finance.html'), 'utf8');
const url = 'http://localhost/';
const key = 'nova_v23_testdata';

async function run() {
    const browser = await chromium.launch({ executablePath: process.env.BROWSER_EXECUTABLE });
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    try {
        const probe = 'function Probe(){const app=useApp();useLayoutEffect(()=>{window.qa=app;});return null;}';
        await context.route(url, route => route.fulfill({ contentType: 'text/html', body: html
            .replace('function RestoreBoundary()', probe + 'function RestoreBoundary()')
            .replace('<AppProvider><AppShell /></AppProvider>', '<AppProvider><Probe/><AppShell /></AppProvider>') }));
        const page = await context.newPage();
        await page.goto(url);
        await page.waitForFunction(() => window.qa?.state.ready);
        await page.locator('.motion-intro').waitFor({state:'detached'});
        const invoke = (name, ...args) => page.evaluate(([name, args]) => window.qa[name](...args), [name,args]);
        const state = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
        assert.equal((await state()).balance, 0);
        await invoke('addIncome', 100, 'Start');
        await invoke('addIncome', '10,00', 'Einzahlung');
        await invoke('addExpense', 20, 'Einkauf', 'Essen', 'utensils');
        assert.equal((await state()).balance, 90);
        const expenseId = (await state()).transactions[0].id;
        await page.evaluate(id => Promise.all([window.qa.deleteTx(id),window.qa.deleteTx(id)]), expenseId);
        assert.equal((await state()).balance, 110);
        await page.evaluate(() => Promise.all(['A','B'].map(name => window.qa.addExpense(80,name,'Essen','utensils'))));
        assert.equal((await state()).balance, 30);
        for (const value of ['-10','0','0,001','1,2,3','abc','9007199254740992']) {
            assert.equal(await invoke('addIncome',value,'ungültig'),false);
            assert.equal(await invoke('addExpense',value,'ungültig','Essen','utensils'),false);
        }
        const before = await state();
        await page.evaluate(k => {
            const write = Storage.prototype.setItem;
            Storage.prototype.setItem = function(name,value) {
                if (name===k) throw new DOMException('Test','QuotaExceededError');
                write.call(this,name,value);
            };
        },key);
        assert.equal(await invoke('addIncome',1,'Speichertest'),false);
        assert.deepEqual(await state(),before);
        await page.reload();
        await page.waitForFunction(() => window.qa?.state.ready);
        assert.equal((await state()).balance,30);
        await page.locator('.motion-intro').waitFor({state:'detached'});
        const start = page.locator('.home-actions').getByRole('button',{name:'Einzahlen',exact:true});
        await start.click();
        const dialog = page.getByRole('dialog',{name:'Geld hinzufügen'});
        assert.equal(await dialog.getAttribute('aria-modal'),'true');
        const first = dialog.getByRole('button').first();
        const last = dialog.getByRole('button').last();
        await last.focus();
        await page.keyboard.press('Tab');
        assert(await first.evaluate(e => document.activeElement===e));
        await page.keyboard.press('Shift+Tab');
        assert(await last.evaluate(e => document.activeElement===e));
        await page.keyboard.press('Escape');
        await dialog.waitFor({state:'detached'});
        assert(await start.evaluate(e => document.activeElement===e));
        await page.getByRole('button',{name:'Rechner öffnen'}).waitFor();
        await page.getByRole('button',{name:'Benachrichtigungen öffnen'}).waitFor();
        const invalid = {...before, transactions: [{...before.transactions[0],amount:-20}]};
        await page.evaluate(([k,s]) => localStorage.setItem(k,JSON.stringify(s)),[key,invalid]);
        await page.reload();
        await page.getByRole('button',{name:'Originaldaten herunterladen'}).waitFor();
        assert.deepEqual(await state(),invalid);
        page.once('dialog',d => d.accept());
        await page.locator('input[type=file]').setInputFiles({name:'synthetisch.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(before))});
        await page.waitForFunction(() => window.qa?.state.ready);
        assert.equal((await state()).balance,30);
        const reload = async () => {
            await page.reload();
            await page.waitForFunction(() => window.qa?.state.ready);
            await page.locator('.motion-intro').waitFor({state:'detached'});
        };
        await reload();
        const legacy = {...before, balance:267, totalIncome:800, totalExpenses:533,
            savingsGoal:{name:'Altziel',current:150,target:500}, transactions:[{
                id:'alt',type:'expense',amount:150,merchant:'Sparziel: Altziel',
                category:'Sparen',icon:'target',date:new Date().toISOString()
            }]};
        const withdrawal = {...legacy, balance:277, totalIncome:810,
            savingsGoal:{...legacy.savingsGoal,current:140}, transactions:[
                {...legacy.transactions[0],id:'entnahme',type:'income',amount:10}, ...legacy.transactions
            ]};
        await page.evaluate(([k,s]) => localStorage.setItem(k,JSON.stringify(s)), [key,withdrawal]);
        await reload();
        assert.equal(await invoke('deleteTx','entnahme'),true);
        assert.equal((await state()).savingsGoal.current,150);
        assert.equal((await state()).balance,267);
        await page.evaluate(([k,s]) => localStorage.setItem(k,JSON.stringify(s)), [key,legacy]);
        await reload();
        assert.equal(await invoke('savePocket',{action:'close',id:'legacy-savings'}),'');
        assert.equal(await invoke('deleteTx','alt'),false);
        assert.equal((await state()).balance,417);
        assert.equal((await state()).transactions.length,2);
        await invoke('resetAll');
        assert.equal((await state()).balance,0);
        assert.deepEqual((await state()).wishlist,[]);
        assert.deepEqual((await state()).transactions,[]);
        await invoke('addIncome','0,10','A');
        await invoke('addIncome','0,20','B');
        await invoke('addExpense','0,30','C','Essen','utensils');
        assert.equal((await state()).balance,0);
        await page.getByRole('button',{name:'Rechner öffnen'}).click();
        const calc = page.locator('.motion-screen.fixed[data-open=true]');
        const ops = calc.locator('div.grid.grid-cols-6 button');
        const digits = async number => {
            for (const digit of number) await calc.getByRole('button',{name:digit,exact:true}).click();
        };
        await digits('8'); await ops.nth(4).click(); await digits('0'); await ops.nth(5).click();
        await calc.getByText('Nicht durch 0 teilbar',{exact:true}).waitFor();
        await digits('1000'); await ops.nth(1).click(); await digits('0'); await ops.nth(5).click();
        await ops.nth(1).click(); await digits('1'); await ops.nth(5).click();
        await calc.getByText('1.001',{exact:true}).waitFor();
        await reload();
        await page.addStyleTag({content:'html{font-size:200% !important}'});
        assert(await page.locator('.home-header button').evaluateAll(items =>
            items.every(item => item.getBoundingClientRect().right <= innerWidth + 1)));
        await invoke('updateProfilePic','data:image/png;base64,AAAA');
        await page.locator('[data-intro-target]').click();
        const settings = page.locator('.motion-settings[data-open=true]');
        await page.waitForFunction(() => document.querySelector('img[alt="Profil"][class*="w-24"]')?.naturalWidth > 0);
        await settings.locator('input[type=file]').first().setInputFiles({
            name:'defekt.png', mimeType:'image/png', buffer:Buffer.from('test')
        });
        await page.getByText(/Das Profilbild konnte nicht geladen werden/).waitFor();
        assert.equal((await state()).profilePic,'data:image/png;base64,AAAA');
        await reload();
        await page.locator('.home-actions').getByRole('button',{name:'Ausgabe',exact:true}).click();
        const form = page.getByRole('dialog',{name:'Ausgabe hinzufügen'});
        await form.locator('input').first().fill('-10');
        await form.getByRole('alert').waitFor();
        await form.locator('input').nth(1).fill('Test');
        await form.getByRole('button',{name:'Betrag eingeben',exact:true}).click();
        assert.equal((await state()).balance,0);
        await context.route('https://**/*',route => route.abort());
        await page.reload();
        await page.getByRole('status').getByText(/Internetverbindung/).or(page.getByText(/Falls die App nicht startet/)).first().waitFor();
        console.log('PASS booking, cents, duplicate reversal, concurrent expenses, quota, reload, modal focus, recovery and CDN fallback');
    } finally {
        await browser.close();
    }
}
run().catch(error => { console.error(error); process.exitCode=1; });
