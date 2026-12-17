"use client";

import { useEffect, useRef, type ComponentProps } from "react";

export function ArticleHeading(props: ComponentProps<"h3">) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    // The article body can arrive after the router has handled the fragment.
    if (!props.id || location.hash !== "#" + props.id) return;
    const frame = requestAnimationFrame(() => {
      const node = heading.current;
      if (!node || location.hash !== "#" + node.id) return;
      node.focus({ preventScroll: true });
      node.scrollIntoView({ behavior: "instant", block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [props.id]);
  return (
    <h3
      className="mx-auto mt-9 mb-3 max-w-[64ch] font-serif text-[1.3125rem] font-normal leading-[1.5]"
      {...props}
      tabIndex={props.id ? -1 : undefined}
      ref={heading}
    />
  );
}
