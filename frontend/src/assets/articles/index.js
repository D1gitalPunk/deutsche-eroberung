import phone from "./neandertaler-phone.webp";
import phoneLqip from "./neandertaler-phone-lqip.jpg";
import desktop from "./neandertaler-desktop.webp";
import desktopLqip from "./neandertaler-desktop-lqip.jpg";

const ARTICLE_ART = {
  neandertaler: { phone, phoneLqip, desktop, desktopLqip },
};

export function articleArt(id) {
  return ARTICLE_ART[id] || null;
}
