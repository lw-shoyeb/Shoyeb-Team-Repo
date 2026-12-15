import { leapwork } from "./leapwork";

// ai-studio-step-id: pw1swi06k0
await leapwork.step("Click \"Countries\"", async () => {
    // Check checkbox
    await page.getByLabel('Countries').check();
}, { relativeXpath: "//*[@id=\"nav_check_maps\"]" });

// ai-studio-step-id: pwhv8kz100
await leapwork.step("Validate the Afghanistan country link shows “Afghanistan” on the countries page", async () => {
    // Assert link "Afghanistan" contains "Afghanistan"
    await expect(page.getByRole('link', { name: 'Afghanistan' })).toContainText("Afghanistan");
}, { action: "validate", relativeXpath: "//*[@id=\"item_name\"]/a" });
