import {test,expect} from "@playwright/test";
import { letCodeInput } from "../pages/letCodeInput";
import { windows } from "../pages/Windows";

test.describe("Enter to Windows", async()=>{
    test("Click on Windowsoption", async({page})=>{

const letCOdeINput = new letCodeInput(page);
await letCOdeINput.gotoLetCodePage();
await letCOdeINput.gotoInputpage();
const WindowsPage=new windows(page);
await WindowsPage.enterWindowsPage();
await WindowsPage.clickHomePage();
await WindowsPage.ClosePage();
    });
});