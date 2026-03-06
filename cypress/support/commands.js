// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
import 'cypress-file-upload';
// Variables
const MESSAGES_TYPES = {
    INFO: 'info',
    PASS: 'pass',
    ERROR: 'error'
};
/**
 * @description
 * 💬 ใช้สำหรับบันทึกข้อความลงใน Cypress Log พร้อมกับอีโมจิที่เหมาะสมตามประเภทของข้อความ
 * * @example 
 * 🔹 cy.Log_Message('This is an info message', 'info');
 */
Cypress.Commands.add('Log_Message', (message, type) => {
    const emojis = {
        [MESSAGES_TYPES.INFO]: '💬',
        [MESSAGES_TYPES.PASS]: '✅',
        [MESSAGES_TYPES.ERROR]: '❌'
    };
    const emoji = emojis[type] || emojis[MESSAGES_TYPES.INFO];
    cy.log(`${emoji} ${message}`);
});
/**
 * @description
 * 💬 ใช้สำหรับเปิดเว็บไซต์
 * * @example 
 * 🔹 cy.Open_Website_Browser();
 */
Cypress.Commands.add('Open_Website_Browser', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    cy.Log_Message('Website opened...', MESSAGES_TYPES.INFO);
});
/**
 * @description
 * 💬 ใช้สำหรับปิดเว็บไซต์
 * * @example 
 * 🔹 cy.Close_Website_Browser();
 */
Cypress.Commands.add('Close_Website_Browser', () => {
    cy.clearCookies();
    cy.Log_Message('Website closed', MESSAGES_TYPES.INFO);
});
/**
 * @description
 * 💬 ใช้ตรวจสอบว่าองค์ประกอบที่ระบุแสดงอยู่บนหน้าเว็บหรือไม่
 * * @example 
 * 🔹 cy.Wait_Element_Is_Visible(IMG_PROFILE, 'Profile image is visible');
 */
Cypress.Commands.add('Wait_Element_Is_Visible', (element, msg) => {
    cy.get(element, { timeout: 10000 }).should('be.visible');
    cy.Log_Message(msg, MESSAGES_TYPES.PASS);
});
Cypress.Commands.add('Is_Element_Visible', (element) => {
    return Cypress.$(element).length > 0 && Cypress.$(element).is(':visible');
});
Cypress.Commands.add('Input_Text', (element, text, msg) => {
    cy.get(element).type(text);
    cy.Log_Message(msg, MESSAGES_TYPES.PASS);
});
Cypress.Commands.add('Clear_Input_Text', (element, msg) => {
    cy.get(element).clear();
    cy.Log_Message(msg, MESSAGES_TYPES.PASS);
});
Cypress.Commands.add('Click_Element', (element, msg) => {
    cy.get(element).click();
    cy.Log_Message(msg, MESSAGES_TYPES.PASS);
});
Cypress.Commands.add('Validate_Text_Includes', (element, expectedText, msg) => {
    cy.get(element).then(($el) => {
        const actualText = $el.text().trim();
        if (actualText.includes(expectedText)) {
            cy.Log_Message(msg, MESSAGES_TYPES.PASS);
        } else {
            cy.Log_Message(`Expected text: '${expectedText}', but got: '${actualText}'`, MESSAGES_TYPES.ERROR);
            throw new Error(`Text validation failed: expected to include '${expectedText}', but got '${actualText}'`);
        }
    });
});
