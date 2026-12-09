export class sauceLoginPage{


    constructor(page){

        this.page = page;
    this.userName = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.submitBtn = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.locator('[data-test="error"]');
    }
    async goto() {
    await this.page.goto('https://www.saucedemo.com/');
    }

    async Login(username,password){
        await this.userName.fill(username);
        await this.password.fill(password);
        await this.submitBtn.click();
    }


}
