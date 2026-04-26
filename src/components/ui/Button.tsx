import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  target?: "_blank" | "_self";
  rel?: string;
  className?: string;
};

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-accent text-black shadow-[0_10px_24px_rgba(0,0,0,0.28)] hover:-translate-y-0.5 hover:bg-white",
  secondary:
    "border border-border bg-surface text-foreground hover:-translate-y-0.5 hover:border-accent hover:bg-accent-soft",
  ghost: "text-foreground hover:text-accent",
};

export default function Button({
  href,
  children,
  variant = "primary",
  target = "_self",
  rel,
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      className={`focus-ring inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
