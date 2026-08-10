import { ImageIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type ApiProduct } from "@/lib/api";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product }: { product: ApiProduct }) {
  const cover = product.media.find((m) => m.type === "image");

  return (
    <Card className="reticle group flex h-full flex-col overflow-hidden p-0 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_12px_24px_-16px_rgba(0,0,0,0.18)]">
      <div className="flex aspect-[16/10] items-center justify-center bg-mist">
        {cover ? (
          <img src={cover.url} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <ImageIcon className="size-6 text-muted" strokeWidth={1.5} />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <Badge>{product.category}</Badge>

        <h3 className="mt-4 text-[16px] font-semibold tracking-[-0.01em] text-ink">
          {product.name}
        </h3>
        <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-muted line-clamp-3">
          {product.description}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
          <span className="font-mono text-[17px] font-medium text-ink">
            {formatPrice(product.price)}
          </span>
          <span className="text-[12.5px] text-muted">{product.media.length} média{product.media.length > 1 ? "s" : ""}</span>
        </div>
      </div>
    </Card>
  );
}
