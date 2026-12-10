import { renderOgImage, ogSize } from "@/lib/og-card";

export const alt = "หอมดี มีเรื่องเล่า — พื้นที่ความรู้เรื่องกลิ่นธรรมชาติ";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage("หอมดี มีเรื่องเล่า", "คลังความรู้เรื่องกลิ่นจากพืช");
}
