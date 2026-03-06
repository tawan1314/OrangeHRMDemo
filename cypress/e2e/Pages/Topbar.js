import TopbarOptions from '../../fixtures/TopbarOptions.json';

// Locators
const IMG_PROFILE = `.oxd-userdropdown-img`;
const LBL_PROFILE_NAME = `.oxd-userdropdown-name`;
const ICON_PROFILE_DROPDOWN = `.bi-caret-down-fill`;
const BTN_PROFILE_DROPDOWN = `.oxd-userdropdown-link`;
const TAP_TOPBAR_MAIN_MENU = `.oxd-topbar-body-nav-tab-item`;
const TAP_TOPBAR_SUB_MENU = `.oxd-topbar-body-nav-tab-link`;
const WIDGET_TITLES = `[class='oxd-text oxd-text--h6 orangehrm-main-title']`;
const LBL_UPGRADE_TEXT = ` Upgrade`;
const ICON_UPGRADE = `.orangehrm-upgrade-icon`;
const BTN_UPGRADE = `.orangehrm-upgrade-button`;
const ICON_HELP = `[class='oxd-icon-button'] [class='oxd-icon bi-question-lg']`;
const LINK_LOGOUT = `a[href='/web/index.php/auth/logout']`;
// Page Name
const PAGE_NAME = 'Topbar';
// Message Types
const MESSAGE_TYPES = {
    INFO: 'info',
    PASS: 'pass',
    ERROR: 'error'
};

class Topbar {
    // =========================
    //        VALIDATIONS
    // =========================

    /**
     * @description
     * 💬 ใช้ตรวจสอบองค์ประกอบต่างๆ ในแถบด้านบน (Topbar) ว่ามีการแสดงผลที่ถูกต้องหรือไม่
     * * @example 
     * 🔹 Topbar.Validate_Topbar_Elements();
     */
    Validate_Topbar_Elements() {
        this.Validate_Profile_Image();
        this.Validate_Profile_Name();
        this.Validate_Profile_Dropdown_Icon();
        this.Validate_Upgrade_Icon();
        this.Validate_Upgrade_Button();
        this.Validate_Help_Icon();
        cy.Log_Message(`พบองค์ประกอบทั้งหมดในแถบ Topbar`, MESSAGE_TYPES.PASS);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบภาพโปรไฟล์
     * * @example 
     * 🔹 Topbar.Validate_Profile_Image();
     */
    Validate_Profile_Image() {
        cy.Wait_Element_Is_Visible(IMG_PROFILE, `ไม่พบภาพโปรไฟล์ที่แถบ Topbar -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบชื่อผู้ใช้
     * * @example 
     * 🔹 Topbar.Validate_Profile_Name();
     */
    Validate_Profile_Name() {
        cy.Wait_Element_Is_Visible(LBL_PROFILE_NAME, `ไม่พบชื่อผู้ใช้ที่แถบ Topbar -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบไอคอนดรอปดาวน์ของโปรไฟล์
     * * @example 
     * 🔹 Topbar.Validate_Profile_Dropdown_Icon();
     */
    Validate_Profile_Dropdown_Icon() {
        cy.Wait_Element_Is_Visible(ICON_PROFILE_DROPDOWN, `ไม่พบไอคอนดรอปดาวน์ของโปรไฟล์ที่แถบ Topbar -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบไอคอน Upgrade
     * * @example 
     * 🔹 Topbar.Validate_Upgrade_Icon();
     */
    Validate_Upgrade_Icon() {
        cy.Wait_Element_Is_Visible(ICON_UPGRADE, `ไม่พบไอคอน Upgrade ที่แถบ Topbar -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบปุ่ม Upgrade
     * * @example 
     * 🔹 Topbar.Validate_Upgrade_Button();
     */
    Validate_Upgrade_Button() {
        cy.Wait_Element_Is_Visible(BTN_UPGRADE, `ไม่พบปุ่ม Upgrade ที่แถบ Topbar -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบไอคอนช่วยเหลือ
     * * @example 
     * 🔹 Topbar.Validate_Help_Icon();
     */
    Validate_Help_Icon() {
        cy.Wait_Element_Is_Visible(ICON_HELP, `ไม่พบไอคอนช่วยเหลือที่แถบ Topbar -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบเมนูหลักในแถบด้านบน (Topbar)
     * * @param {string} fromPage ชื่อหน้าที่ต้องการตรวจสอบเมนูหลัก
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
     * * @example 
     * 🔹 Topbar.Validate_Topbar_Menu();
     */
    Validate_Topbar_Main_Menu(fromPage) {
        if (fromPage === undefined) {
            throw new Error(`กรุณาใส่ชื่อหน้าที่ต้องการตรวจสอบเมนูหลัก (fromPage)`);
        }
        // ดึงชื่อ main menu จากไฟล์ JSON
        const expectedMainMenu = Object.values(TopbarOptions.MainMenuOptions[fromPage]);
        if (!expectedMainMenu || !Array.isArray(expectedMainMenu)) {
            throw new Error(`Invalid page or missing menu data for '${page}' in TopbarOptions.json`);
        }
        cy.log(`expectedMainMenu: ` + expectedMainMenu);
        // ดึงรายการ main menu ทั้งหมดที่แสดงผลบนหน้าเว็บ
        cy.get(TAP_TOPBAR_MAIN_MENU).then($elements => {
            // ดึงข้อความของ main menu เฉพาะ locator ที่มองเห็นได้
            const visibleTexts = $elements.filter(':visible').map((index, el) => Cypress.$(el).text().trim()).get();
            // ยืนยันว่ามี main menu ที่แสดงผลอย่างน้อย 1 รายการ
            cy.wrap(visibleTexts).should('have.length.of.at.least', 1);
            visibleTexts.forEach(mainMenuText => {
                // ยืนยันว่า main menu ที่แสดงผลมีข้อความตรงกับใน json (Expected text)
                cy.wrap(expectedMainMenu).should('include', mainMenuText);
                cy.Log_Message(`ยืนยันเมนูหลัก '${mainMenuText}' ของหน้า '${fromPage}'`, MESSAGE_TYPES.PASS);
            });
        });
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบเมนูย่อยของแถบด้านบน (Topbar)
     * * @param {string} fromMainMenu ชื่อเมนูหลักที่ต้องการตรวจสอบเมนูย่อย
     * @options
     * - 'Users', 'Job Titles', 'Pay Grades', 'Employment Status'
     * @example
     * 🔹 Topbar.Validate_Topbar_Sub_Menu_Tap('Users');
     */
    Validate_Topbar_Sub_Menu_Tap(fromMainMenu) {
        if (fromMainMenu === undefined) {
            throw new Error(`กรุณาใส่ชื่อเมนูหลัก (fromMainMenu)`);
        };
        // ดึงชื่อ sub menu จากไฟล์ JSON
        const expectedSubMenu = Object.values(TopbarOptions.SubMenuOptions[fromMainMenu])
        cy.log(`expectedSubMenu: ` + expectedSubMenu);
        // ดึงรายการ sub menu ทั้งหมดที่แสดงผลบนหน้าเว็บ
        cy.get(TAP_TOPBAR_SUB_MENU).then($elements => {
            // ยืนยันว่ามี sub menu ที่แสดงผลอย่างน้อย 1 รายการ
            cy.wrap($elements).should('have.length.of.at.least', 1);
            const visibleTexts = $elements.map((index, el) => Cypress.$(el).text().trim()).get();
            visibleTexts.forEach(subMenuText => {
                // ยืนยันว่า sub menu ที่แสดงผลมีข้อความตรงกับใน json (Expected text)
                cy.wrap(expectedSubMenu).should('include', subMenuText);
                cy.Log_Message(`ยืนยันเมนูย่อย '${subMenuText}' ของเมนูหลัก '${fromMainMenu}'`, MESSAGE_TYPES.PASS);
            });
        });
        return this;
    }

    // =========================
    //          ACTIONS
    // =========================

    // =========================
    //          SELECT
    // =========================

    /**
     * @description
     * 💬 ใช้เลือกเมนูหลักในแถบด้านบน (Topbar) ตามที่ระบุ
     * * @param {string} fromPage ชื่อหน้าที่ต้องการเลือกเมนูหลัก
     * @options
     * #### หน้าที่รองรับการเลือกเมนูหลัก (fromPage)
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
     * * @param {string} mainMenu ชื่อเมนูหลักที่ต้องการเลือก
     * @options
     * - 'User Management'
     * - 'Job'
     * - 'Organization'
     * - 'Qualifications'
     * - 'Nationalities'
     * - 'Corporate Branding'
     * - 'Configuration'
     * - 'Employee List'
     * - 'Add Employee'
     * - 'Reports'
     * - 'Apply'
     * - 'My Leave'
     * - 'Entitlements'
     * - 'Configure'
     * - 'Leave List'
     * - 'Assign Leave'
     * - 'Timesheets'
     * - 'Attendance'
     * - 'Project Info'
     * - 'Candidates'
     * - 'Vacancies'
     * - 'Manage Reviews'
     * - 'My Trackers'
     * - 'Employee Trackers'
     * - 'Submit Claim'
     * - 'My Claims'
     * - 'Employee Claims'
     * - 'Assign Claim'
     * @example
     * 🔹 Topbar.Select_Topbar_Main_Menu_Tap('Admin');
     */
    Select_Topbar_Main_Menu_Tap(fromPage, mainMenu) {
        if (fromPage === undefined || mainMenu === undefined) {
            throw new Error(`กรุณาใส่ชื่อหน้าที่ต้องการเลือกเมนูหลัก (fromPage) และชื่อเมนูหลัก (mainMenu)`);
        };
        this.Validate_Topbar_Main_Menu(fromPage); // ตรวจสอบเมนูหลัก
        cy.get(TAP_TOPBAR_MAIN_MENU).each($el => { 
            if ($el.text().trim() === mainMenu) { // ถ้าข้อความตรงกับเมนูหลักที่ระบุ
                cy.wrap($el).click(); // คลิกที่เมนูหลัก
                cy.Log_Message(`กดที่เมนูหลัก '${mainMenu}' ของ ${fromPage}`, MESSAGE_TYPES.PASS);
            }
        });
        return this;
    }

    /**
     * @description
     * 💬 ใช้เลือกเมนูย่อยในแถบด้านบน (Topbar) ตามที่ระบุ
     * * @param {string} fromMainMenu ชื่อเมนูหลักที่ต้องการเลือกเมนูย่อย
     * @options
     * - 'User Management'
     * - 'Job'
     * - 'Organization'
     * - 'Qualifications'
     * - 'Nationalities'
     * - 'Corporate Branding'
     * - 'Configuration'
     * - 'Employee List'
     * - 'Add Employee'
     * - 'Reports'
     * - 'Apply'
     * - 'My Leave'
     * - 'Entitlements'
     * - 'Configure'
     * - 'Leave List'
     * - 'Assign Leave'
     * - 'Timesheets'
     * - 'Attendance'
     * - 'Project Info'
     * - 'Candidates'
     * - 'Vacancies'
     * - 'Manage Reviews'
     * - 'My Trackers'
     * - 'Employee Trackers'
     * - 'Submit Claim'
     * - 'My Claims'
     * - 'Employee Claims'
     * - 'Assign Claim'
     * * @param {string} subMenu ชื่อเมนูย่อยที่ต้องการเลือก
     * @options
     * - 'Users', 'Job Titles', 'Pay Grades', 'Employment Status'
     * @example 
     * 🔹 Topbar.Select_Topbar_Sub_Menu_Tap('Users');
     */
    Select_Topbar_Sub_Menu_Tap(fromMainMenu, subMenu) {
        if (fromMainMenu === undefined || subMenu === undefined) {
            throw new Error(`กรุณาใส่ชื่อเมนูหลัก (fromMainMenu) และเมนูย่อย (subMenu)`);
        };
        // ยืนยันว่าเมนูหลักและเมนูย่อยที่ระบุมีอยู่ในไฟล์ JSON
        const expectedSubMenu = Object.values(TopbarOptions.SubMenuOptions[fromMainMenu]); // แปลงเป็น array
        this.Validate_Topbar_Sub_Menu_Tap(fromMainMenu); // ตรวจสอบเมนูย่อย
        cy.get(TAP_TOPBAR_SUB_MENU).each($el => {
            if ($el.text().trim() === subMenu) { // ถ้าข้อความตรงกับเมนูย่อยที่ระบุ
                cy.wrap($el).click(); // คลิกที่เมนูย่อย
                cy.Log_Message(`กดที่เมนูย่อย '${subMenu}' ของ ${fromMainMenu}`, MESSAGE_TYPES.PASS);
            }
        });
        return this;
    }

    /**
     * @description
     * 💬 ใช้สำหรับออกจากระบบ (Logout)
     * * @example
     * 🔹 Topbar.Logout();
     */
    Logout() {
        cy.Log_Message('กำลังออกจากระบบ...', MESSAGE_TYPES.INFO);
        cy.Click_Element(BTN_PROFILE_DROPDOWN, `ไม่สามารถคลิกไอคอนโปรไฟล์เพื่อออกจากระบบได้ -> ${PAGE_NAME}`);
        cy.Click_Element(LINK_LOGOUT, `ไม่สามารถคลิกปุ่มออกจากระบบได้ -> ${PAGE_NAME}`);
        cy.Log_Message('ออกจากระบบสำเร็จ', MESSAGE_TYPES.PASS);
    }
}

export default new Topbar();