import { test } from "@playwright/test";

let url: string ="https://the-internet-5chk.onrender.com/";

test("Getting the title of the page", async ({ page }) => {
  await page.goto(url);

  // pause for three seconds.
  await page.waitForTimeout(3000);

  let actualTitle = await page.title();

  console.log(actualTitle);

});

test('Getting the current url of the page', async ({ page }) => {
  await page.goto(url);

  let actualURL = page.url();

  console.log(actualURL);
  
});

test('Set the window size', async ({ page }) => {
  await page.goto(url);
  await page.setViewportSize({ width: 1280, height: 720 });
});
