import {test,expect} from "@playwright/test";
import { letCodeInput } from "../pages/letCodeInput";
import { windows } from "../pages/Windows";

test.describe("Enter to multiWIndow", async()=>{
    test("Click on MultiWindowsoption", async({page})=>{

const letCOdeINput = new letCodeInput(page);
await letCOdeINput.gotoLetCodePage();
await letCOdeINput.gotoInputpage();
const WindowsPage=new windows(page);
await WindowsPage.enterWindowsPage();
await WindowsPage.ClickMultipleWindows();
    });
});
