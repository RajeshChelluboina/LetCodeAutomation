import {test,expect} from "@playwright/test";
import { letCodeInput } from "../pages/letCodeInput";
import { frames } from "../pages/frames";

test.describe("Enter to Frames", async()=>{
    test("Click on Frames", async({page})=>{

const letCOdeINput = new letCodeInput(page);
await letCOdeINput.gotoLetCodePage();
await letCOdeINput.gotoInputpage();
const Frames = new frames(page);
await Frames.clickOnFrames(process.env.FNAME,process.env.LNAME,process.env.EMAIL_ID);
    })

});