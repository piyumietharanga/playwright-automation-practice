import {test} from '@playwright/test'
import { LoginPage } from '../Pages/LoginPage'

test('Logintest', async({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.gotoLoginPage();
    await loginPage.login('piyumietharanga@gmail.com','Password@123');
    await loginPage.verifyPage();

});