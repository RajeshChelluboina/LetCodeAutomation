import { expect } from "@playwright/test";
export class Alerts {
    constructor(page) {
        this.page = page;
        this.Alerts = page.locator(`//a[@href="/alert"]`);
        this.SimpleAlert = page.locator(`//button[@id="accept"]`);
        this.ConfirmAlert = page.locator(`//button[@id="confirm"]`);
        this.promptAlert = page.locator(`//button[@id="prompt"]`);
        this.verifyName = page.locator(`//p[@id="myName"]`);
        this.ModernPopup= page.locator(`//button[@id="modern"]`);
        this.ModernPopuAlert= page.locator(`//p[@class="title"]`);
        this.closeButton = page.locator(`//button[@aria-label="close"]`);

    }
    async clickOnAlert() {
        await this.Alerts.click();

        this.page.once('dialog', async (dialog) => {
            console.log("Simple Alert:", dialog.message());
            await dialog.accept();
        })
        await this.SimpleAlert.click();

    }

    async PrintTextFromAlert() {
        let alertText = "";
        this.page.once('dialog', async (dialog) => {
            alertText = dialog.message();
            console.log("Alert Text:", alertText);
            await dialog.dismiss();
        });

        await this.ConfirmAlert.click();

        return alertText;
    }
    async enterTextToAlert(name){
        this.page.once('dialog', async(dialog)=>{
            await dialog.accept(name);
        });
        await this.promptAlert.click();
        await expect(this.verifyName).toHaveText(`Your name is: ${name}`);
    }
    async moderAlert (){
       await  this.ModernPopup.click();
        await expect(this.ModernPopuAlert).toContainText(`Modern Alert - Some people address me as sweet alert as well`);
        await this.closeButton.click();
        

    }


}