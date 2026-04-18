import {test,expect} from "@playwright/test";
import { Alerts } from "../pages/Alerts";
import { letCodeInput } from "../pages/letCodeInput";

test.describe("Verify the Alerts page", async () => {
    test("Enter to ALerts page", async ({ page }) => {
        const letcodinput = new letCodeInput(page);
        await letcodinput.gotoLetCodePage();
        await letcodinput.gotoInputpage();
        const alerts = new Alerts(page);
        await alerts.clickOnAlert();
        await alerts.PrintTextFromAlert();
        await alerts.enterTextToAlert(process.env.NAME);
        await alerts.moderAlert();
    })


});