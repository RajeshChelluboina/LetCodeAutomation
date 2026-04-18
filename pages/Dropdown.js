import { expect } from "@playwright/test";
import { validateHeaderName } from "node:http";

export class DropDown {
    constructor(page) {
        this.page = page;
        this.DropDownButton = page.locator('//a[@href="/dropdowns"]');
        this.FruitsDropdownOptins = page.locator(`//select[@id="fruits"]`);
        this.Message = page.locator('.notification.is-success .subtitle');
        this.superHeroes=page.locator(`//select[@id="superheros"]`);
        this.allLangOptions=page.locator(`//select[@id="lang"]`);
        this.countryOption = page.locator(`//select[@id="country"]`);
    }

    async ClickonDrodown() {
        await this.DropDownButton.click();
    }

    async verifyDropdown(value) {
       // console.log("Expected", value);
        //await this.DropDownButton.click();

       //await this.FruitsDropdownOptins.selectOption({value:Mango});
        await this.FruitsDropdownOptins.selectOption({label:value});

       const expectedMessage = `You have selected ${value}`;

        await expect(this.Message).toHaveText(expectedMessage);
        //await expect(this.Message).toContainText(selected.trim());
    }
    async VerifySuperheroes(superHero){
        await this.superHeroes.selectOption({label:superHero});
        const expectedSuperHero = `You have selected ${superHero}`;
        await expect (this.Message.nth(1)).toHaveText(expectedSuperHero);

    }
    async printAllOptions (){
        const allOptions = await this.allLangOptions.allTextContents(',');
        console.log(allOptions);
    }
    async SelectCountry(Country){
        await this.countryOption.selectOption({label:Country});
        console.log(Country);
    }
}
