import { expect } from "@playwright/test";

export class letCodeInput {
    constructor(page) {
        this.page = page;
        this.workSpace = page.getByText('Work-Space');
        this.clickEdit = page.locator(`//a[@href="/edit"]`);
        this.inputPageVerification = page.getByText(`Input`);
        this.fullName = page.getByPlaceholder(`Enter first & last name`);
        this.appendtext = page.locator(`//input[@id="join"]`);
        this.pickText = page.locator(`//input[@id="getMe"]`);
        this.clearText=page.locator(`//input[@id="clearMe"]`);
        this.disabled=page.locator(`//input[@id="noEdit"]`);
        this.readOnlyText=page.locator(`//input[@id="dontwrite"]`);
    }
    async gotoLetCodePage() {
        await this.page.goto('/');
    }
    async gotoInputpage(){
        await this.workSpace.click();
    }
        async clickOnEdit(){
        await this.clickEdit.click();
        await expect(this.inputPageVerification).toBeVisible();
    }
    async fullNamefield() {
        await expect(this.fullName).toBeVisible();
        await this.fullName.click();
        await this.fullName.fill('Rajesh')
    }
    async appendText() {
        await expect(this.appendtext).toBeVisible();
        await this.appendtext.click();
        await this.appendtext.fill('good Boy');
    }
    async gettext() {
        await expect(this.pickText).toBeVisible();
        await expect(this.pickText).toHaveValue('ortonikc');
    }
    async cleartext(){
        await expect(this.clearText).toBeVisible();
        await this.clearText.clear();
    }
    async disabledField(){
        await expect(this.disabled).toBeVisible();
        await expect(this.disabled).toBeDisabled();
    }
    async readonlytext() {
    await expect(this.readOnlyText).toBeVisible();
    const text = await this.readOnlyText.inputValue();
    console.log(text);
    return text;
    }

}