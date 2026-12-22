/**
 * The link-preview image, in the style Hyper's Neverland tools share. Copied from the lib/brand.tsx used by
 * Wisdom of the Wind, Hook's Nook, Mermaid Maths and Benny's Stick, with only this app's motif: framed veDUST cards.
 */
import { ImageResponse } from "next/og";

const NIGHT = "#12002c";
const LAVENDER = "#e5cdfe";

const svgUrl = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

/** Fetches one font weight from Google Fonts as TTF, cut down to the characters used. */
async function googleFont(family: string, weight: number, text: string): Promise<ArrayBuffer> {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`)).text();
  const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error(`No ${family} font file`);
  return (await fetch(url)).arrayBuffer();
}

/** A veDUST card back: gold frame, night-purple face, one glint in the middle. */
const CARD_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 80">
  <defs>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6d8"/><stop offset=".45" stop-color="#ffd77a"/><stop offset="1" stop-color="#e9a23b"/></linearGradient>
    <linearGradient id="face" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a2496"/><stop offset="1" stop-color="#1d0540"/></linearGradient>
  </defs>
  <rect x="2" y="2" width="56" height="76" rx="8" fill="url(#face)" stroke="url(#gold)" stroke-width="3"/>
  <rect x="8" y="8" width="44" height="64" rx="4" fill="none" stroke="url(#gold)" stroke-opacity=".45" stroke-width="1.2"/>
  <path transform="translate(18 28)" d="M12 0C12.8 7.2 16.8 11.2 24 12C16.8 12.8 12.8 16.8 12 24C11.2 16.8 7.2 12.8 0 12C7.2 11.2 11.2 7.2 12 0Z" fill="url(#gold)"/>
</svg>`;

/** Cards kept to the edges, like the other apps' decorations: x, y, width, tilt. */
function cardMarks() {
  const cards = [[84, 78, 54, -14], [168, 440, 40, 12], [92, 500, 30, -20], [1056, 72, 46, 12], [1010, 456, 58, -10], [1122, 330, 28, 18]];
  return cards.map(([x, y, w, tilt], i) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img key={i} src={svgUrl(CARD_SVG)} width={w} height={(w * 4) / 3} alt="" style={{ position: "absolute", left: x, top: y, opacity: 0.8, transform: `rotate(${tilt}deg)` }} />
  ));
}

export const shareImageSize = { width: 1200, height: 630 };

/** The link preview: shared backdrop with the motif, the Cinzel title, one line on what it does. */
export async function shareImage({ name, tagline, domain }: { name: string; tagline: string; domain: string }) {
  let fonts: { name: string; data: ArrayBuffer; weight: 400 | 600; style: "normal" }[] = [];
  try {
    fonts = [
      { name: "Cinzel", data: await googleFont("Cinzel", 400, name), weight: 400, style: "normal" },
      { name: "Quicksand", data: await googleFont("Quicksand", 600, tagline + domain), weight: 600, style: "normal" },
    ];
  } catch {
    // Without network the preview still renders, in the default font.
  }
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          backgroundColor: NIGHT,
          backgroundImage:
            "radial-gradient(ellipse 60% 40% at 12% 0%, rgba(126,99,255,0.2) 0%, transparent 70%), radial-gradient(ellipse 50% 35% at 80% 4%, rgba(180,82,255,0.24) 0%, transparent 70%), linear-gradient(116deg, #2e0958, #10002c 50%, #200041)",
          fontFamily: "Quicksand",
        }}
      >
        <div style={{ position: "absolute", left: 300, top: 140, width: 600, height: 300, borderRadius: 999, background: "rgba(154,92,255,0.25)", filter: "blur(80px)" }} />
        {cardMarks()}
        <div
          style={{
            fontFamily: "Cinzel",
            fontSize: name.length > 20 ? 72 : name.length > 14 ? 88 : 104,
            letterSpacing: "0.06em",
            backgroundImage: `linear-gradient(180deg, #ffffff 35%, ${LAVENDER})`,
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {name}
        </div>
        <div style={{ marginTop: 18, fontSize: 36, color: "#d4cedc", maxWidth: 900, textAlign: "center" }}>{tagline}</div>
        <div style={{ position: "absolute", bottom: 40, fontSize: 26, color: LAVENDER }}>{domain}</div>
      </div>
    ),
    { ...shareImageSize, fonts },
  );
}
