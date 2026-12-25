import Image from "next/image";
import { cn } from "@/lib/utils/tailwind-merge";

/** Logo xanh ở nền sáng, cam ở nền tối. Ẩn/hiện bằng CSS theo data-theme. */
export function BlogLogo({ className }: { className?: string }) {
  return (
    <>
      <Image
        src="/logo.png"
        alt=""
        width={168}
        height={146}
        className={cn("logo-on-light", className)}
      />
      <Image
        src="/logo-dark.png"
        alt=""
        width={168}
        height={146}
        className={cn("logo-on-dark", className)}
      />
    </>
  );
}
