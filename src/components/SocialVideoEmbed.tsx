import { ArrowUpRight } from "lucide-react";
import { BRAND, SOCIAL_LINKS } from "@/lib/brand";
import { FacebookIcon, TikTokIcon } from "@/components/SocialIcons";

interface SocialVideoEmbedProps {
  tiktokUrl?: string | null;
  facebookUrl?: string | null;
  productName?: string | null;
}

function extractTikTokVideoId(url: string): string | null {
  try {
    const match = url.match(/\/video\/(\d+)/);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

export function SocialVideoEmbed({
  tiktokUrl,
  facebookUrl,
  productName,
}: SocialVideoEmbedProps) {
  const cleanTikTok = tiktokUrl?.trim() || "";
  const cleanFacebook = facebookUrl?.trim() || "";

  if (!cleanTikTok && !cleanFacebook) {
    return null;
  }

  const tiktokVideoId = cleanTikTok ? extractTikTokVideoId(cleanTikTok) : null;

  return (
    <section className="my-8 space-y-4">
      <div className="flex items-center justify-between border-b border-dashed border-neutral-300 pb-2">
        <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
          Video &amp; Thảo luận thực tế · {BRAND.name}
        </p>
      </div>

      <div
        className={`grid grid-cols-1 ${
          cleanTikTok && cleanFacebook ? "md:grid-cols-2" : ""
        } gap-4`}
      >
        {cleanTikTok && (
          <div className="bento-card p-5 bg-white flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold px-2.5 py-1 border border-dashed border-neutral-900 bg-neutral-100">
                <TikTokIcon className="w-3.5 h-3.5" />
                Video TikTok {SOCIAL_LINKS.tiktok.handle}
              </span>
              <a
                href={cleanTikTok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-800 hover:text-neutral-950 hover:underline decoration-dashed underline-offset-4"
              >
                Mở trên TikTok
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {tiktokVideoId ? (
              <div className="mx-auto w-full max-w-[325px] border border-dashed border-neutral-300 overflow-hidden bg-neutral-950">
                <iframe
                  src={`https://www.tiktok.com/embed/v2/${tiktokVideoId}`}
                  title={`Video TikTok review ${productName || BRAND.name}`}
                  className="w-full h-[560px]"
                  allow="encrypted-media;"
                  loading="lazy"
                />
              </div>
            ) : (
              <div className="p-4 border border-dashed border-neutral-300 bg-neutral-50 text-sm text-neutral-600">
                <p>
                  Xem video review thực tế {productName ? `cho ${productName}` : ""} trên
                  kênh TikTok chính thức của gia đình.
                </p>
                <a
                  href={cleanTikTok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-neutral-950 text-white hover:bg-neutral-800 transition-colors"
                >
                  <TikTokIcon className="w-3.5 h-3.5" />
                  Xem video ngay
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        )}

        {cleanFacebook && (
          <div className="bento-card p-5 bg-white flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold px-2.5 py-1 border border-dashed border-neutral-900 bg-neutral-100">
                <FacebookIcon className="w-3.5 h-3.5" />
                Facebook · {BRAND.name}
              </span>
              <h3 className="font-serif text-xl font-bold text-neutral-950">
                Xem ảnh thật &amp; bình luận từ các ba mẹ khác
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Bài chia sẻ gốc trên Fanpage {BRAND.name} ({SOCIAL_LINKS.facebook.handle}) với
                nhiều hình ảnh thực tế và kinh nghiệm trao đổi trực tiếp cùng{" "}
                {BRAND.author}.
              </p>
            </div>

            <a
              href={cleanFacebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider border border-dashed border-neutral-950 text-neutral-950 hover:bg-neutral-950 hover:text-white transition-colors"
            >
              <FacebookIcon className="w-3.5 h-3.5" />
              Xem bài viết trên Facebook
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
