import { expect } from "@playwright/test";
export class windows {
    constructor(page){
this.page=page;
this.newPage= null;
this.context=page.context();
this.windowspage = page.locator(`//a[@href="/window"]`);
this.HomePage= page.locator(`//button[@id="home"]`);
this.MultipleWindows = page.locator(`//button[@id="multi"]`);

    }
    async enterWindowsPage(){
       await this.windowspage.click();
    }
    async clickHomePage() {
        const [newPage] = await Promise.all([
            this.context.waitForEvent('page'),
            this.HomePage.click()
        ]);
        await newPage.waitForLoadState();
        console.log(await newPage.title());
        this.newPage=newPage
       //await this.page.close();
        //await newPage.close();
    }
    async ClosePage(){
        await this.page.close();
        await this.newPage.close();
    }
    async ClickMultipleWindows (){
await this.MultipleWindows.click();
const pages =this.context.pages();

for (const p of pages) {
  await p.waitForLoadState();
  console.log(await p.title());

}
    }
    
}