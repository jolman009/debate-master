import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/newsreader/500.css";
import "@fontsource/newsreader/600.css";
import { continueRender, delayRender } from "remotion";

// Hold rendering until the app's two typefaces are ready, so no frame
// is drawn in a fallback font.
const handle = delayRender("Loading Inter and Newsreader");
Promise.all([
  document.fonts.load("400 20px Inter"),
  document.fonts.load("600 20px Inter"),
  document.fonts.load("700 20px Inter"),
  document.fonts.load("500 20px Newsreader"),
  document.fonts.load("600 20px Newsreader"),
])
  .then(() => continueRender(handle))
  .catch(() => continueRender(handle));
