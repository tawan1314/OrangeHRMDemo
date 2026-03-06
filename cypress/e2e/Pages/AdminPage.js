// Locators
const LBL_HEADER_ADMIN = `[class='oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-module']`;
const FIELD_USERNAME_SEARCH = 'div.oxd-form-row:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > input:nth-child(1)';
const BTN_SEARCH = 'button[type="submit"]';
const BTN_RESET = 'button[type="button"][class*="oxd-button--ghost"]';
// Labels
const LBL_HEADER = 'Admin';
// Page Name
const PAGE_NAME = 'Admin Page';
// Message Types
const MESSAGE_TYPES = {
    INFO: 'info',
    PASS: 'pass',
    ERROR: 'error'
};

class AdminPage {
    // =========================
    //        VALIDATIONS
    // =========================

    /**
     * @description
     * 💬 ใช้ตรวจสอบหัวข้อ (Header) ของหน้า Admin
     * * @example
     * 🔹 AdminPage.Validate_Header();
     */
    Validate_Header() {
        cy.Wait_Element_Is_Visible(LBL_HEADER_ADMIN, `ไม่พบหัวข้อหน้า Admin -> ${PAGE_NAME}`);
        cy.Validate_Text_Includes(LBL_HEADER_ADMIN, LBL_HEADER, `หัวข้อหน้า Admin ไม่ตรงกับที่คาดหวัง`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบองค์ประกอบการค้นหาผู้ใช้บนหน้า Admin
     * * @example
     * 🔹 AdminPage.Validate_Search_Elements();
     */
    Validate_Search_Elements() {
        cy.Wait_Element_Is_Visible(FIELD_USERNAME_SEARCH, `ไม่พบช่องค้นหาชื่อผู้ใช้ -> ${PAGE_NAME}`);
        cy.Wait_Element_Is_Visible(BTN_SEARCH, `ไม่พบปุ่มค้นหา -> ${PAGE_NAME}`);
        cy.Wait_Element_Is_Visible(BTN_RESET, `ไม่พบปุ่มรีเซ็ต -> ${PAGE_NAME}`);
        cy.Log_Message('พบองค์ประกอบการค้นหาทั้งหมด', MESSAGE_TYPES.PASS);
        return this;
    }

    // =========================
    //          ACTIONS
    // =========================

    /**
     * @description
     * 💬 ใช้สำหรับค้นหาผู้ใช้บนหน้า Admin
     * @param {string} username ชื่อผู้ใช้ที่ต้องการค้นหา
     * * @example
     * 🔹 AdminPage.Search_User('Admin');
     */
    Search_User(username) {
        this.Validate_Search_Elements();
        cy.Input_Text(FIELD_USERNAME_SEARCH, username, `กรอกชื่อผู้ใช้ '${username}'`);
        cy.Click_Element(BTN_SEARCH, 'คลิกปุ่มค้นหา');
        cy.Log_Message(`ค้นหาผู้ใช้ '${username}' สำเร็จ`, MESSAGE_TYPES.PASS);
        return this;
    }
}

export default new AdminPage();