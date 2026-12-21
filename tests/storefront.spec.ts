import { expect, test } from "@playwright/test";

test("guest search, wishlist, variant selection and persistent cart", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("heading", { name: "STYLE IN MOTION." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Search products" }).click();
  await page
    .getByRole("textbox", { name: "Search catalog" })
    .fill("black jeans");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Results for “black jeans”." }),
  ).toBeVisible();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Save Studio Wide Leg Jeans to wishlist" })
    .click();
  await page.getByRole("link", { name: "Wishlist, 1 item" }).click();
  await expect(
    page.getByRole("link", { name: "Studio Wide Leg Jeans", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Studio Wide Leg Jeans", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "34", exact: true }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Add to bag" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toHaveText(
    "Please choose your size.",
  );
  await page.getByRole("button", { name: "28", exact: true }).click();
  await page.getByRole("button", { name: "Add to bag" }).click();
  await page.getByRole("link", { name: "View your bag" }).click();
  await expect(page.getByText("Black · Size 28")).toBeVisible();
  await page
    .getByRole("button", { name: "Increase quantity of Studio Wide Leg Jeans" })
    .click();
  await expect(page.locator(".summary-total strong")).toHaveText("₹3,398");
  await page.reload();
  await expect(page.locator(".summary-total strong")).toHaveText("₹3,398");
  await page.getByRole("link", { name: "Continue to checkout" }).click();
  await expect(page.getByRole("heading", { name: "Checkout." })).toBeVisible();
});

test("campaign navigation, catalog filters, and responsive width", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Next collection" }).click();
  await expect(
    page.getByRole("heading", { name: "GO YOUR OWN WAY." }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Shop denim", exact: true })
    .last()
    .click();
  await expect(page.locator(".product-card")).toHaveCount(1);
  if (await page.getByRole("button", { name: "Filters" }).isVisible())
    await page.getByRole("button", { name: "Filters" }).click();
  await page.getByLabel("Black", { exact: true }).check();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByLabel("White", { exact: true }).check();
  await expect(
    page.getByRole("heading", { name: "No pieces found." }),
  ).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    )
    .toBe(true);
});

test("account offers email and mobile sign-in", async ({ page }) => {
  await page.goto("/account?next=/checkout", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("button", { name: "Email", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByLabel("Email address")).toBeVisible();
  await page
    .getByRole("button", { name: "Mobile number", exact: true })
    .click();
  await expect(
    page.getByLabel("Mobile number", { exact: false }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Send OTP", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Sign in to continue with your shopping bag."),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "New to ANTRIC? Create an account" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Join ANTRIC." }),
  ).toBeVisible();
  await expect(page.getByLabel("Email address")).toBeVisible();
  await expect(page.getByLabel("Full name")).toBeVisible();
});
