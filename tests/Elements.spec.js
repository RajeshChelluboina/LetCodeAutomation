import {test,expect} from "@playwright/test";
import { letCodeInput } from "../pages/letCodeInput";
import { elements } from "../pages/Elements";

test.describe("Enter to Elements", async()=>{
    test("Click on elementsButton", async({page})=>{

const letCOdeINput = new letCodeInput(page);
await letCOdeINput.gotoLetCodePage();
await letCOdeINput.gotoInputpage();
const Elements = new elements(page);
await Elements.enterToElements();
await Elements.search(process.env.EMAILNAME);
await Elements.countElements();
    });
});