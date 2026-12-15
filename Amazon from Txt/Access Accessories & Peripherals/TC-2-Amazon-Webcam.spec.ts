import { leapwork } from "./leapwork";

// ai-studio-step-id: pwfcwvm800
await leapwork.step("Launch Amazon.in", async () => {
    // [Leapwork Play self-heal preserved previous code]
    // // Click button "Continue shopping"
    // await page.getByRole('button', { name: 'Continue shopping' }).click();
    // [/Leapwork Play self-heal preserved previous code]
    
    await page.goto('https://www.amazon.in');
}, { relativeXpath: ".//form/div/div/span/span/button" });

// ai-studio-step-id: pwqn6cfl00
await leapwork.step("Click on 'continue shopping'", async () => {
    // TODO: implement step
}, { action: "custom" });



// ai-studio-step-id: pwwaj4tv00
await leapwork.step("Click the Computers link in Amazon's primary navigation menu", async () => {
    // Click link "Computers"
    await page.getByRole('link', { name: 'Computers' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"nav-xshop\"]/ul/li[16]/div/a" });

// ai-studio-step-id: pw1nd4au40
await leapwork.step("Click Accessories & Peripherals in the Amazon Computers & Accessories category page", async () => {
    // Click span
    await page.getByRole('link', { name: 'Accessories & Peripherals' }).click();
}, { action: "click", relativeXpath: ".//div[1]/ul/li[2]/span/a/span" });

// ai-studio-step-id: pw1fuaq500
await leapwork.step("Click the Webcam category link under Computer Peripherals", async () => {
    // Click link "Webcam"
    await page.getByRole('link', { name: 'Webcam', exact: true }).click();
}, { action: "click", relativeXpath: "//*[@id=\"sobe_d_b_ms_6_2\"]/a[@aria-label=\"Webcam\"]" });

// ai-studio-step-id: pw1ghde4h0
await leapwork.step("Validate various webcam options are displayed", async () => {
    // TODO: implement step
}, { action: "custom" });
