// Takes the onboarding video's 11 screenshots from the app running locally
// against the sample backend. See video/README.md ("Screenshots").
const path = require("node:path");
const { chromium } = require("playwright");

const APP = process.env.APP_URL || "http://localhost:3211";
const OUT = path.resolve(__dirname, "../../public/shots");
const OPENING =
  "AI systems now help decide who gets a loan, a job interview or a medical referral. When those systems fail, people are harmed and nobody is clearly responsible. Firm rules fix that.";

(async () => {
  const { authCookie } = await import("./fake-backend.mjs");
  const { debates } = await import("./sample-data.mjs");
  // Set CHROME_PATH to use an already-installed Chrome or Chromium.
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });

  const open = async (signedIn) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
      colorScheme: "dark",
      reducedMotion: "reduce",
    });
    await context.addInitScript(() => localStorage.setItem("debate-theme", "dark"));
    if (signedIn) await context.addCookies([{ ...authCookie, url: APP }]);
    const page = await context.newPage();
    // Keep third-party calls (error reporting, fonts) from delaying a shot.
    await page.route(/sentry\.io/, (route) => route.abort());
    return page;
  };

  const shoot = async (page, file) => {
    await page.waitForLoadState("networkidle").catch(() => {});
    // Hide the development-only badge Next.js draws in the corner.
    await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(OUT, file) });
    console.log("saved", file);
  };

  const guest = await open(false);
  await guest.goto(APP + "/");
  await shoot(guest, "01-home.png");
  await guest.goto(APP + "/login");
  await shoot(guest, "02-sign-in.png");

  const page = await open(true);
  const next = () => page.getByRole("button", { name: "Continue" }).click();

  await page.goto(APP + "/debate/new");
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await shoot(page, "03-format.png");
  await next();
  await page.getByText("AI Regulation", { exact: true }).first().click();
  await shoot(page, "04-motion.png");
  await next();
  await page.getByText("The Logician", { exact: true }).first().click();
  await shoot(page, "05-opponent.png");
  await next();
  await shoot(page, "06-review.png");

  await page.goto(`${APP}/debate/${debates.opening.id}`);
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.locator("textarea").first().fill(OPENING);
  await shoot(page, "07-opening.png");

  await page.goto(`${APP}/debate/${debates.rebuttal.id}`);
  await shoot(page, "08-rebuttal.png");

  await page.goto(`${APP}/debate/${debates.finished.id}`);
  await page.getByRole("button", { name: "Get Feedback" }).scrollIntoViewIfNeeded();
  await shoot(page, "09-get-feedback.png");

  await page.goto(`${APP}/debate/${debates.scored.id}`);
  await page.getByText("Coaching Notes").scrollIntoViewIfNeeded();
  await shoot(page, "10-feedback.png");

  await page.goto(APP + "/debate");
  await shoot(page, "11-my-debates.png");

  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
