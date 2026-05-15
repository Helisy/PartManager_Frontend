type Size = "sm" | "md" | "lg";

interface LoadingSpinnerProps {
  text?: string;
  size?: Size;
  colorClass?: string; // ex: "text-primary", "text-blue-500"
  speed?: number; // segundos
  className?: string;
}

const sizeClasses: Record<Size, string> = {
  sm: "w-10 h-10 border-[3px]",
  md: "w-20 h-20 border-[6px]",
  lg: "w-28 h-28 border-[8px]",
};

export function LoadingSpinner ({
  size = "md",
  colorClass = "text-primary",
  speed = 1.2,
  className = "",
}: LoadingSpinnerProps) {
  return (
    <div className={`flex flex-col items-center gap-4 ${colorClass} ${className}`}>
      <div
        className={`
          relative
          inline-block
          rounded-full
          border-current
          border-t-current
          border-b-current
          border-l-transparent
          border-r-transparent
          animate-spin
          ${sizeClasses[size]}
        `}
        style={{ animationDuration: `${speed}s` }}
      />
    </div>
  );
};

