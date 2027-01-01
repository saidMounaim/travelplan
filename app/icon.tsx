import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex" }}>
        <svg width="32" height="32" viewBox="0 0 32 32">
          <rect y="6" width="32" height="20" rx="10" fill="#1730cf" />
          <path d="M6 24 13 14l5 5 3-3 6 7.5Q25 26 22 26H10Q8 26 6 24z" fill="#fff" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
