import LoginPage     from '../../pages/LoginPage';
import DashboardPage from '../../pages/DashboardPage';
import Topbar        from '../../pages/Topbar';
import SidePanel     from '../../pages/SidePanel';
import PimPage       from '../../pages/PimPage';

describe('Login Functionality', () => {
    beforeEach(() => {
        cy.Open_Website_Browser();
    });

    afterEach(() => {
        cy.Close_Website_Browser();
    });

    it('ORHRM004 - Validate Topbar Menu', () => {
        const LBL_TOPBAR_MAINMENU = 'User Management';
        cy.fixture('../fixtures/TestData.json').then((Data) => {
            const Username  = Data.Credentials.username;
            const Password  = Data.Credentials.password;

            LoginPage
                .Login(Username, Password);
            DashboardPage
                .Validate_Header()
            Topbar
                .Validate_Topbar_Elements()
            SidePanel
                .Validate_Side_Panel_Elements('Dashboard')
                .Select_Item_Side_Panel_Menu('PIM')
            PimPage
                .Validate_Header()
            Topbar
                .Validate_Topbar_Elements()
                .Select_Topbar_Main_Menu_Tap('PIM', 'Configuration')
                .Select_Topbar_Sub_Menu_Tap('Configuration', 'Optional Fields')
        });
    });
});
