import {expect} from "@playwright/test";
 export class  letCodebuttonInputs {
    constructor(page){
        this.page=page;
        this.workSpace = page.getByText('Work-Space');
        this.clickButtons= page.getByText(`Click`);
        this.buttonTitle=page.locator(`//h1[@class="title has-text-centered is-pulled-left"]`);

    }
    async buttonsPage(){
        await this.workSpace.click();
        await this.clickButtons.click();
        await expect(this.buttonTitle).toBeVisible();
    }
 }