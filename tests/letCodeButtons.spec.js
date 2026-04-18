import {test, expect} from "@playwright/test";
import { letCodeInput } from "../pages/letCodeInput";
import { letCodebuttonInputs } from "../pages/letCodeButtons";

test.describe("Verify Buttons page", async ()=>{
    test("Enter to Buttons page", async ({page})=>{
        const letcondeinput = new letCodeInput(page);
        const letcodebuttons= new letCodebuttonInputs(page);
        await letcondeinput.gotoLetCodePage();
        await letcondeinput.gotoInputpage();
        await letcodebuttons.buttonsPage();
    });

});