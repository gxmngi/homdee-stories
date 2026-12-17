import { faFacebookF } from "@fortawesome/free-brands-svg-icons/faFacebookF";
import { faLine } from "@fortawesome/free-brands-svg-icons/faLine";
import { faTiktok } from "@fortawesome/free-brands-svg-icons/faTiktok";

const marks = { Facebook: faFacebookF, TikTok: faTiktok, LINE: faLine };

export function BrandIcon({ name }: { name: keyof typeof marks }) {
  const [width, height, , , path] = marks[name].icon;
  return (
    <svg
      aria-hidden="true"
      className="brand-icon"
      width="22"
      height="22"
      viewBox={`0 0 ${width} ${height}`}
      fill="currentColor"
    >
      <path d={Array.isArray(path) ? path.join(" ") : path} />
    </svg>
  );
}
