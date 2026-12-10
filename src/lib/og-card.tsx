import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

export async function renderOgImage(title: string, kicker: string) {
  const font = await readFile(join(process.cwd(), "src/assets/fonts/NotoSerifThai-Regular.ttf"));

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#FCFBF8",
        color: "#191816",
        padding: "72px 80px",
      }}
    >
      <div style={{ display: "flex", fontSize: 28, color: "#7E5438", letterSpacing: 0 }}>
        {kicker}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: title.length > 42 ? 52 : 64,
          lineHeight: 1.45,
          fontFamily: "Noto Serif Thai",
          letterSpacing: 0,
          maxWidth: 1000,
        }}
      >
        {title}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 72, height: 2, background: "#1C241E" }} />
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "#465645",
            fontFamily: "Noto Serif Thai",
            letterSpacing: 0,
          }}
        >
          หอมดี มีเรื่องเล่า
        </div>
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        {
          name: "Noto Serif Thai",
          data: font,
          weight: 400,
          style: "normal",
        },
      ],
    }
  );
}
