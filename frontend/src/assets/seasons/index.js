import phone00 from "./season-00-phone.webp";
import phone00Lqip from "./season-00-phone-lqip.jpg";
import desktop00 from "./season-00-desktop.webp";
import desktop00Lqip from "./season-00-desktop-lqip.jpg";
import phone01 from "./season-01-phone.webp";
import phone01Lqip from "./season-01-phone-lqip.jpg";
import desktop01 from "./season-01-desktop.webp";
import desktop01Lqip from "./season-01-desktop-lqip.jpg";
import phone02 from "./season-02-phone.webp";
import phone02Lqip from "./season-02-phone-lqip.jpg";
import desktop02 from "./season-02-desktop.webp";
import desktop02Lqip from "./season-02-desktop-lqip.jpg";
import phone03 from "./season-03-phone.webp";
import phone03Lqip from "./season-03-phone-lqip.jpg";
import desktop03 from "./season-03-desktop.webp";
import desktop03Lqip from "./season-03-desktop-lqip.jpg";
import phone04 from "./season-04-phone.webp";
import phone04Lqip from "./season-04-phone-lqip.jpg";
import desktop04 from "./season-04-desktop.webp";
import desktop04Lqip from "./season-04-desktop-lqip.jpg";
import phone05 from "./season-05-phone.webp";
import phone05Lqip from "./season-05-phone-lqip.jpg";
import desktop05 from "./season-05-desktop.webp";
import desktop05Lqip from "./season-05-desktop-lqip.jpg";
import phone06 from "./season-06-phone.webp";
import phone06Lqip from "./season-06-phone-lqip.jpg";
import desktop06 from "./season-06-desktop.webp";
import desktop06Lqip from "./season-06-desktop-lqip.jpg";
import phone07 from "./season-07-phone.webp";
import phone07Lqip from "./season-07-phone-lqip.jpg";
import desktop07 from "./season-07-desktop.webp";
import desktop07Lqip from "./season-07-desktop-lqip.jpg";
import phone08 from "./season-08-phone.webp";
import phone08Lqip from "./season-08-phone-lqip.jpg";
import desktop08 from "./season-08-desktop.webp";
import desktop08Lqip from "./season-08-desktop-lqip.jpg";
import phone09 from "./season-09-phone.webp";
import phone09Lqip from "./season-09-phone-lqip.jpg";
import desktop09 from "./season-09-desktop.webp";
import desktop09Lqip from "./season-09-desktop-lqip.jpg";
import phone10 from "./season-10-phone.webp";
import phone10Lqip from "./season-10-phone-lqip.jpg";
import desktop10 from "./season-10-desktop.webp";
import desktop10Lqip from "./season-10-desktop-lqip.jpg";
import phone11 from "./season-11-phone.webp";
import phone11Lqip from "./season-11-phone-lqip.jpg";
import desktop11 from "./season-11-desktop.webp";
import desktop11Lqip from "./season-11-desktop-lqip.jpg";

export const SEASON_ART = {
  "00": { phone: phone00, phoneLqip: phone00Lqip, desktop: desktop00, desktopLqip: desktop00Lqip },
  "01": { phone: phone01, phoneLqip: phone01Lqip, desktop: desktop01, desktopLqip: desktop01Lqip },
  "02": { phone: phone02, phoneLqip: phone02Lqip, desktop: desktop02, desktopLqip: desktop02Lqip },
  "03": { phone: phone03, phoneLqip: phone03Lqip, desktop: desktop03, desktopLqip: desktop03Lqip },
  "04": { phone: phone04, phoneLqip: phone04Lqip, desktop: desktop04, desktopLqip: desktop04Lqip },
  "05": { phone: phone05, phoneLqip: phone05Lqip, desktop: desktop05, desktopLqip: desktop05Lqip },
  "06": { phone: phone06, phoneLqip: phone06Lqip, desktop: desktop06, desktopLqip: desktop06Lqip },
  "07": { phone: phone07, phoneLqip: phone07Lqip, desktop: desktop07, desktopLqip: desktop07Lqip },
  "08": { phone: phone08, phoneLqip: phone08Lqip, desktop: desktop08, desktopLqip: desktop08Lqip },
  "09": { phone: phone09, phoneLqip: phone09Lqip, desktop: desktop09, desktopLqip: desktop09Lqip },
  "10": { phone: phone10, phoneLqip: phone10Lqip, desktop: desktop10, desktopLqip: desktop10Lqip },
  "11": { phone: phone11, phoneLqip: phone11Lqip, desktop: desktop11, desktopLqip: desktop11Lqip },
};

export function seasonArt(num) {
  return SEASON_ART[num] || SEASON_ART["00"];
}
