import { ImageResponse } from "next/og";
import { caseStudy } from "@/content/internal-audit-case-study";
import { profile } from "@/content/portfolio";

export const alt = "Internal Audit Management System — case study by Muhammad Daffa' Ayyasy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 80px",
          background: "linear-gradient(135deg, #050506 0%, #14142b 100%)",
          color: "#EDEDEF",
        }}
      >
        <div style={{ color: "#8C95EC", fontSize: 30 }}>Case study</div>
        <div style={{ marginTop: 18, fontSize: 72, lineHeight: 1.1 }}>{caseStudy.title}</div>
        <div style={{ display: "flex", flexWrap: "wrap", marginTop: 44 }}>
          {caseStudy.workflow.map((step) => (
            <div
              key={step.title}
              style={{ display: "flex", marginRight: 14, marginBottom: 14, padding: "8px 20px", border: "2px solid #5E6AD2", borderRadius: 12, fontSize: 26 }}
            >
              {step.title}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 26, color: "#A9ADB6", fontSize: 26 }}>{`${profile.name} · daffaayyasy.online`}</div>
      </div>
    ),
    size,
  );
}
