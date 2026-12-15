import {test} from '@playwright/test';
test('drag drop',async({page}) =>{  
    await page.goto("https://jqueryui.com/droppable/");
    await page.waitForTimeout(3000);
    console.log("Application opened");
    // Enter into frame 
    const frame = page.frameLocator('.demo-frame');
    await frame.locator('#draggable').dragTo(frame.locator('#droppable'));
    await page.waitForTimeout(3000);
    console.log("Drag and drop completed");
    
    


});