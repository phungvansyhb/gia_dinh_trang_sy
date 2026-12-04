import { Check, Minus, Star } from "lucide-react";

interface RatingProsConsProps {
  productName: string | null;
  rating: number;
  pros: string[];
  cons: string[];
}

export function RatingProsCons({
  productName,
  rating,
  pros,
  cons,
}: RatingProsConsProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  return (
    <section className="bento-card p-5 sm:p-6 my-8">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-dashed border-neutral-300">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-500 font-semibold">
            Tổng kết đánh giá
          </p>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-neutral-950 mt-1">
            {productName || "Sản phẩm đánh giá"}
          </h2>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-center border border-dashed border-neutral-900 px-4 py-2.5 bg-neutral-50">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = star <= fullStars;
              const half = !filled && hasHalf && star === fullStars + 1;
              return (
                <Star
                  key={star}
                  className={`w-4 h-4 ${
                    filled
                      ? "fill-neutral-950 text-neutral-950"
                      : half
                        ? "fill-neutral-400 text-neutral-950"
                        : "text-neutral-300"
                  }`}
                />
              );
            })}
          </div>
          <span className="font-serif text-lg font-bold text-neutral-950">
            {Number(rating).toFixed(1)}/5
          </span>
        </div>
      </div>

      {/* Pros & Cons 2-column Bento */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-5">
        {/* Pros */}
        <div className="border border-dashed border-neutral-300 p-4 bg-white">
          <h3 className="text-xs uppercase tracking-widest font-bold text-neutral-950 mb-3 flex items-center gap-2">
            <span className="w-5 h-5 bg-neutral-950 text-white inline-flex items-center justify-center">
              <Check className="w-3.5 h-3.5" />
            </span>
            Ưu điểm nổi bật
          </h3>
          {pros.length > 0 ? (
            <ul className="space-y-2.5 text-sm text-neutral-800">
              {pros.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                  <Check className="w-4 h-4 text-neutral-950 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-neutral-400 italic">Chưa cập nhật</p>
          )}
        </div>

        {/* Cons */}
        <div className="border border-dashed border-neutral-300 p-4 bg-neutral-50/70">
          <h3 className="text-xs uppercase tracking-widest font-bold text-neutral-700 mb-3 flex items-center gap-2">
            <span className="w-5 h-5 border border-dashed border-neutral-900 text-neutral-900 inline-flex items-center justify-center">
              <Minus className="w-3.5 h-3.5" />
            </span>
            Điểm cần lưu ý
          </h3>
          {cons.length > 0 ? (
            <ul className="space-y-2.5 text-sm text-neutral-700">
              {cons.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                  <Minus className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-neutral-400 italic">Chưa cập nhật</p>
          )}
        </div>
      </div>
    </section>
  );
}
