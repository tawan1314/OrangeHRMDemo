import SidePanelOptions from '../../fixtures/SidePanelOptions.json';

// Locators
const IMG_BRAND_BANNER = `.oxd-brand-banner`;
const ICON_CHEVRON_LEFT = `.bi-chevron-left`;
const ICON_CHEVRON_RIGHT = `.bi-chevron-right`;
const LBL_SIDE_PANEL_MENU = `.oxd-main-menu-item--name`;
const LBL_SIDE_PANEL_STATUS_ACTIVE = `.oxd-main-menu-item.active`;
// Page Name
const PAGE_NAME = 'Side Panel';
// Message Types
const MESSAGE_TYPES = {
    INFO: 'info',
    PASS: 'pass',
    ERROR: 'error'
};

class SidePanel {
    // =========================
    //        VALIDATIONS
    // =========================

    /**
     * @description
     * 💬 ใช้ตรวจสอบองค์ประกอบพื้นฐานของ Side Panel ทั้งหมด
     * @param {string} itemToValidate ชื่อเมนูที่ควรจะ active ในขณะนั้น
     * @options
     * - 'Admin'
     * - 'PIM'
     * - 'Leave'
     * - 'Time'
     * - 'Recruitment'
     * - 'My Info'
     * - 'Performance'
     * - 'Dashboard'
     * - 'Directory'
     * - 'Maintenance'
     * - 'Buzz'
     * @example
     * 🔹 SidePanel.Validate_Side_Panel_Elements('Dashboard');
     */
    Validate_Side_Panel_Elements(itemToValidate) {
        cy.Wait_Element_Is_Visible(IMG_BRAND_BANNER, `ไม่พบแบนเนอร์ของแบรนด์ -> ${PAGE_NAME}`);
        cy.Wait_Element_Is_Visible(ICON_CHEVRON_LEFT, `ไม่พบไอคอนลูกศรซ้าย -> ${PAGE_NAME}`);
        this.Validate_Side_Panel_Menu(itemToValidate);
        cy.Log_Message(`พบองค์ประกอบ Side Panel ทั้งหมด และเมนู '${itemToValidate}' อยู่ในสถานะ Active`, MESSAGE_TYPES.PASS);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบว่าเมนูใน Side Panel ที่ระบุมีการแสดงผลและอยู่ในสถานะ active หรือไม่
     * @param {string} text ชื่อเมนูที่ต้องการตรวจสอบ
     * @example
     * 🔹 SidePanel.Validate_Side_Panel_Menu('Admin');
     */
    Validate_Side_Panel_Menu(text) {
        // Find the specific menu item by its text and validate it's visible and has the active class.
        cy.contains(LBL_SIDE_PANEL_MENU, text)
            .should('be.visible')
            .parent()
            .should('have.class', 'active');
        cy.Log_Message(`เมนู '${text}' แสดงผลและอยู่ในสถานะ Active -> ${PAGE_NAME}`, MESSAGE_TYPES.PASS);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบว่าเมนูใน Side Panel ทั้งหมดมีการแสดงผลที่ถูกต้องหรือไม่
     * @example
     * 🔹 SidePanel.Validate_All_Side_Panel_Menus();
     */
    Validate_All_Side_Panel_Menus() {
        SidePanelOptions.SidePanelOptions.Labels.forEach(menuItem => {
            cy.contains(LBL_SIDE_PANEL_MENU, menuItem)
                .should('be.visible');
            cy.Log_Message(`พบเมนู: '${menuItem}'`, MESSAGE_TYPES.PASS);
        });
        return this;
    }

    // =========================
    //          SELECT
    // =========================

    /**
     * @description
     * 💬 ใช้เลือกเมนูในแถบด้านข้าง (Side Panel) ตามที่ระบุ
     * @param {string} text ชื่อเมนูที่ต้องการเลือก
     * @example
     * 🔹 SidePanel.Select_Item_Side_Panel_Menu('Admin');
     */
    Select_Item_Side_Panel_Menu(text) {
        cy.Log_Message(`กำลังเลือกเมนู '${text}' -> ${PAGE_NAME}`, MESSAGE_TYPES.INFO);
        return cy.contains(LBL_SIDE_PANEL_MENU, text)
            .should('be.visible')
            .click()
            .then(() => {
                cy.Log_Message(`เลือกเมนู '${text}' สำเร็จ -> ${PAGE_NAME}`, MESSAGE_TYPES.PASS);
            });
    }
}

export default new SidePanel();