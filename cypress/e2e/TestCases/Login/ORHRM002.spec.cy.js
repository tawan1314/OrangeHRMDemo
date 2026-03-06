import LoginPage from '../../Pages/LoginPage.js';

describe('Login Functionality', () => {
    describe('Invalid Credentials', () => {
        beforeEach(() => {
            cy.Open_Website_Browser();
        });

        afterEach(() => {
            cy.Close_Website_Browser();
        });

        it('ORHRM002 - Verify login with invalid username', () => {
            cy.fixture('../fixtures/TestData.json').then((Data) => {
                const Username = Data.Credentials.invalidUsername;
                const Password = Data.Credentials.password;
                
                LoginPage.Login(Username, Password);
                LoginPage.Validate_Icon_Invalid_Credentials();
                LoginPage.Validate_Invalid_Credentials_Message();
            });
        });

        it('ORHRM002 - Verify login with invalid password', () => {
            cy.fixture('../fixtures/TestData.json').then((Data) => {
                const Username = Data.Credentials.username;
                const Password = Data.Credentials.invalidPassword;

                LoginPage.Login(Username, Password);
                LoginPage.Validate_Icon_Invalid_Credentials();
                LoginPage.Validate_Invalid_Credentials_Message();
            });
        });
    });
});
