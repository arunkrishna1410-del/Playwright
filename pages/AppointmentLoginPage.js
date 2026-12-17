export class AppointmentLoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.getByRole('textbox', { name: 'Enter Email Address' });
    this.passwordInput = page.getByRole('textbox', { name: 'Enter Password' });
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
  }

  async navigate() {
    await this.page.goto('https://apps.uat.mspsandbox.com/appointment/#/login');
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }
}
