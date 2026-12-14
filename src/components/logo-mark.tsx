import Image from "next/image";

export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/fdot-logo-01-primary.svg"
      alt=""
      width={28}
      height={28}
      className={className}
    />
  );
}
