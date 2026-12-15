import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonClassName } from "@/components/ui/button-styles";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col items-start px-6 py-24">
      <Badge variant="accent" mono>
        404 // NOT FOUND
      </Badge>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink">
        页面不存在 / Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
        您访问的路径不存在或已迁移，可以返回主页继续浏览 Astral Party Toys 生态。
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/"
          className={buttonClassName({ variant: "accent", size: "md" })}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>返回中文主页</span>
        </Link>
        <Link
          href="/en/"
          className={buttonClassName({ variant: "outline", size: "md" })}
        >
          <span>English Home</span>
        </Link>
      </div>
    </main>
  );
}
