import { EDITORIAL_PHOTOS, type EditorialPhoto } from "@/lib/media";

export type ScentToneId = "fresh" | "floral" | "woody" | "herbal";

export interface QuizOption {
  id: string;
  label: string;
  helper: string;
  tone: ScentToneId;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: readonly QuizOption[];
}

export interface ScentProfile {
  id: ScentToneId;
  nameEn: string;
  nameTh: string;
  subtitle: string;
  photo: EditorialPhoto;
  personality: string;
  homeAtmosphere: string;
  exampleNotes: readonly string[];
  safetyTip: string;
  recommendedArticleSlug: string;
  recommendedArticleTitle: string;
  contentId: string;
}

export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: "q1",
    prompt: "ช่วงเวลาที่คุณรู้สึกสบายใจที่สุดในบ้าน มักมีบรรยากาศแบบไหน?",
    options: [
      {
        id: "q1-fresh",
        label: "เช้าวันหยุดที่เปิดหน้าต่างรับแสงแดดและลมเย็น",
        helper: "โปร่ง โล่ง สว่าง สดใส",
        tone: "fresh",
      },
      {
        id: "q1-floral",
        label: "ช่วงบ่ายแก่ๆ นั่งจิบชาในห้องที่นุ่มนวลและอ่อนโยน",
        helper: "ละมุน เบาสบาย เป็นมิตร",
        tone: "floral",
      },
      {
        id: "q1-woody",
        label: "มุมอ่านหนังสือเงียบๆ ที่มีเฟอร์นิเจอร์ไม้และแสงไฟอุ่น",
        helper: "สงบ นิ่ง อบอุ่น มั่นคง",
        tone: "woody",
      },
      {
        id: "q1-herbal",
        label: "หลังฝนตกหรือเดินเล่นในสวนสมุนไพรที่มีกลิ่นใบไม้สด",
        helper: "สะอาด เย็นสบาย เป็นธรรมชาติ",
        tone: "herbal",
      },
    ],
  },
  {
    id: "q2",
    prompt: "ถ้าต้องเลือกภาพธรรมชาติ 1 ภาพมาแขวนไว้ที่มุมพักผ่อน คุณจะเลือกภาพใด?",
    options: [
      {
        id: "q2-fresh",
        label: "สวนส้มและมะกรูดริมระเบียงใต้แสงแดดอ่อน",
        helper: "ให้ความรู้สึกตื่นตัวและมีชีวิตชีวา",
        tone: "fresh",
      },
      {
        id: "q2-floral",
        label: "ทุ่งดอกไม้สีอ่อนที่พริ้วไหวตามลมเบาๆ",
        helper: "ให้ความรู้สึกอ่อนหวานแต่ไม่ฉุน",
        tone: "floral",
      },
      {
        id: "q2-woody",
        label: "ป่าสนและลำต้นไม้ใหญ่ที่มีแสงแดดลอดผ่านใบ",
        helper: "ให้ความรู้สึกนิ่งและปลอดภัย",
        tone: "woody",
      },
      {
        id: "q2-herbal",
        label: "แปลงใบโรสแมรี สะระแหน่ และใบชาเขียวชอุ่ม",
        helper: "ให้ความรู้สึกโล่งและเป็นระเบียบ",
        tone: "herbal",
      },
    ],
  },
  {
    id: "q3",
    prompt: "คุณอยากใช้กลิ่นช่วยเติมบรรยากาศให้มุมไหนของบ้านมากที่สุด?",
    options: [
      {
        id: "q3-fresh",
        label: "ห้องนั่งเล่นหรือโถงทางเข้า ให้บ้านดูสว่างและสดชื่น",
        helper: "ต้อนรับทุกคนด้วยความปลอดโปร่ง",
        tone: "fresh",
      },
      {
        id: "q3-floral",
        label: "มุมพักผ่อนก่อนเข้านอน ที่อยากให้บรรยากาศนุ่มนวล",
        helper: "ค่อยๆ ผ่อนจังหวะของวันลงอย่างช้าๆ",
        tone: "floral",
      },
      {
        id: "q3-woody",
        label: "มุมอ่านหนังสือหรือห้องทำงานส่วนตัวที่ต้องการความนิ่ง",
        helper: "อยู่กับตัวเองได้อย่างเงียบสงบ",
        tone: "woody",
      },
      {
        id: "q3-herbal",
        label: "โต๊ะทำงานหรือมุมพัก 5 นาทีระหว่างวัน",
        helper: "เปลี่ยนบรรยากาศให้รู้สึกโปร่งขึ้น",
        tone: "herbal",
      },
    ],
  },
  {
    id: "q4",
    prompt: "ระดับความชัดของกลิ่นที่คุณรู้สึกว่าพอดีสำหรับจมูกของคุณคือแบบใด?",
    options: [
      {
        id: "q4-fresh",
        label: "หอมสว่าง รู้สึกได้ทันทีแล้วค่อยๆ จางลงอย่างไว",
        helper: "ชอบกลิ่นต้น (Top Notes) ที่ไม่อ้อยอิ่ง",
        tone: "fresh",
      },
      {
        id: "q4-floral",
        label: "หอมละมุนบางเบา ลอยอวลอ่อนๆ ในอากาศ",
        helper: "ชอบกลิ่นกลาง (Heart Notes) ที่กลมกลืน",
        tone: "floral",
      },
      {
        id: "q4-woody",
        label: "กลิ่นนุ่มลึก อบอุ่น และค่อยๆ อยู่เป็นฉากหลัง",
        helper: "ชอบกลิ่นฐาน (Base Notes) ที่สุขุม",
        tone: "woody",
      },
      {
        id: "q4-herbal",
        label: "กลิ่นสะอาด ไม่หวาน และรู้สึกเหมือนเปิดหน้าต่างรับลม",
        helper: "ชอบความชัดเจนแบบพืชใบเขียว",
        tone: "herbal",
      },
    ],
  },
  {
    id: "q5",
    prompt: "หากได้ไปเดินเล่นในร้านหนังสือหรือเรือนกระจก คุณมักหยุดดูสิ่งใดนานที่สุด?",
    options: [
      {
        id: "q5-fresh",
        label: "มุมผลไม้เมืองร้อน เปลือกซิตรัส และของตกแต่งสีสว่าง",
        helper: "สดใส เข้าถึงง่าย",
        tone: "fresh",
      },
      {
        id: "q5-floral",
        label: "มุมดอกไม้แห้ง การ์ดกระดาษทำมือ และผ้าลินินสีอ่อน",
        helper: "ละเมียดละไมและอ่อนโยน",
        tone: "floral",
      },
      {
        id: "q5-woody",
        label: "มุมงานไม้ เซรามิกโทนดิน และสมุดบันทึกปกผ้า",
        helper: "อบอุ่น มีเรื่องราว",
        tone: "woody",
      },
      {
        id: "q5-herbal",
        label: "มุมพืชสมุนไพร ใบชา และคู่มือพฤกษศาสตร์",
        helper: "เรียบง่ายและจริงใจ",
        tone: "herbal",
      },
    ],
  },
];

export const SCENT_PROFILES: Record<ScentToneId, ScentProfile> = {
  fresh: {
    id: "fresh",
    nameEn: "Fresh",
    nameTh: "โทนสดชื่น โปร่งโล่ง",
    subtitle: "สว่าง สดใส และเบาสบายเหมือนแสงแดดยามเช้า",
    photo: EDITORIAL_PHOTOS.scentCitrus,
    personality:
      "คุณชอบบรรยากาศที่สะอาด ปลอดโปร่ง และไม่อบอวลจนเกินไป กลิ่นกลุ่มเปลือกผลไม้ซิตรัสอย่างส้ม มะกรูด หรือเลมอน มักช่วยให้พื้นที่บ้านดูมีชีวิตชีวาและเปิดรับวันใหม่ได้ดี",
    homeAtmosphere:
      "เหมาะกับช่วงเช้า ห้องนั่งเล่น หรือโถงทางเข้าบ้าน แนะนำให้เปิดหน้าต่างให้อากาศถ่ายเทควบคู่กับการใช้กลิ่นอ่อนๆ เป็นช่วงสั้นๆ",
    exampleNotes: ["ส้มหวาน (Wild Orange)", "มะกรูด / เบอร์กาม็อต", "เลมอน", "เกรปฟรุต"],
    safetyTip:
      "กลิ่นกลุ่มเปลือกซิตรัสบางชนิดอาจทำให้ผิวไวต่อแสงแดด จึงควรใช้เพื่อจัดบรรยากาศในอากาศเท่านั้น และหลีกเลี่ยงการทาลงผิวโดยตรงก่อนออกแดด",
    recommendedArticleSlug: "understanding-natural-scent-notes",
    recommendedArticleTitle: "รู้จัก 4 โทนกลิ่นหลักและโน้ตกลิ่นธรรมชาติ: ต้น กลาง ฐาน ทำงานร่วมกันอย่างไร",
    contentId: "QUIZ-FRESH",
  },
  floral: {
    id: "floral",
    nameEn: "Floral",
    nameTh: "โทนดอกไม้ นุ่มนวลละมุน",
    subtitle: "อ่อนโยน อบอุ่นใจ และช่วยให้จังหวะของวันค่อยๆ ช้าลง",
    photo: EDITORIAL_PHOTOS.scentFloral,
    personality:
      "คุณให้ความสำคัญกับความนุ่มนวลและความรู้สึกเป็นมิตรในพื้นที่ส่วนตัว กลิ่นดอกไม้ธรรมชาติแบบบางเบาช่วยให้มุมพักผ่อนยามเย็นดูอ่อนโยนโดยไม่รู้สึกฉุน",
    homeAtmosphere:
      "เหมาะกับมุมพักผ่อนหลังเลิกงาน ห้องนอน หรือช่วงเวลาอ่านนิทานก่อนนอนในครอบครัว แนะนำให้ใช้ในปริมาณน้อยเพื่อคงความละมุน",
    exampleNotes: ["ลาเวนเดอร์", "คาโมมายล์โรมัน", "เจอเรเนียม", "กระดังงาอ่อนๆ"],
    safetyTip:
      "กลิ่นดอกไม้มักมีความเข้มข้นสูง ควรเริ่มจากปริมาณน้อยที่สุดเสมอ และสอบถามสมาชิกในบ้านโดยเฉพาะผู้สูงอายุหรือผู้ที่ไวต่อกลิ่นดอกไม้ก่อนใช้ในพื้นที่ส่วนรวม",
    recommendedArticleSlug: "shared-home-scent-etiquette",
    recommendedArticleTitle: "กลิ่นกับบ้านที่อยู่ร่วมกันหลายวัย — วิธีจัดบรรยากาศให้ทุกคนสบายจมูก",
    contentId: "QUIZ-FLORAL",
  },
  woody: {
    id: "woody",
    nameEn: "Woody",
    nameTh: "โทนไม้ อบอุ่นและมั่นคง",
    subtitle: "สงบนิ่ง มีมิติ เหมือนนั่งพักอยู่ใต้ร่มไม้ใหญ่",
    photo: EDITORIAL_PHOTOS.scentWoody,
    personality:
      "คุณชอบพื้นที่เงียบสงบ ไม่วุ่นวาย และให้ความรู้สึกปลอดภัย กลิ่นจากแก่นไม้ เปลือกไม้ หรือยางไม้ธรรมชาติช่วยสร้างบรรยากาศที่สุขุมและชวนให้หยุดพักใจได้ดี",
    homeAtmosphere:
      "เหมาะกับมุมอ่านหนังสือ ห้องทำงานส่วนตัว หรือช่วงบ่ายที่อยากจัดมุมพัก 5 นาที คู่กับแสงธรรมชาติและชาอุ่นสักแก้ว",
    exampleNotes: ["ไม้ซีดาร์ (Cedarwood)", "แซนดัลวูด", "ไซเปรส", "แฟรงคินเซนส์"],
    safetyTip:
      "กลิ่นโทนไม้มักอยู่ได้นานกว่าโทนอื่น ควรเปิดให้อากาศหมุนเวียนและเว้นช่วงพักอากาศเป็นระยะ โดยเฉพาะในบ้านที่มีเด็กเล็กหรือสัตว์เลี้ยง",
    recommendedArticleSlug: "afternoon-reading-corner-atmosphere",
    recommendedArticleTitle: "จัดมุมพัก 5 นาทีในบ้าน ด้วยกลิ่นไม้และแสงธรรมชาติ",
    contentId: "QUIZ-WOODY",
  },
  herbal: {
    id: "herbal",
    nameEn: "Herbal",
    nameTh: "โทนสมุนไพร โปร่งเย็นเป็นธรรมชาติ",
    subtitle: "เรียบง่าย สะอาด และสดชื่นแบบใบไม้หลังฝนตก",
    photo: EDITORIAL_PHOTOS.scentHerbal,
    personality:
      "คุณชอบความตรงไปตรงมา ไม่หวานเลี่ยน และรู้สึกสบายใจเมื่ออยู่ในพื้นที่ที่อากาศโล่ง กลิ่นจากใบสมุนไพรธรรมชาติช่วยเติมความรู้สึกสดสะอาดให้โต๊ะทำงานหรือมุมพักระหว่างวัน",
    homeAtmosphere:
      "เหมาะกับโต๊ะทำงาน มุมจดบันทึก หรือช่วงกลางวันที่ต้องการเปลี่ยนบรรยากาศห้องให้รู้สึกโปร่งขึ้นอย่างเป็นธรรมชาติ",
    exampleNotes: ["โรสแมรี", "สเปียร์มินต์", "ยูคาลิปตัสอ่อนๆ", "ใบโหระพา / สมุนไพรใบเขียว"],
    safetyTip:
      "สมุนไพรบางชนิดที่มีความเย็นสดชื่น (เช่น กลุ่มมินต์หรือยูคาลิปตัส) ควรระมัดระวังเป็นพิเศษในบ้านที่มีเด็กเล็กและสัตว์เลี้ยง ควรอ่านข้อควรระวังก่อนใช้งานเสมอ",
    recommendedArticleSlug: "safety-basics-children-and-pets",
    recommendedArticleTitle: "5 ข้อควรรู้ก่อนใช้น้ำมันหอมระเหยในบ้านที่มีเด็กเล็กและสัตว์เลี้ยง",
    contentId: "QUIZ-HERBAL",
  },
};

export function calculateScentTone(answers: Record<string, ScentToneId>): ScentToneId {
  const counts: Record<ScentToneId, number> = {
    fresh: 0,
    floral: 0,
    woody: 0,
    herbal: 0,
  };

  for (const tone of Object.values(answers)) {
    counts[tone] += 1;
  }

  let bestTone: ScentToneId = "woody";
  let highest = -1;

  for (const tone of ["fresh", "floral", "woody", "herbal"] as const) {
    if (counts[tone] > highest) {
      highest = counts[tone];
      bestTone = tone;
    }
  }

  return bestTone;
}
