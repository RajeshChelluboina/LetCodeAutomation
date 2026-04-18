import { expect } from "@playwright/test";
export class elements {
    constructor(page){
        this.page=page;
        this.Elements = page.locator(`//a[@href="/elements"]`);
        this.inputemail = page.locator(`//input[@name="username"]`);
        this.searchButton = page.locator(`//button[@id="search"]`);
        this.image =page.locator(`//img[@alt="User avatar"]`);
       this.PublicRepos = page.locator('//p[normalize-space()="Public Repos"]/following-sibling::p[1]');


        
    }
    async enterToElements (){
        await this.Elements.click();
    }
    async search(nAME){
        await this.inputemail.fill(nAME);
        await this.searchButton.click();
        await expect(this.image).toBeVisible();
    }
    async countElements() {
    const text = await this.PublicRepos.textContent();
    console.log(text.trim());

    }
}

