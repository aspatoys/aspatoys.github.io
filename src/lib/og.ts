import { readFile } from "node:fs/promises";
import { join } from "node:path";

export type OgFontOption = {
  name: string;
  data: Buffer;
  style: "normal";
  weight: 400 | 500 | 600 | 700 | 800;
};

export type OgAssets = {
  logoDataUrl: string;
  fonts: OgFontOption[];
};

async function readPublicOgFile(fileName: string): Promise<Buffer> {
  return readFile(
    /* turbopackIgnore: true */ join(process.cwd(), "public", "og", fileName)
  );
}

let cachedAssetsPromise: Promise<OgAssets> | null = null;

export function loadOgAssets(): Promise<OgAssets> {
  if (!cachedAssetsPromise) {
    cachedAssetsPromise = (async () => {
      const [
        logoBuf,
        sansRegular,
        sansSemiBold,
        sansExtraBold,
        monoMedium,
        monoBold,
      ] = await Promise.all([
        readPublicOgFile("logo.png"),
        readPublicOgFile("NotoSans-Regular.ttf"),
        readPublicOgFile("NotoSans-SemiBold.ttf"),
        readPublicOgFile("NotoSans-ExtraBold.ttf"),
        readPublicOgFile("JetBrainsMono-Medium.ttf"),
        readPublicOgFile("JetBrainsMono-Bold.ttf"),
      ]);

      return {
        logoDataUrl: `data:image/png;base64,${logoBuf.toString("base64")}`,
        fonts: [
          {
            name: "NotoSans",
            data: sansRegular,
            style: "normal",
            weight: 400,
          },
          {
            name: "NotoSans",
            data: sansSemiBold,
            style: "normal",
            weight: 600,
          },
          {
            name: "NotoSans",
            data: sansExtraBold,
            style: "normal",
            weight: 800,
          },
          {
            name: "JetBrainsMono",
            data: monoMedium,
            style: "normal",
            weight: 500,
          },
          {
            name: "JetBrainsMono",
            data: monoBold,
            style: "normal",
            weight: 700,
          },
        ],
      };
    })();
  }

  return cachedAssetsPromise;
}

export const OG_COLORS = {
  pageBg: "#F6F7F9",
  surface: "#FFFFFF",
  elevated: "#EEF0F4",
  border: "#D1D5DB",
  borderStrong: "#111827",
  ink: "#111827",
  inkSecondary: "#4B5563",
  inkMuted: "#64748B",
  magenta: "#FF1493",
  magentaSoft: "#FFE6F3",
  cyan: "#00CED1",
  cyanInk: "#007F82",
  cyanSoft: "#E6FAFA",
} as const;
