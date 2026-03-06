// Locators
const LBL_HEADER_DASHBOARD = `[class='oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-module']`;
const WIDGET = `[class='orangehrm-dashboard-widget']`;
const WIDGET_TITLE = `[class='oxd-text oxd-text--h6 orangehrm-main-title']`;
const WIDGET_QUICK_LAUNCH = `[class='oxd-grid-item oxd-grid-item--gutters orangehrm-quick-launch-card']`;
const QUICK_LAUNCH_ITEM = `[class='oxd-icon-button orangehrm-quick-launch-icon']`;
// Labels
const LBL_HEADER = `Dashboard`;
const WIDGET_TITLES = {
    QUICK_LAUNCH: `Quick Launch`,
    TIME_AT_WORK: `Time at Work`,
    MY_ACTIONS: `My Actions`,
    BUZZ_LATEST_POSTS: `Buzz Latest Posts`,
    EMPLOYEES_ON_LEAVE_TODAY: `Employees on Leave Today`,
    EMPLOYEE_DISTRIBUTION_BY_SUB_UNIT: `Employee Distribution by Sub Unit`,
    EMPLOYEE_DISTRIBUTION_BY_LOCATION: `Employee Distribution by Location`
};
const QUICK_LAUNCH_ITEMS = [
    'Assign Leave',
    'Leave List',
    'Timesheets',
    'Apply Leave',
    'My Leave',
    'My Timesheet'
];
// Message Types
const MESSAGE_TYPES = {
    INFO: 'info',
    PASS: 'pass',
    ERROR: 'error'
};

// Page Name
const PAGE_NAME = 'Dashboard Page';

class DashboardPage {
    // =========================
    //        VALIDATIONS
    // =========================

    /**
     * @description
     * 💬 ใช้ตรวจสอบหัวข้อ (Header) ของหน้าแดชบอร์ด (Dashboard) ว่ามีการแสดงผลที่ถูกต้องหรือไม่
     * @example
     * 🔹 DashboardPage.Validate_Header();
     */
    Validate_Header() {
        cy.Wait_Element_Is_Visible(LBL_HEADER_DASHBOARD, `ไม่พบหัวข้อของหน้าแดชบอร์ด -> ${PAGE_NAME}`);
        cy.get(LBL_HEADER_DASHBOARD).then((element) => {
            const actualText = element.text().trim();
            const expectedText = LBL_HEADER;
            if (actualText === expectedText) {
                cy.Log_Message(`หัวข้อของหน้าแดชบอร์ดถูกต้อง: '${actualText}'`, MESSAGE_TYPES.PASS);
            } else {
                cy.Log_Message(`หัวข้อของหน้าแดชบอร์ดไม่ตรงกับที่คาดหวัง\n- คาดหวัง: '${expectedText}'\n- ที่พบ: '${actualText}'`, MESSAGE_TYPES.ERROR);
            }
        });
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบว่าวิดเจ็ตต่างๆ บนหน้าแดชบอร์ดมีการแสดงผลที่ถูกต้องหรือไม่
     * @example
     * 🔹 DashboardPage.Validate_All_Widgets();
     */
    Validate_All_Widgets() {
        // Validate visibility of all main widgets
        cy.get(WIDGET).should('have.length', 7);
        cy.Log_Message(`พบวิดเจ็ตหลักครบ 7 ชิ้น`, MESSAGE_TYPES.PASS);

        // Validate widget titles
        cy.get(WIDGET_TITLE).should('have.length', 7);
        Object.values(WIDGET_TITLES).forEach(title => {
            cy.contains(WIDGET_TITLE, title).should('be.visible');
            cy.Log_Message(`พบวิดเจ็ต '${title}'`, MESSAGE_TYPES.PASS);
        });

        // Validate Quick Launch widget items
        cy.get(WIDGET_QUICK_LAUNCH).should('have.length', QUICK_LAUNCH_ITEMS.length);
        QUICK_LAUNCH_ITEMS.forEach(item => {
            cy.contains(WIDGET_QUICK_LAUNCH, item).should('be.visible');
            cy.Log_Message(`พบปุ่ม Quick Launch '${item}'`, MESSAGE_TYPES.PASS);
        });
        
        return this;
    }

    // =========================
    //          SELECT
    // =========================

    /**
     * @description
     * 💬 ใช้คลิกที่ปุ่มในส่วน Quick Launch บนหน้าแดชบอร์ด
     * @param {string} itemToClick ชื่อของปุ่ม Quick Launch ที่ต้องการคลิก
     * @options
     * - 'Assign Leave'
     * - 'Leave List'
     * - 'Timesheets'
     * - 'Apply Leave'
     * - 'My Leave'
     * - 'My Timesheet'
     * @example
     * 🔹 DashboardPage.Select_Quick_Launch_Item('Assign Leave');
     */
    Select_Quick_Launch_Item(itemToClick) {
        cy.get(WIDGET_QUICK_LAUNCH)
            .contains('span', itemToClick)
            .should('be.visible')
            .click()
            .then(() => {
                cy.Log_Message(`คลิกที่ปุ่ม '${itemToClick}' บน Quick Launch`, MESSAGE_TYPES.PASS);
            });
        return this;
    }
}

export default new DashboardPage();