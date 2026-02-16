import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  iconClassName?: string;
  showText?: boolean;
}

export function Logo({ className, iconClassName, showText = true }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className={cn(
        "relative w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-br from-[#A88A4A] to-[#C7A55A] shadow-lg shadow-black/40",
        iconClassName
      )}>
        {/* The House-within-O shape */}
        <div className="absolute inset-[15%] border-2 border-[#2B2B2A]/80 rounded-full flex items-center justify-center">
           <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-[55%] h-[55%] text-[#2B2B2A]"
          >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        </div>
      </div>
      {showText && (
        <span className="text-2xl font-semibold tracking-tight font-serif text-[#C7A55A]">
          Ombase
        </span>
      )}
    </div>
  );
}
