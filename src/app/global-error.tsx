"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="th">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          background: "#F9F6F1",
          color: "#192D39",
          fontFamily: "sans-serif",
          padding: "4.5rem 1.5rem",
        }}
      >
        <h1 style={{ fontWeight: 400, fontSize: "2rem", letterSpacing: 0, lineHeight: 1.4 }}>
          เว็บเปิดไม่ขึ้น
        </h1>
        <p style={{ fontSize: "1.0625rem", lineHeight: 1.85, maxWidth: "36rem" }}>
          เกิดข้อผิดพลาดที่ส่วนหลักของหน้า ลองโหลดใหม่ได้
        </p>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            marginTop: "1.25rem",
            minHeight: "3rem",
            padding: "0.75rem 1.5rem",
            background: "#335E77",
            color: "#FCFBF8",
            border: "1px solid #335E77",
            borderRadius: "999px",
            fontSize: "1rem",
          }}
        >
          ลองอีกครั้ง
        </button>
      </body>
    </html>
  );
}
