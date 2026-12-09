import { test, expect } from "@playwright/test";

test("static table value", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    await expect(page).toHaveURL(/playwrightpractice/);
    console.log(await page.title());
    await expect(page).toHaveTitle(/practice/i);

    const tablebody = page.locator('table[name="BookTable"] tbody');
    await expect(tablebody).toBeVisible();

    //1 count number of rows in a table
    const rows = tablebody.locator('tr');//all rows
    await expect(rows).toHaveCount(7);

    const Rowcount = await rows.count()
    console.log(`Number of rows in a table : ${Rowcount}`);
    expect(Rowcount).toBe(7)

    //1 count number of headers in a table
    const headers = tablebody.locator('th');//all headers
    expect(headers).toHaveCount(4)
    const headerCount = await headers.count();
    console.log(`Number of headers in a table : ${headerCount}`)
    console.log("---------------------------")

    //read all data from 2nd row
    const secondRow = rows.nth(2);
    const secndrowtext = (await secondRow.locator('td').allTextContents()).map(t => t.trim());
    console.log(secndrowtext)
    console.log("---------------------------")

    for (let i of secndrowtext) {
        console.log(i);

    }
    console.log("---------------------------")

});


test.only("lowest price subject", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    const subjectCells = page.locator('[name="BookTable"] tr td:nth-child(3)');
    const priceCells = page.locator('[name="BookTable"] tr td:nth-child(4)');
    await expect(priceCells.first()).toBeVisible();

    const subjects = (await subjectCells.allInnerTexts()).map(s => s.trim());
    const prices = (await priceCells.allInnerTexts()).map(p => Number(p.trim()));
    console.log(`subject : ${subjects}`)
    console.log(`prices : ${prices}`)

    const length = await prices.length;
    console.log(`length : ${length}`)

    let lowestIndex = 0;

    for (let i = 1; i < prices.length; i++) {
        if (prices[i] < prices[lowestIndex]) {
            lowestIndex = i;
        }
    }


    let secondLargest = prices[0];
    let largest = prices[0]

    for (let j = 1; j < prices.length; j++) {

        if (prices[j] > largest) {
            secondLargest = largest;   // old largest becomes second
            largest = prices[j];
        } else if (prices[j] !== largest &&
            (secondLargest === null || prices[j] > secondLargest)) {
            secondLargest = prices[j];
        }
    }

    console.log('Lowest Price:', prices[lowestIndex]);
    console.log('Subject:', subjects[lowestIndex]);

    console.log('Largest:', largest);              // 3000
    console.log('Second largest:', secondLargest);
});