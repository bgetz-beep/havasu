import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE } from "@/content/site";

export const alt = `${SITE.name} - ${SITE.eventDates} in ${SITE.location}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const heroBuffer = await readFile(join(process.cwd(), "public/og/hero.jpg"));
  const heroDataUri = `data:image/jpeg;base64,${heroBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", backgroundColor: "#0e0e0e" }}>
        <img
          src={heroDataUri}
          width={1200}
          height={630}
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.65) 55%, rgba(14,14,14,0.95) 100%)",
          }}
        />
        <div style={{ position: "absolute", top: 40, left: 60, display: "flex", alignItems: "center" }}>
          <div style={{ fontSize: 22, color: "#b12a24", letterSpacing: 8, fontWeight: 700, textTransform: "uppercase" }}>
            PRCA Sanctioned
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 70, left: 60, right: 60, display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, color: "#b12a24", letterSpacing: 10, fontWeight: 700, textTransform: "uppercase" }}>
            March 19-21, 2027 · Lake Havasu City, AZ
          </div>
          <div
            style={{
              fontSize: 110,
              color: "#f5eedf",
              fontWeight: 900,
              lineHeight: 1,
              marginTop: 18,
              textTransform: "uppercase",
              letterSpacing: 2,
            }}
          >
            Lake Havasu Stampede
          </div>
          <div style={{ fontSize: 36, color: "#f5eedf", marginTop: 18, opacity: 0.92 }}>
            PRCA Rodeo
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
