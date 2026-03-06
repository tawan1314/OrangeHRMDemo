// Locators
const IMG_LOGIN_BRANDING = `[class='orangehrm-login-branding']`;
const IMG_LOGIN_LOGO = `[class='orangehrm-login-logo']`;
const LBL_HEADER_LOGIN = `[class='oxd-text oxd-text--h5 orangehrm-login-title']`;
const ICON_USERNAME = `[class='oxd-icon bi-person oxd-input-group__label-icon']`;
const ICON_PASSWORD = `[class='oxd-icon bi-key oxd-input-group__label-icon']`;
const LBL_USERNAME = '.oxd-label:eq(0)';
const LBL_PASSWORD = '.oxd-label:eq(1)';
const FIELD_USERNAME = `input[placeholder='Username'][name='username']`;
const FIELD_PASSWORD = `input[placeholder='Password'][type='password']`;
const BTN_LOGIN = `[class='oxd-button oxd-button--medium oxd-button--main orangehrm-login-button']`;
const LBL_FORGET_PASSWORD = `[class='oxd-text oxd-text--p orangehrm-login-forgot-header']`;
const LBL_OS_VERSION = `[class='orangehrm-copyright-wrapper']`;
const LBL_REQUIRED = `[class='oxd-text oxd-text--span oxd-input-field-error-message oxd-input-group__message']`;
const ICON_INVALID_CREDENTIALS = `[class='oxd-icon bi-exclamation-circle oxd-alert-content-icon']`;
const LBL_INVALID_CREDENTIALS_MESSAGE = `[class='oxd-text oxd-text--p oxd-alert-content-text']`;
// Labels
const LBL_HEADER = `Login`;
const LBL_INVALID_CREDENTIALS = `Invalid credentials`;
// Page Name
const PAGE_NAME = 'Login Page';
const LBL_REQUIRED_TEXT = 'Required';
// Message Types
const MESSAGE_TYPES = {
    INFO: 'info',
    PASS: 'pass',
    ERROR: 'error'
};

class LoginPage {
    // =========================
    //        VALIDATIONS
    // =========================

    /**
     * @description
     * 💬 ใช้ตรวจสอบองค์ประกอบต่างๆ ในหน้า Login ว่ามีการแสดงผลที่ถูกต้องหรือไม่
     * * @example
     * 🔹 LoginPage.Validate_Login_Elements();
     */
    Validate_Login_Elements() {
        this.Validate_Image_Branding();
        this.Validate_Image_Logo();
        this.Validate_Header_Login();
        this.Validate_Icon_Username();
        this.Validate_Icon_Password();
        this.Validate_Label_Username();
        this.Validate_Label_Password();
        this.Validate_Field_Username();
        this.Validate_Field_Password();
        this.Validate_Button_Login();
        this.Validate_Label_Forget_Password();
        this.Validate_Label_OS_Version();
        cy.Log_Message(`พบองค์ประกอบทั้งหมดของหน้าล็อกอิน -> ${PAGE_NAME}`, MESSAGE_TYPES.PASS);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบรูปภาพแบรนดิ่งของหน้า Login
     * * @example
     * 🔹 LoginPage.Validate_Image_Branding();
     */
    Validate_Image_Branding() {
        cy.Wait_Element_Is_Visible(IMG_LOGIN_BRANDING, `ไม่พบรูปภาพแบรนดิ่ง -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบโลโก้ของหน้า Login
     * * @example
     * 🔹 LoginPage.Validate_Image_Logo();
     */
    Validate_Image_Logo() {
        cy.Wait_Element_Is_Visible(IMG_LOGIN_LOGO, `ไม่พบโลโก้ -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบข้อความหัวข้อของหน้า Login
     * * @example
     * 🔹 LoginPage.Validate_Header_Login();
     */
    Validate_Header_Login() {
        cy.Wait_Element_Is_Visible(LBL_HEADER_LOGIN, `ไม่พบหัวข้อ -> ${PAGE_NAME}`);
        cy.Validate_Text_Includes(LBL_HEADER_LOGIN, LBL_HEADER, `หัวข้อไม่ตรงกับที่คาดหวัง -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบไอคอนรูปคนในช่องกรอกชื่อผู้ใช้
     * * @example
     * 🔹 LoginPage.Validate_Icon_Username();
     */
    Validate_Icon_Username() {
        cy.Wait_Element_Is_Visible(ICON_USERNAME, `ไม่พบไอคอนรูปคน -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบไอคอนรูปกุญแจในช่องกรอกรหัสผ่าน
     * * @example
     * 🔹 LoginPage.Validate_Icon_Password();
     */
    Validate_Icon_Password() {
        cy.Wait_Element_Is_Visible(ICON_PASSWORD, `ไม่พบไอคอนรูปกุญแจ -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบป้ายกำกับของช่องกรอกชื่อผู้ใช้
     * * @example
     * 🔹 LoginPage.Validate_Label_Username();
     */
    Validate_Label_Username() {
        cy.Wait_Element_Is_Visible(LBL_USERNAME, `ไม่พบป้ายกำกับชื่อผู้ใช้ -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบป้ายกำกับของช่องกรอกรหัสผ่าน
     * * @example
     * 🔹 LoginPage.Validate_Label_Password();
     */
    Validate_Label_Password() {
        cy.Wait_Element_Is_Visible(LBL_PASSWORD, `ไม่พบป้ายกำกับรหัสผ่าน -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบช่องกรอกชื่อผู้ใช้
     * * @example
     * 🔹 LoginPage.Validate_Field_Username();
     */
    Validate_Field_Username() {
        cy.Wait_Element_Is_Visible(FIELD_USERNAME, `ไม่พบช่องกรอกชื่อผู้ใช้ -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบช่องกรอกรหัสผ่าน
     * * @example
     * 🔹 LoginPage.Validate_Field_Password();
     */
    Validate_Field_Password() {
        cy.Wait_Element_Is_Visible(FIELD_PASSWORD, `ไม่พบช่องกรอกรหัสผ่าน -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบปุ่ม 'Login'
     * * @example
     * 🔹 LoginPage.Validate_Button_Login();
     */
    Validate_Button_Login() {
        cy.Wait_Element_Is_Visible(BTN_LOGIN, `ไม่พบปุ่มล็อกอิน -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบข้อความ 'Forgot your password?'
     * * @example
     * 🔹 LoginPage.Validate_Label_Forget_Password();
     */
    Validate_Label_Forget_Password() {
        cy.Wait_Element_Is_Visible(LBL_FORGET_PASSWORD, `ไม่พบข้อความ 'Forgot your password?' -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบข้อความเวอร์ชันของซอฟต์แวร์
     * * @example
     * 🔹 LoginPage.Validate_Label_OS_Version();
     */
    Validate_Label_OS_Version() {
        cy.Wait_Element_Is_Visible(LBL_OS_VERSION, `ไม่พบข้อความเวอร์ชันของซอฟต์แวร์ -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบข้อความแสดงความผิดพลาดเมื่อกรอกข้อมูลไม่ครบ
     * @param {string} emptyField กำหนดว่าจะตรวจสอบข้อความ 'Required' ของช่องใดบ้าง
     * @options
     * - 'username' -> ตรวจสอบเฉพาะช่องชื่อผู้ใช้
     * - 'password' -> ตรวจสอบเฉพาะช่องรหัสผ่าน
     * - 'both' (default) -> ตรวจสอบทั้งสองช่อง
     * * @example
     * 🔹 LoginPage.Validate_Required_Message();
     */
    Validate_Required_Message(emptyField = 'both') {
        const requiredLocators = [];
        if (emptyField === 'both' || emptyField === 'username') {
            requiredLocators.push(`:has(${FIELD_USERNAME}) > ${LBL_REQUIRED}`); // ตรวจสอบ locator ที่มีข้อความ 'Required' อยู่ภายใต้ช่องชื่อผู้ใช้
        }
        if (emptyField === 'both' || emptyField === 'password') {
            requiredLocators.push(`:has(${FIELD_PASSWORD}) > ${LBL_REQUIRED}`); // ตรวสอบ locator ที่มีข้อความ 'Required' อยู่ภายใต้ช่องรหัสผ่าน
        }
        if (requiredLocators.length === 0) {
            // If no valid option is provided, throw an error
            throw new Error(`Invalid parameter value for 'emptyField'. Use 'username', 'password', or 'both'.`);
        }

        cy.wrap(requiredLocators).each(locator => {
            cy.get(locator).should('be.visible').and('have.text', LBL_REQUIRED_TEXT); // ตรวจสอบการแสดงผลและข้อความ
        });

        cy.Log_Message(`'ข้อความ 'Required' แสดงผลถูกต้อง -> ${PAGE_NAME}`, MESSAGE_TYPES.PASS);
        return this;
    }

    Validate_Icon_Invalid_Credentials() {
        cy.Wait_Element_Is_Visible(ICON_INVALID_CREDENTIALS, `ไม่พบไอคอนแสดงความผิดพลาด 'Invalid credentials' -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้ตรวจสอบข้อความแสดงความผิดพลาดเมื่อกรอกข้อมูลไม่ถูกต้อง
     * * @example
     * 🔹 LoginPage.Validate_Invalid_Credentials_Message();
     */
    Validate_Invalid_Credentials_Message() {
        cy.Wait_Element_Is_Visible(LBL_INVALID_CREDENTIALS_MESSAGE, `ไม่พบข้อความแสดงความผิดพลาด 'Invalid credentials' -> ${PAGE_NAME}`);
        cy.Validate_Text_Includes(LBL_INVALID_CREDENTIALS_MESSAGE, LBL_INVALID_CREDENTIALS, `ข้อความแสดงความผิดพลาดไม่ตรงกับที่คาดหวัง -> ${PAGE_NAME}`);
        return this;
    }

    // =========================
    //          ACTION
    // =========================

    /**
     * @description
     * 💬 ใช้กรอกชื่อผู้ใช้ลงในช่อง input
     * @param {string} username ชื่อผู้ใช้ที่ต้องการกรอก
     * * @example
     * 🔹 LoginPage.Input_Username('admin');
     */
    Input_Username(username) {
        this.Validate_Field_Username();
        if (username === '') {
            cy.Clear_Input_Text(FIELD_USERNAME, `เคลียร์ข้อความที่ช่องกรอกชื่อผู้ใช้ -> ${PAGE_NAME}`);
        } else {
            cy.Input_Text(FIELD_USERNAME, username, `ไม่สามารถกรอกชื่อผู้ใช้ '${username}' ที่ช่องกรอกชื่อผู้ใช้ -> ${PAGE_NAME}`);
        }
        return this;
    }

    /**
     * @description
     * 💬 ใช้กรอกรหัสผ่านลงในช่อง input
     * @param {string} password รหัสผ่านที่ต้องการกรอก
     * * @example
     * 🔹 LoginPage.Input_Password('admin123');
     */
    Input_Password(password) {
        this.Validate_Field_Password();
        if (password === '') {
            cy.Clear_Input_Text(FIELD_PASSWORD, `เคลียร์ข้อความที่ช่องกรอกรหัสผ่าน -> ${PAGE_NAME}`);
        } else {
            cy.Input_Text(FIELD_PASSWORD, password, `ไม่สามารถกรอกรหัสผ่าน '${password}' ที่ช่องกรอกรหัสผ่าน -> ${PAGE_NAME}`);
        }
        return this;
    }

    /**
     * @description
     * 💬 ใช้คลิกปุ่ม 'Login'
     * * @example
     * 🔹 LoginPage.Click_Button_Login();
     */
    Click_Button_Login() {
        this.Validate_Button_Login();
        cy.Click_Element(BTN_LOGIN, `ไม่สามารถคลิกปุ่ม Login -> ${PAGE_NAME}`);
        return this;
    }

    /**
     * @description
     * 💬 ใช้สำหรับล็อกอินเข้าสู่ระบบ
     * @param {string} username ชื่อผู้ใช้
     * @param {string} password รหัสผ่าน
     * * @example
     * 🔹 LoginPage.Login('admin', 'admin123');
     */
    Login(username, password) {
        cy.Log_Message(`กำลังทำการล็อกอินเข้าสู่ระบบ`, MESSAGE_TYPES.INFO);
        this.Validate_Login_Elements();
        this.Input_Username(username);
        this.Input_Password(password);
        this.Click_Button_Login();
        return this;
    }
}

export default new LoginPage();