import {test, expect} from '@playwright/test'

test('Demo Login', async({page}) => {

    //  Open login page
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    
     // Enter credentials
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();


    // Validate login success (IMPORTANT)
    await expect(page).toHaveURL(/dashboard/);

     await page.waitForLoadState('networkidle');

      //Attach screenshot to report
    await test.info().attach('Login Success Screenshot', {
        body: await page.screenshot(),
        contentType: 'image/png',
});
    
})