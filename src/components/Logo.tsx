import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-block">
      <div className="relative h-[60px] w-[180px] overflow-hidden rounded-md">
        <Image
          src="/logo.jpg"
          alt="Velvury Logo"
          fill
          priority
          className="object-contain"
        />
      </div>
    </Link>
  );
}
