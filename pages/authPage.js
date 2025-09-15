// @ts-check
import { test, expect } from '@playwright/test';
import { testUsers } from '../testdata/users'; 

export class AuthenticationPage {
  constructor(page) {
    this.page = page;
    // Define web elements as class properties
    this.usernameField = page.locator('xpath=//input[@id="username"]'); 
    this.passwordField = page.locator('#password'); 
    this.loginButton = page.getByText('Submit').nth(0); 
    this.successfulAuthMessage =  page.getByText('Logged In Successfully');
    this.invalidUsernameAlert = page.getByText('Your username is invalid!').nth(0);
    this.invalidPasswordAlert = page.getByText('Your password is invalid!').nth(0);
    this.usernameLabel =  page.getByText('username').nth(1);
    this.passwordLabel =  page.getByText('password').nth(1);
  }

  // Authentication method for user login
  async performLogin(username, password) {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
  }

}




