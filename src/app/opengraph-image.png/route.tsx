import { ImageResponse } from "next/og";

import { OG_COLORS, loadOgAssets } from "@/lib/og";

export const dynamic = "force-static";

const SIZE = {
  width: 1200,
  height: 630,
};

const HIGHLIGHTS = [
  { label: "Windows Toys", accent: OG_COLORS.magenta },
  { label: "CesiumLoader", accent: OG_COLORS.cyan },
  { label: "Forge Market", accent: OG_COLORS.magenta },
  { label: "Replay Web", accent: OG_COLORS.cyan },
] as const;

export async function GET() {
  const { logoDataUrl, fonts } = await loadOgAssets();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: OG_COLORS.pageBg,
          color: OG_COLORS.ink,
          fontFamily: "NotoSans",
        }}
      >
        {/* Flat dual-color top accent bar */}
        <div style={{ display: "flex", width: "100%", height: "12px" }}>
          <div
            style={{
              width: "68%",
              height: "100%",
              backgroundColor: OG_COLORS.magenta,
            }}
          />
          <div
            style={{
              width: "32%",
              height: "100%",
              backgroundColor: OG_COLORS.cyan,
            }}
          />
        </div>

        {/* Main body */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "44px 72px 42px 72px",
          }}
        >
          {/* Center split: editorial copy left + flat logo showcase right */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "48px",
              flex: 1,
            }}
          >
            {/* Left column */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                justifyContent: "center",
              }}
            >
              {/* Brand title */}
              <div
                style={{
                  fontSize: "74px",
                  fontWeight: 800,
                  lineHeight: 1.05,
                  letterSpacing: "-0.03em",
                  color: OG_COLORS.ink,
                }}
              >
                Astral Party Toys
              </div>

              {/* Subtitle */}
              <div
                style={{
                  marginTop: "16px",
                  fontSize: "28px",
                  fontWeight: 600,
                  lineHeight: 1.3,
                  color: OG_COLORS.inkSecondary,
                }}
              >
                Open-Source Toolkit &amp; CesiumLoader Ecosystem
              </div>

              {/* Flat category chips */}
              <div
                style={{
                  marginTop: "36px",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                {HIGHLIGHTS.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "10px 18px",
                      backgroundColor: OG_COLORS.surface,
                      border: `2px solid ${OG_COLORS.border}`,
                      fontSize: "19px",
                      fontWeight: 600,
                      color: OG_COLORS.ink,
                    }}
                  >
                    <div
                      style={{
                        width: "10px",
                        height: "10px",
                        backgroundColor: item.accent,
                      }}
                    />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column: Flat geometric logo tile */}
            <div
              style={{
                display: "flex",
                position: "relative",
                width: "280px",
                height: "280px",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {/* Clean flat geometric corner markers */}
              <div
                style={{
                  position: "absolute",
                  top: "0px",
                  left: "0px",
                  width: "18px",
                  height: "18px",
                  backgroundColor: OG_COLORS.magenta,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: "0px",
                  left: "26px",
                  width: "10px",
                  height: "10px",
                  backgroundColor: OG_COLORS.ink,
                }}
              />

              {/* Solid cyan offset hard shadow block */}
              <div
                style={{
                  position: "absolute",
                  top: "40px",
                  left: "40px",
                  width: "236px",
                  height: "236px",
                  backgroundColor: OG_COLORS.cyan,
                }}
              />

              {/* Main logo frame */}
              <div
                style={{
                  position: "absolute",
                  top: "28px",
                  left: "28px",
                  width: "236px",
                  height: "236px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: OG_COLORS.surface,
                  border: `3px solid ${OG_COLORS.borderStrong}`,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logoDataUrl}
                  alt=""
                  width={192}
                  height={192}
                  style={{ width: "192px", height: "192px" }}
                />
                {/* Signature magenta corner square */}
                <div
                  style={{
                    position: "absolute",
                    right: "0px",
                    bottom: "0px",
                    width: "18px",
                    height: "18px",
                    backgroundColor: OG_COLORS.magenta,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Flat footer strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: `2px solid ${OG_COLORS.border}`,
              paddingTop: "22px",
              marginTop: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  backgroundColor: OG_COLORS.magenta,
                }}
              />
              <span
                style={{
                  fontFamily: "JetBrainsMono",
                  fontSize: "22px",
                  fontWeight: 700,
                  color: OG_COLORS.ink,
                }}
              >
                aspatoys.github.io
              </span>
            </div>
            <span
              style={{
                fontSize: "20px",
                fontWeight: 600,
                color: OG_COLORS.inkMuted,
              }}
            >
              AstralParty Toys · Open-Source Community
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...SIZE,
      fonts,
    }
  );
}
