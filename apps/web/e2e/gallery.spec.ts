import { test, expect } from "@playwright/test";

test("the synthetic replay computes a contract and both verdicts", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  const replay = page.getByRole("region", {
    name: "The Phantom Test interactive replay",
  });
  await replay.getByRole("button", { name: "Play replay" }).click();
  await replay.getByRole("button", { name: "Pause replay" }).click();
  const caption = replay.locator(".caption");
  await replay.getByRole("button", { name: "Evidence" }).click();
  await expect(caption).toContainText("unsupported-completion-claim");
  await replay.getByRole("button", { name: "Contract" }).click();
  await expect(caption).toContainText(/\d+ rules generated · FAIL/);
  await replay.getByRole("button", { name: "Verification" }).click();
  await expect(caption).toContainText("FAIL → PASS");
  await page.getByRole("button", { name: "Quickstart", exact: true }).click();
  await expect(page.locator("#commands")).toBeFocused();
});

test("community works offline after load with dated issue filters and credited pull requests", async ({
  page,
  isMobile,
}) => {
  await page.goto("./");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  if (isMobile) await nav.getByRole("button", { name: "More +" }).tap();
  await nav.getByRole("link", { name: "Contribute" }).click();
  await expect(page).toHaveTitle("Contribute to GlitchMuseum · GlitchMuseum");
  await expect(page.locator(".issue-list li")).toHaveCount(10);
  await page.context().setOffline(true);
  await page.getByRole("button", { name: "Web", exact: true }).click();
  await expect(page.locator(".issue-list li")).toHaveCount(3);
  await expect(page.locator(".issue-list a").first()).toHaveAttribute(
    "href",
    "https://github.com/fulminegit/glitchmuseum/issues/12",
  );
  await expect(page.locator(".credits li")).toHaveCount(7);
  await expect(page.locator(".credits li a")).toHaveCount(8);
});

test("select a different experiment, clear a previous verdict and find its pack", async ({
  page,
}) => {
  await page.goto("./#/lab");
  await page
    .getByRole("button", { name: "Run checks", exact: true })
    .first()
    .click();
  await expect(page.locator(".report-heading").first()).toContainText(
    "3 failed",
  );
  await page.getByLabel("Experiment").selectOption("GM-002");
  await expect(page.locator(".report-heading").first()).not.toContainText(
    "3 failed",
  );
  await page.getByRole("link", { name: "Inspect timeline" }).click();
  await expect(page.locator("h1")).toHaveText("The Imaginary API");
  await page.getByRole("button", { name: "Corrected timeline" }).click();
  await expect(
    page.getByRole("button", { name: "Corrected timeline" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: "Next GM-003" }).click();
  await expect(page.locator("h1")).toHaveText("The Forgotten Rule");
  await page.goto("./#/packs");
  await page.getByLabel("Search packs").fill("phantom test");
  await expect(page.getByRole("article").first()).toContainText("GM-001");
  await page.getByLabel("Search packs").fill("nothing matches");
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.getByRole("article")).toHaveCount(6);
});

test("keyboard jumps in Studio and Diff, session evidence in Sentinel", async ({
  page,
}) => {
  await page.goto("./#/studio");
  await page
    .getByRole("button", { name: /05 Review and export/ })
    .press("Enter");
  await expect(page.locator("#studio-4")).toBeFocused();
  await page.goto("./#/studio/compare");
  await page.getByRole("button", { name: "Try The Phantom Test" }).click();
  const differences = page.getByRole("group", { name: "Jump to a difference" });
  await differences.getByRole("button").nth(1).press("Enter");
  await expect(differences.getByRole("button").nth(1)).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.goto("./#/sentinel");
  await page.getByRole("button", { name: /Load synthetic demo/ }).click();
  await page.getByText(/Session timeline ·/).click();
  await expect(page.locator(".replay .timeline")).toBeVisible();
  await expect(page.locator(".limits")).toContainText("1 of 4 faults");
  await expect(page.locator(".finding-list").first()).toContainText(
    "confidence",
  );
  expect(
    await page.locator("html").evaluate((el) => el.scrollWidth <= innerWidth),
  ).toBe(true);
});
