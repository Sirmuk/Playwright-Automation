exports.LoginPage = class LoginPage {
    constructor(page) {
        this.page = page
        this.username = page.getByRole('textbox', { name: 'Username' })
        this.password = page.getByRole('textbox', { name: 'Password' })
        this.loginButton = page.getByRole('button', { name: ' Login' })
    }
    async gotoLoginPage() {

        await this.page.goto('https://the-internet.herokuapp.com/login')
    }
    async enterUsername() {
        await this.username.click()
        await this.username.fill('tomsmith')


    }
    async enterPassword() {
        await this.password.click()
        await this.password.press('CapsLock')
        await this.password.fill('Super')
        await this.password.press('CapsLock')
        await this.password.fill('SuperSecretPassword!')

    }
    async clickLoginButton() {
        await this.loginButton.click()

    }
}

