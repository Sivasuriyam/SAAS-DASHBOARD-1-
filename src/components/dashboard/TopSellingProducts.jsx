import { useState } from "react";
import { MoreHorizontal, Package } from "lucide-react";
import { CardHeader } from "../ui/Card";
import StarRating from "../ui/StarRating";

function ProductImage({ src }) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div className="w-14 h-14 rounded-xl bg-primary-50 text-primary-300 flex items-center justify-center shrink-0">
        <Package size={22} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt=""
      onError={() => setErrored(true)}
      className="w-14 h-14 rounded-xl object-cover bg-primary-50 shrink-0"
    />
  );
}

export default function TopSellingProducts({ products }) {
  return (
    <div>
      <CardHeader
        title="Top Selling Products"
        action={
          <button className="text-ink-400 hover:text-ink-700" aria-label="More options">
            <MoreHorizontal size={18} />
          </button>
        }
      />
      <div className="space-y-4">
        {products.map((p, i) => (
          <div
            key={p.id}
            className={`flex items-center gap-3 ${i !== products.length - 1 ? "pb-4 border-b border-surface-border" : ""}`}
          >
            <ProductImage src={p.image} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink-900 truncate">{p.name}</p>
              <StarRating value={p.rating} />
            </div>
            <span className="text-sm font-bold text-ink-900 shrink-0">${p.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
