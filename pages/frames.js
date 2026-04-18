import {expect} from "@playwright/test";
export class frames{
    constructor (page){
        this.page=page;
        this.framesButton = page.locator(`//a[@href="/frame"]`);
        this.frame = page.frameLocator(`//iframe[@id="firstFr"]`);
        this.FName=this.frame.locator(`//input[@name="fname"]`);
        this.SName=this.frame.locator(`//input[@name="lname"]`);
        this.text=this.frame.locator(`//p[@class="title has-text-info"]`);
        this.iframe=this.frame.frameLocator(`//iframe[@src="innerframe"]`);
        this.emailId=this.iframe.locator(`//input[@placeholder="Enter email"]`);

    }
    async clickOnFrames (Fname,Lname,EmailId){
        await this.framesButton.click();
        await this.FName.fill(Fname);
        await this.SName.fill(Lname);
        await expect(this.text).toContainText(`You have entered ${Fname} ${Lname}`);
        await this.emailId.fill(EmailId);


    }
}
