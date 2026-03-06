import LoginPage from '../../Pages/LoginPage.js';

describe('Login Functionality', () => {
    describe('Invalid Credentials', () => {
        beforeEach(() => {
            cy.Open_Website_Browser();
        });

        afterEach(() => {
            cy.Close_Website_Browser();
        });

        it('ORHRM003 - Verify login with blank password', () => {
            // Load the test data from the fixture file
            cy.fixture('../fixtures/TestData.json').then((Data) => {
                const Username = Data.Credentials.username;
                const Password = ''; // Set the password to a blank string

                // Use the reusable Login command
                LoginPage.Login(Username, Password);
            });

            // Validate the 'Required' message for the password field
            LoginPage.Validate_Required_Message('password');
        });

        it('ORHRM003 - Verify login with blank username', () => {
            // Load the test data from the fixture file
            cy.fixture('../fixtures/TestData.json').then((Data) => {
                const Username = ''; // Set the username to a blank string
                const Password = Data.Credentials.password;

                // Use the reusable Login command
                LoginPage.Login(Username, Password);
            });

            // Validate the 'Required' message for the username field
            LoginPage.Validate_Required_Message('username');
        });

        it('ORHRM003 - Verify login with empty username and password', () => {
            // Use the reusable Login command with both fields blank
            LoginPage.Login('', '');

            // Validate the 'Required' message for both fields
            LoginPage.Validate_Required_Message();
        });
    });
});
