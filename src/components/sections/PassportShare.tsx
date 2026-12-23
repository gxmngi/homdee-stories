"use client";

import { useEffect, useState } from "react";
import { Download, Share2 } from "lucide-react";
import { SCENT_PROFILES, type ScentToneId } from "@/lib/quiz-data";

const descriptions = {
  fresh: ["ผิวส้มบนปลายนิ้ว", "แสงเช้าที่โต๊ะริมหน้าต่าง"],
  woody: ["ลายไม้ใต้ฝ่ามือ", "แสงบ่ายบนหนังสือเล่มเดิม"],
  floral: ["มะลิในถ้วยน้ำ", "กลิ่นบาง ๆ ที่ลอยผ่านห้อง"],
  herbal: ["ใบสะระแหน่หลังฝน", "ลมเย็นที่พัดเข้าครัว"],
};

async function renderCard(tone: ScentToneId) {
  const photo = new Image();
  photo.src = "/story/" + (tone === "fresh" ? "citrus" : tone) + ".webp";
  const mark = new Image();
  mark.src = "/story/homdee.png";
  const serif =
    getComputedStyle(document.documentElement).getPropertyValue("--font-noto-serif-thai").trim() ||
    "serif";
  await Promise.all([
    photo.decode(),
    mark.decode(),
    document.fonts.load("500 68px " + serif, "กลิ่น"),
    document.fonts.load("500 48px Anuphan", "กลิ่น"),
    document.fonts.load("600 40px Manrope", "HOMDEE"),
  ]);
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw Error("Canvas unavailable");
  ctx.fillStyle = "#f9f6f1";
  ctx.fillRect(0, 0, 1080, 1920);
  ctx.fillStyle = "#192d39";
  ctx.drawImage(mark, 76, 198, 84, 84);
  ctx.font = "600 38px Manrope";
  ctx.fillText("HOMDEE", 183, 254);
  ctx.font = "500 29px Manrope";
  ctx.textAlign = "right";
  ctx.fillText("Scent Passport", 1000, 252);
  ctx.textAlign = "center";
  const size = Math.min(photo.naturalWidth, photo.naturalHeight);
  ctx.drawImage(
    photo,
    (photo.naturalWidth - size) / 2,
    (photo.naturalHeight - size) / 2,
    size,
    size,
    80,
    320,
    920,
    920
  );
  ctx.fillStyle = "#335e77";
  ctx.font = "italic 70px Georgia, serif";
  ctx.fillText(SCENT_PROFILES[tone].nameEn, 540, 1344);
  ctx.fillStyle = "#192d39";
  ctx.font = "500 68px " + serif;
  ctx.fillText(SCENT_PROFILES[tone].nameTh, 540, 1450, 940);
  ctx.font = "400 44px Anuphan";
  descriptions[tone].forEach((line, i) => ctx.fillText(line, 540, 1550 + i * 64));
  ctx.font = "500 32px Manrope";
  ctx.fillStyle = "#335e77";
  ctx.fillText("@homdeestories", 540, 1720);
  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("PNG unavailable"))), "image/png")
  );
  return new File([blob], "homdee-" + tone + ".png", { type: "image/png" });
}

export function PassportShare({ tone }: { tone: ScentToneId }) {
  const [card, setCard] = useState<{ file: File; url: string; canShare: boolean } | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    let url = "";
    renderCard(tone)
      .then((file) => {
        if (!active) return;
        url = URL.createObjectURL(file);
        setCard({ file, url, canShare: !!navigator.canShare?.({ files: [file] }) });
      })
      .catch(() => {
        if (active) setError("สร้างภาพไม่ได้ ลองคัดลอกผลลัพธ์แทน");
      });
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [tone]);
  async function share() {
    if (!card) return;
    try {
      await navigator.share({ files: [card.file] });
    } catch (err) {
      if (!(err instanceof Error && err.name === "AbortError"))
        setError("แชร์ไม่ได้ ลองบันทึกภาพแล้วแชร์จากเครื่อง");
    }
  }
  return (
    <>
      {card && (
        <a className="btn" download={card.file.name} href={card.url}>
          <Download aria-hidden="true" size={18} />
          บันทึกภาพสตอรี่
        </a>
      )}
      {card?.canShare && (
        <button className="btn" type="button" onClick={share}>
          <Share2 aria-hidden="true" size={18} />
          แชร์ภาพ
        </button>
      )}
      {error && <span role="status">{error}</span>}
    </>
  );
}
