"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/ui/NavigationLink";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
const families = [
  { name: "citrus", label: "ซิตรัส" },
  { name: "floral", label: "ดอกไม้" },
  { name: "woody", label: "เนื้อไม้" },
  { name: "herbal", label: "สมุนไพร" },
];

function ScentTiles({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="scent-tiles" aria-hidden={duplicate || undefined}>
      {families.map(({ name, label }) => (
        <Link
          key={name}
          tabIndex={duplicate ? -1 : undefined}
          href={"/articles/understanding-natural-scent-notes#" + name}
        >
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
  );
}

export function BotanicalIndex() {
  const rail = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting));
    observer.observe(rail.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="scent-index" aria-labelledby="scent-heading">
      <h2 id="scent-heading">สารบัญกลิ่น</h2>
      <div className="scent-window" ref={rail}>
        <div
          className="scent-track"
          data-running={visible}
          data-preview={
            process.env.NODE_ENV === "development" &&
            process.env.NEXT_PUBLIC_PREVIEW_SCENT_FLOW === "1"
          }
        >
          <ScentTiles />
          <ScentTiles duplicate />
        </div>
      </div>
    </section>
  );
}
