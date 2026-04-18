import{test,expect} from "@playwright/test";
import { letCodeInput } from "../pages/letCodeInput";

test.describe ("login to Lecode inputpage",async()=>{
test ("Go to loginpage Input", async ({page})=>{
const letcodelogin = new letCodeInput(page);
await letcodelogin.gotoLetCodePage();
await letcodelogin.gotoInputpage();
await letcodelogin.clickOnEdit();
await letcodelogin.fullNamefield();
await letcodelogin.appendText();
await page.keyboard.press('Tab');
await letcodelogin.gettext();
await letcodelogin.cleartext();
await letcodelogin.disabledField();
await letcodelogin.readonlytext();
});
});