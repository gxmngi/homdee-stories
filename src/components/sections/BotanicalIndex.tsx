import Link from "@/components/ui/NavigationLink";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
const families = [
  { name: "citrus", label: "ซิตรัส" },
  { name: "floral", label: "ดอกไม้" },
  { name: "woody", label: "เนื้อไม้" },
  { name: "herbal", label: "สมุนไพร" },
];
export function BotanicalIndex() {
  return (
    <section id="scent-index" aria-labelledby="scent-heading">
      <h2 id="scent-heading">สารบัญกลิ่น</h2>
      <div className="scent-tiles">
        {families.map(({ name, label }) => (
          <Link key={name} href={"/articles/understanding-natural-scent-notes#" + name}>
            <div>
              <Image
                src={"/story/" + name + ".webp"}
                width={623}
                height={623}
                sizes="(max-width:700px) 46vw,23vw"
                alt=""
              />
            </div>
            <span>
              {label}
              <ArrowUpRight aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
