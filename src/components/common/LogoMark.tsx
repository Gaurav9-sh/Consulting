import Image from "next/image";

interface LogoMarkProps {
  companyName: string;
  logo?: string;
  darkText?: boolean;
}

export function LogoMark({
  companyName,
  logo,
  darkText = true,
}: LogoMarkProps) {
  if (logo) {
    return (
      <div className="flex items-center gap-2.5">
        <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-[#EAEAEA] bg-white">
          <Image
            src={logo}
            alt={companyName}
            fill
            className="object-contain p-1"
            sizes="36px"
          />
        </div>
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            darkText ? "text-[#171717] dark:text-[#F5F5F4]" : "text-white"
          }`}
        >
          {companyName}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFC928] text-[#171717] shadow-xs">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3v3" />
          <path d="M5.6 5.6l2.1 2.1" />
          <path d="M18.4 5.6l-2.1 2.1" />
          <path d="M4 13h16" />
          <path d="M6 13a6 6 0 0 1 12 0" />
          <path d="M5 17h14" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            darkText ? "text-[#171717] dark:text-[#F5F5F4]" : "text-white"
          }`}
        >
          {companyName}
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
            darkText ? "text-[#666666]" : "text-white/70"
          }`}
        >
          F&amp;B Consulting
        </span>
      </div>
    </div>
  );
}
