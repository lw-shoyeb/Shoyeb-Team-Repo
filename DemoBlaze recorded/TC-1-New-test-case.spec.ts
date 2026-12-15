import { leapwork } from "./leapwork";

// ai-studio-step-id: pw1q4mfro0
await leapwork.step("Launch demoblaze", async () => {
    // [Leapwork Play self-heal preserved previous code]
await page.goto('https://demoblaze.com');
}, { relativeXpath: ".//form/div/div/span/span/button" });

// ai-studio-step-id: pwzg9vq700
await leapwork.step("Click the Sony vaio i5 product link", async () => {
    // Click link "Sony vaio i5"
    await page.getByRole('link', { name: 'Sony vaio i5' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"tbodyid\"]/div[1]/div/div/h4/a" });

// ai-studio-step-id: pw1r0uziy0
await leapwork.step("Click the Add to cart button on the product page", async () => {
    // Click link "Add to cart"
    await page.getByRole('link', { name: 'Add to cart' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"tbodyid\"]/div[2]/div/a" });

// ai-studio-step-id: pw1klcwqz0
await leapwork.step("Click the Cart link in the navigation menu", async () => {
    // Click link "Cart"
    await page.getByRole('link', { name: 'Cart', exact: true }).click();
}, { action: "click", relativeXpath: "//*[@id=\"cartur\"]" });

// ai-studio-step-id: pw14vc8g80
await leapwork.step("Validate the cart item shows 'Sony vaio i5' on the STORE cart page", async () => {
    // Assert cell "Sony vaio i5" contains "Sony vaio i5"
    await expect(page.getByRole('cell', { name: 'Sony vaio i5' }).first()).toContainText("Sony vaio i5");
}, { action: "validate", relativeXpath: "//*[@id=\"tbodyid\"]/tr[1]/td[2]" });
