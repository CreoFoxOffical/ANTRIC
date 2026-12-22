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
  await expect(page.locator(".product-card")).toHaveCount(3);
  if (await page.getByRole("button", { name: "Filters" }).isVisible())
    await page.getByRole("button", { name: "Filters" }).click();
  await page.getByLabel("Black", { exact: true }).check();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByLabel("White", { exact: true }).check();
  await page.getByLabel("Black", { exact: true }).uncheck();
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

test("collection discovery, shareable filters and quick add", async ({
  page,
}) => {
  await page.goto("/collections", { waitUntil: "domcontentloaded" });
  await page.getByRole("link", { name: /Denim days/ }).click();
  await expect(
    page.getByRole("heading", { name: "Denim days." }),
  ).toBeVisible();
  await expect(page.locator(".product-card")).toHaveCount(3);
  if (await page.getByRole("button", { name: "Filters" }).isVisible())
    await page.getByRole("button", { name: "Filters" }).click();
  await page.getByLabel("Blue", { exact: true }).check();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await expect(page).toHaveURL(/color=Blue/);
  await page.reload();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Quick add Relaxed Blue Denim" })
    .click();
  const dialog = page.getByRole("dialog", {
    name: "Quick add Relaxed Blue Denim",
  });
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("button", { name: "36", exact: true }),
  ).toBeDisabled();
  await dialog.getByRole("button", { name: "32", exact: true }).click();
  await dialog.getByRole("button", { name: "Add to bag" }).click();
  await expect(
    dialog.getByRole("button", { name: "Added to bag" }),
  ).toBeVisible();
  await dialog.getByRole("link", { name: "View bag" }).click();
  await expect(page.getByText("Blue · Size 32")).toBeVisible();
  await page.goto("/shop?q=blue+jeans+under+1500", {
    waitUntil: "domcontentloaded",
  });
  await expect(page.locator(".product-card")).toHaveCount(1);
  await expect(
    page.getByRole("link", { name: "Relaxed Blue Denim", exact: true }),
  ).toBeVisible();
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
  await page
    .getByRole("button", { name: "Already have an account? Sign in" })
    .click();
  await page
    .getByRole("button", { name: "Mobile number", exact: true })
    .click();
  await page.getByRole("button", { name: "Send OTP", exact: true }).click();
  await page.getByLabel("Verification code").fill("123456");
  await page.getByRole("button", { name: "Verify and sign in" }).click();
  await expect(page.getByRole("heading", { name: "Checkout." })).toBeVisible();
  await page.goto("/account", { waitUntil: "domcontentloaded" });
  await expect(
    page.getByRole("heading", { name: "Hello, Aarav." }),
  ).toBeVisible();
});

test("showroom checkout and linked admin fulfillment workflow", async ({
  page,
}) => {
  await page.goto("/products/wide-leg-black-jeans", {
    waitUntil: "domcontentloaded",
  });
  await page.getByRole("button", { name: "28", exact: true }).click();
  await page.getByRole("button", { name: "Buy now" }).click();
  await page.getByRole("button", { name: "Use demo account" }).click();
  await expect(
    page.getByRole("heading", { name: "Where should we deliver?" }),
  ).toBeVisible();
  await page.getByLabel("Promo code").fill("ANTRIC10");
  await page.getByRole("button", { name: "Apply", exact: true }).click();
  await expect(page.getByText(/ANTRIC10 applied/)).toBeVisible();
  await page.getByRole("button", { name: /Place demo order/ }).click();
  await expect(
    page.getByRole("heading", { name: "You're all set!" }),
  ).toBeVisible();
  const orderUrl = page.url();
  const orderId = orderUrl.split("/").pop()?.split("?")[0] ?? "";
  await page.goto("/admin", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Orders", exact: true }).click();
  await page
    .getByLabel(`Fulfillment status for ${orderId}`)
    .selectOption("Shipped");
  await page.goto(orderUrl, { waitUntil: "domcontentloaded" });
  await expect(page.locator(".tracking-step.reached").last()).toContainText(
    "Shipped",
  );
  await page.goto("/account/orders/AN-24071", {
    waitUntil: "domcontentloaded",
  });
  await page
    .getByRole("button", { name: "Request return or exchange" })
    .click();
  await page.getByRole("button", { name: "Submit demo request" }).click();
  await expect(
    page.getByRole("heading", { name: "Return request" }),
  ).toBeVisible();
  await page.goto("/admin", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: /Returns/ }).click();
  await page
    .getByRole("row")
    .filter({ hasText: "AN-24071" })
    .getByRole("button", { name: "Approve", exact: true })
    .click();
  await page.goto("/account/orders/AN-24071", {
    waitUntil: "domcontentloaded",
  });
  await expect(page.getByText("Approved", { exact: true })).toBeVisible();
});
