import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/portfolio";

export const alt = "Muhammad Daffa' Ayyasy — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stack = ["NestJS", "Next.js", "TypeScript", "PostgreSQL"];

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public/images/profile-about-square.jpg"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
          background: "linear-gradient(135deg, #050506 0%, #14142b 100%)",
          color: "#EDEDEF",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
          <div style={{ fontSize: 66, lineHeight: 1.1 }}>{profile.name}</div>
          <div style={{ marginTop: 20, color: "#8C95EC", fontSize: 40 }}>{profile.role}</div>
          <div style={{ display: "flex", flexWrap: "wrap", marginTop: 40 }}>
            {stack.map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  marginRight: 14,
                  marginBottom: 14,
                  padding: "8px 20px",
                  border: "2px solid #5E6AD2",
                  borderRadius: 12,
                  fontSize: 26,
                }}
              >
                {item}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 26, color: "#A9ADB6", fontSize: 26 }}>daffaayyasy.online</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${photo}`} alt="" width={340} height={340} style={{ borderRadius: 28 }} />
      </div>
    ),
    size,
  );
}
