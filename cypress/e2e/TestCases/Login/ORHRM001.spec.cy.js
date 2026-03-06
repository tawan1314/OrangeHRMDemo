// Test Case: ORHRM001 - Login with Valid Credentials

import LoginPage     from '../../Pages/LoginPage.js';
import DashboardPage from '../../Pages/DashboardPage.js';
import Topbar        from '../../Pages/Topbar.js';
import SidePanel     from '../../Pages/SidePanel.js';

describe('Login Functionality', () => {
    describe('Login with Valid Credentials', () => {
        beforeEach(() => {
            cy.Open_Website_Browser();
            cy.fixture('../fixtures/TestData.json').then((Data) => {
                const Username = Data.Credentials.username;
                const Password = Data.Credentials.password;

                LoginPage.Login(Username, Password);
            });
        });

        afterEach(() => {
            cy.Close_Website_Browser();
        });

        it('ORHRM001 - Verify login with valid credentials', () => {
            DashboardPage.Validate_Header();
            Topbar.Validate_Topbar_Elements();
            SidePanel.Validate_Side_Panel_Elements('Dashboard');
        });
    });
});
