// Locators
const LBL_HEADER_PIM = `[class='oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-module']`;
// Labels
const LBL_HEADER = 'PIM';
// Page Name
const PAGE_NAME = 'PIM Page';
// Message Types
const MESSAGE_TYPES = {
    INFO: 'info',
    PASS: 'pass',
    ERROR: 'error'
};

class PimPage {
    // =========================
    //        VALIDATIONS
    // =========================

    /**
     * @description
     * 💬 ใช้ตรวจสอบหัวข้อ (Header) ของหน้า PIM
     * * @example
     * 🔹 PimPage.Validate_Header();
     */
    Validate_Header() {
        cy.Wait_Element_Is_Visible(LBL_HEADER_PIM, `ไม่พบหัวข้อหน้า PIM -> ${PAGE_NAME}`);
        cy.Validate_Text_Includes(LBL_HEADER_PIM, LBL_HEADER, `หัวข้อหน้า PIM ไม่ตรงกับที่คาดหวัง`);
        return this;
    }

    // =========================
    //          ACTIONS
    // =========================
}

export default new PimPage();