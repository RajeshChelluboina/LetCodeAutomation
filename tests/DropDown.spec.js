import {test, expect} from "@playwright/test";
import { DropDown } from "../pages/Dropdown";
import { letCodeInput } from "../pages/letCodeInput";

test.describe("Enter to dropdown page", async()=>{
    test("click on dorpdown", async({page})=>{
        const letcodinput = new letCodeInput(page);
        await letcodinput.gotoLetCodePage();
        await letcodinput.gotoInputpage();
const dropdown = new DropDown(page);
await dropdown.ClickonDrodown();
await dropdown.verifyDropdown(process.env.Value);
await dropdown.VerifySuperheroes(process.env.SuperHeroes);
await dropdown.printAllOptions();
await dropdown.SelectCountry(process.env.COUNTRY);
    })
})