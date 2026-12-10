"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="th">
      <body
        style={{
          margin: 0,
          background: "#FCFBF8",
          color: "#191816",
          fontFamily: "sans-serif",
          padding: "4rem 1.5rem",
        }}
      >
        <h1 style={{ fontWeight: 400, fontSize: "2rem" }}>เว็บเปิดไม่ขึ้น</h1>
        <p>เกิดข้อผิดพลาดที่ส่วนหลักของหน้า ลองโหลดใหม่ได้</p>
        <button type="button" onClick={() => reset()}>
          ลองอีกครั้ง
        </button>
      </body>
    </html>
  );
}
