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

    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('button', { name: ' Add' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill('Shana');
    await page.getByRole('textbox', { name: 'Middle Name' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Nol');
    await page.getByRole('textbox').nth(4).click();
    await page.getByRole('button', { name: 'Save' }).click();

      // Wait until next page is visible
    await expect(page).toHaveURL(/addEmployee/);

    // Attach screenshot AFTER page is ready
    await test.info().attach('Employee Saved Screenshot', {
        body: await page.screenshot({ fullPage: true }),
        contentType: 'image/png',
    });
    

    
})