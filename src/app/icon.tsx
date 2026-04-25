import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Favicon — “Jm” monogram (aligned with header branding) */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#faf7f2",
          color: "#8b7346",
          fontSize: 15,
          fontWeight: 600,
          fontStyle: "italic",
          fontFamily: 'Georgia, "Times New Roman", serif',
          letterSpacing: "-0.04em",
        }}
      >
        Jm
      </div>
    ),
    { ...size },
  );
}
