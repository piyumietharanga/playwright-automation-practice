import { Page, expect,Locator } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly email: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.email = page.locator('[data-qa="login-email"]');
    this.password = page.locator('[data-qa="login-password"]');
    this.loginBtn = page.locator('[data-qa="login-button"]');
  }

  async gotoLoginPage(){
    await this.page.goto('https://automationexercise.com/login');
  }
  async login(email:string,password:string){
    await this.email.fill('piyumietharanga@gmail.com');
    await this.password.fill('Password@123');
    await this.loginBtn.click();
  }
  async verifyPage(){
    await expect(this.page).toHaveURL('https://automationexercise.com/login');
  }
  
}