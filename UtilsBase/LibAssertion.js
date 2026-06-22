import { expect } from "@playwright/test";

export default class AssertionClass {

    constructor(page) {
        this.page = page;
    }

    // Verify URL
    async verifyUrl(expectedUrl) {
        await expect(this.page).toHaveURL(expectedUrl);
    }

    // Verify Title
    async verifyTitle(expectedTitle) {
        await expect(this.page).toHaveTitle(expectedTitle);
    }

    // Common Locator Method
    getElement(locator) {
        return this.page.locator(locator);
    }

    // Verify Element Visible
    async verifyVisible(locator) {
        await expect(this.getElement(locator)).toBeVisible();
    }

    // Verify Element Hidden
    async verifyHidden(locator) {
        await expect(this.getElement(locator)).toBeHidden();
    }

    // Verify Enabled
    async verifyEnabled(locator) {
        await expect(this.getElement(locator)).toBeEnabled();
    }

    // Verify Disabled
    async verifyDisabled(locator) {
        await expect(this.getElement(locator)).toBeDisabled();
    }

    // Verify Editable
    async verifyEditable(locator) {
        await expect(this.getElement(locator)).toBeEditable();
    }

    // Verify Checked
    async verifyChecked(locator) {
        await expect(this.getElement(locator)).toBeChecked();
    }

    // Verify Text
    async verifyText(locator, expectedText) {
        await expect(this.getElement(locator))
            .toHaveText(expectedText);
    }

    // Verify Partial Text
    async verifyContainsText(locator, expectedText) {
        await expect(this.getElement(locator))
            .toContainText(expectedText);
    }

    // Verify Attribute
    async verifyAttribute(locator, attribute, value) {
        await expect(this.getElement(locator))
            .toHaveAttribute(attribute, value);
    }

    // Verify Count
    async verifyCount(locator, expectedCount) {
        await expect(this.getElement(locator))
            .toHaveCount(expectedCount);
    }

    // Verify Value
    async verifyValue(locator, value) {
        await expect(this.getElement(locator))
            .toHaveValue(value);
    }

    // Verify CSS Property
    async verifyCss(locator, property, value) {
        await expect(this.getElement(locator))
            .toHaveCSS(property, value);
    }

    // Verify Screenshot
    async verifyScreenshot(locator) {
        await expect(this.getElement(locator))
            .toHaveScreenshot();
    }

    // Verify Page Screenshot
    async verifyPageScreenshot() {
        await expect(this.page)
            .toHaveScreenshot();
    }

    // Verify Focus
    async verifyFocus(locator) {
        await expect(this.getElement(locator))
            .toBeFocused();
    }

    // Verify Empty
    async verifyEmpty(locator) {
        await expect(this.getElement(locator))
            .toBeEmpty();
    }

    // Verify WebTable Row Count
    async verifyTableRowCount(tableLocator, expectedCount) {

        const rows = this.page.locator(`${tableLocator} tbody tr`);

        await expect(rows).toHaveCount(expectedCount);
    }

    // Verify WebTable Contains Text
    async verifyTableText(tableLocator, expectedText) {

        await expect(this.getElement(tableLocator))
            .toContainText(expectedText);
    }
}