import { continueRender, delayRender, staticFile } from "remotion";

// Project font: IRANSansX (Farsi numerals), taken ONLY from the repo's own "IranSansX Pro.rar".
// scripts/setup.sh extracts the weights below into public/fonts/ (gitignored). Don't use any other font.
// FONT_TEXT = body text and labels, FONT_NUM = headlines and hero numbers (same family, heavier weight).
export const FONT_TEXT = "IRANSansX";
export const FONT_NUM = "IRANSansX Black";

const fonts: [string, string, string][] = [
  [FONT_TEXT, "fonts/IRANSansXFaNum-Regular.ttf", "400"],
  [FONT_TEXT, "fonts/IRANSansXFaNum-DemiBold.ttf", "600"],
  [FONT_NUM, "fonts/IRANSansXFaNum-Black.ttf", "900"],
];

const handle = delayRender("Loading fonts");
Promise.all(
  fonts.map(([family, file, weight]) => {
    const face = new FontFace(family, `url('${staticFile(file)}') format('truetype')`, { weight });
    return face.load().then((f) => document.fonts.add(f));
  }),
)
  .then(() => continueRender(handle))
  .catch((err) => console.error("Font load failed", err));
