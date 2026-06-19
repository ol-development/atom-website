"use client";

/* Light mode: colored logos on white chips.
   Dark mode: chips become dark + outlined, and each logo is forced to a
   pure-white silhouette (brightness-0 invert) so it reads on black.
   Broadway has extra padding in the image file — scale-[1.5] crops it. */

/* Dark-mode handling per logo:
   - default      → flat white silhouette (brightness-0 invert), for dark/black
                    logos on a transparent background.
   - solidBg      → source has an opaque white background; grayscale+invert+
                    mix-blend-screen drops that white so only the logo shows.
   - keepColor    → self-contained coloured badge (own background); render as-is.
   - lightChip    → multicolour/black-on-transparent logo that can't go white;
                    keep it on a white chip in dark mode too. */
const clients: {
  name: string;
  file: string;
  darkFile?: string;
  darkInvert?: boolean;
  crop?: boolean;
  solidBg?: boolean;
  keepColor?: boolean;
  lightChip?: boolean;
  whiteOnBlack?: boolean;
  /* Enlarge a logo that renders too small inside its chip. The image keeps
     object-contain so it stays centred; boosted logos also get tighter chip
     padding so the extra size lives inside the box. */
  scale?: number;
}[] = [
  // Colour logos in light mode, dedicated grayscale art in dark mode.
  // darkInvert = the grayscale art is dark, so flip it to a white silhouette.
  { name: "Abhibus", file: "Abhibus-logo.png", darkFile: "Abhibus-grayscale.png", scale: 1.15 },
  { name: "Blinkit", file: "Blinkit-yellow-rounded.svg", darkFile: "blinkit-grayscale.png" },
  { name: "Broadway", file: "Broadway%20logo.png", crop: true },
  { name: "Heritage", file: "Heritage-Logo-1-scaled.jpg", solidBg: true, scale: 1.45 },
  { name: "ITC", file: "ITC_Limited_Logo.png" },
  { name: "JioHotstar", file: "JioHotstar_2025.png" },
  { name: "Medanta Hospital", file: "Medanta-The-Medicity-Logo-Vector.png" },
  { name: "NXT Wave", file: "NXT%20Wave%20logo.jpg", solidBg: true, scale: 1.4 },
  { name: "Shaadi.com", file: "New_logo_of_Shaadi.png" },
  { name: "Paytm", file: "Paytm_Logo.jpg", solidBg: true, scale: 1.45 },
  { name: "Prime Video", file: "Prime_Video%20Logo.svg", scale: 1.3 },
  { name: "Spykar", file: "SPYKAR-JEANS-new-Logo-Vector.svg-.png", darkFile: "spykar-grayscale.png", darkInvert: true },
  { name: "XYXX", file: "XYXX_Wordmark_Black.png", scale: 1.35 },
  { name: "Zomato", file: "Zomato_logo.png", darkFile: "zomato-grayscale.png" },
  { name: "McDowell's", file: "mcdowells.jpg", whiteOnBlack: true },
  { name: "Namma Yatri", file: "namma%20yatri%20logo.png", darkFile: "nami-yatri-grayscale.png", darkInvert: true, scale: 1.35 },
  { name: "Nikon", file: "nikon-7-logo.png", scale: 1.3 },
  { name: "Sattva", file: "sattva%20logo.png" },
  { name: "T-Hub", file: "t-hub-logo.png" },
];

function LogoChip({
  name,
  file,
  darkFile,
  darkInvert,
  crop,
  solidBg,
  keepColor,
  lightChip,
  whiteOnBlack,
  scale,
}: {
  name: string;
  file: string;
  darkFile?: string;
  darkInvert?: boolean;
  crop?: boolean;
  solidBg?: boolean;
  keepColor?: boolean;
  lightChip?: boolean;
  whiteOnBlack?: boolean;
  scale?: number;
}) {
  const zoom = scale ?? (crop ? 1.5 : 1);
  const zoomStyle = zoom !== 1 ? { transform: `scale(${zoom})` } : undefined;
  const imgClass = "h-full w-full object-contain";

  // Dark-mode image filter. On hover the chip bg turns white, so filters that
  // make logos white (brightness-0 invert) must be stripped — otherwise a white
  // logo on a white bg would be invisible.
  let darkFilter = "";
  if (solidBg) {
    // grayscale+invert+screen drops the image's white bg in dark; snap to none on hover
    // (no filter transition — avoids the double-white-bg flash as blend animates off)
    darkFilter = "dark:grayscale dark:invert dark:mix-blend-screen dark:group-hover:[filter:none] dark:group-hover:mix-blend-normal";
  } else if (keepColor || lightChip) {
    darkFilter = "";
  } else if (whiteOnBlack) {
    // source: white on black bg; invert for light mode; on hover chip is white so re-invert
    darkFilter = "invert dark:invert-0 dark:mix-blend-screen dark:group-hover:invert dark:group-hover:[mix-blend-mode:normal]";
  } else {
    // default dark/black logo made white via filter; snap filter off on hover so it shows on white chip
    darkFilter = "dark:brightness-0 dark:invert dark:group-hover:[filter:none]";
  }

  const pad = scale ? "px-1.5 py-1 md:px-2" : "px-3 py-2 md:px-4";
  // group so children can react to hover; relative+z-0 so hover z-10 stacks above siblings
  const chipBase = `group relative z-0 flex h-14 w-36 shrink-0 items-center justify-center overflow-hidden rounded-xl ${pad} md:h-16 md:w-44`
    + ` transition-[transform,box-shadow,background-color,border-color] duration-300 ease-out`
    // 3-D pop-out — both light and dark: scale up, lift, cast a shadow, come to front
    + ` hover:scale-[1.14] hover:-translate-y-1 hover:z-10 hover:shadow-[0_20px_48px_rgba(0,0,0,0.18)]`
    // Dark mode: turn chip white so coloured logo shows, deepen shadow
    + ` dark:hover:bg-white dark:hover:border-transparent dark:hover:shadow-[0_20px_48px_rgba(0,0,0,0.55)]`;

  const chipClass = lightChip
    ? `${chipBase} bg-white`
    : `${chipBase} bg-white dark:border dark:border-white/15 dark:bg-white/[0.03]`;

  return (
    <div className={chipClass}>
      {darkFile ? (
        // Crossfade: colored original fades in, dark variant fades out, on dark hover
        <div className="relative h-full w-full">
          <img
            src={`/clients/${file}`}
            alt={name}
            style={zoomStyle}
            className={`absolute inset-0 ${imgClass} opacity-100 transition-opacity duration-300 dark:opacity-0 dark:group-hover:opacity-100`}
          />
          <img
            src={`/clients/${darkFile}`}
            alt={name}
            style={zoomStyle}
            className={`absolute inset-0 ${imgClass} opacity-0 transition-opacity duration-300 dark:opacity-100 dark:group-hover:opacity-0 ${darkInvert ? "brightness-0 invert" : ""}`}
          />
        </div>
      ) : (
        <img src={`/clients/${file}`} alt={name} style={zoomStyle} className={`${imgClass} ${darkFilter}`} />
      )}
    </div>
  );
}

export default function LogoMarquee() {
  const mid = Math.ceil(clients.length / 2);
  const row1 = clients.slice(0, mid);
  const row2 = clients.slice(mid);

  return (
    <div className="flex flex-col gap-2 md:gap-3">
      <div className="marquee-wrap py-2">
        <div className="marquee gap-3 md:gap-4">
          {[...row1, ...row1].map((c, i) => (
            <LogoChip key={`r1-${c.name}-${i}`} {...c} />
          ))}
        </div>
      </div>
      <div className="marquee-wrap py-2">
        <div className="marquee marquee-reverse gap-3 md:gap-4">
          {[...row2, ...row2].map((c, i) => (
            <LogoChip key={`r2-${c.name}-${i}`} {...c} />
          ))}
        </div>
      </div>
    </div>
  );
}
