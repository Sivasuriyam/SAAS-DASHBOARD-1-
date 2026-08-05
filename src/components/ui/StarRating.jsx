import { Star } from "lucide-react";

export default function StarRating({ value = 0, max = 5, size = 14 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < value ? "text-accentYellow fill-accentYellow" : "text-ink-300 fill-ink-300"}
        />
      ))}
    </div>
  );
}
