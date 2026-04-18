import {expect} from "@playwright/test";
export class Radio{
    constructor(page){
        this.page=page;
        this.radioPage= page.locator(`//a[@href="/radio"]`);
        this.SelectOne=page.locator(`//input[@id="yes"]`);
        this.EitherOneYes=page.locator(`//input[@id="one"]`);
        this.EitherONeNo=page.locator(`//input[@id="two"]`);
        this.BugYes=page.locator(`//input[@id="nobug"]`);
        this.BugNo=page.locator(`//input[@id="bug"]`);
        this.Foo=page.locator(`//input[@id="foo"]`);
        this.notFoo=page.locator(`//input[@id="notfoo"]`);
        
    
    }
    async  enterToRadiopage(){
        await this.radioPage.click();
    }
    async SelectOneButton(){
        await this.SelectOne.click();
    }
    async OnlyOneisEnabled(){
        await this.EitherOneYes.click();
        await this.EitherONeNo.click();
        await expect (this.EitherOneYes).not.toBeChecked();
        await expect(this.EitherONeNo).toBeChecked();
    }
    async FindBug (){
        await this.BugYes.click();
        await this.BugNo.click();
        await expect(this.BugYes).toBeChecked();
        await expect(this.BugNo).toBeChecked();
    }
    async FindWhichOneisSelected(){
        if (await this.Foo.isChecked){
            console.log("foo is checked")
        } else if (await this.notFoo.isChecked){
            console.log("Foo is unchecked")
        }
    }

}