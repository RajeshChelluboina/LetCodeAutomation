import {test,expect} from "@playwright/test";
import { letCodeInput } from "../pages/letCodeInput";
import { Radio } from "../pages/radio";

test.describe("Enter to radio", async()=>{
    test("Click on radiobuttons", async({page})=>{

const letCOdeINput = new letCodeInput(page);
await letCOdeINput.gotoLetCodePage();
await letCOdeINput.gotoInputpage();
const radio = new Radio(page);
await radio.enterToRadiopage();
await radio.SelectOneButton();
await radio.OnlyOneisEnabled();
await radio.FindWhichOneisSelected();

    });
    });