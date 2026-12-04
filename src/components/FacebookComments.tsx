"use client";

import { useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";

interface FacebookCommentsProps {
  url: string;
}

declare global {
  interface Window {
    FB?: {
      XFBML: {
        parse: () => void;
      };
    };
  }
}

export function FacebookComments({ url }: FacebookCommentsProps) {
  const appId = process.env.NEXT_PUBLIC_FACEBOOK_APP_ID;
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!appId) return;

    if (window.FB) {
      window.FB.XFBML.parse();
      setLoaded(true);
      return;
    }

    const scriptId = "facebook-jssdk";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = `https://connect.facebook.net/vi_VN/sdk.js#xfbml=1&version=v20.0&appId=${appId}`;
      script.async = true;
      script.defer = true;
      script.crossOrigin = "anonymous";
      script.onload = () => {
        setLoaded(true);
        window.FB?.XFBML.parse();
      };
      document.body.appendChild(script);
    }
  }, [appId, url]);

  return (
    <section className="bento-card p-5 sm:p-6 my-8">
      <div className="flex items-center gap-2 pb-4 border-b border-dashed border-neutral-300">
        <MessageSquare className="w-4 h-4 text-neutral-950" />
        <h2 className="font-serif text-xl font-bold text-neutral-950">
          Hỏi đáp &amp; Bình luận của các mẹ
        </h2>
      </div>

      {appId ? (
        <div className="mt-4">
          {!loaded && (
            <p className="text-xs text-neutral-500 py-4">
              Đang tải khung bình luận Facebook...
            </p>
          )}
          <div
            className="fb-comments"
            data-href={url}
            data-width="100%"
            data-numposts="5"
          />
        </div>
      ) : (
        <div className="mt-4 p-4 border border-dashed border-neutral-300 bg-neutral-50 text-sm text-neutral-600">
          <p className="font-medium text-neutral-900">
            Khu vực bình luận Facebook (Facebook Comments Plugin)
          </p>
          <p className="mt-1 text-xs text-neutral-500 leading-relaxed">
            Để kích hoạt bình luận Facebook trực tiếp cho độc giả, hãy thêm{" "}
            <code className="px-1 py-0.5 bg-white border border-neutral-300 text-neutral-900">
              NEXT_PUBLIC_FACEBOOK_APP_ID
            </code>{" "}
            vào file <code className="px-1 py-0.5 bg-white border border-neutral-300">.env.local</code>.
          </p>
        </div>
      )}
    </section>
  );
}
