import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const liquidGlassVariants = cva(
  "relative inline-flex items-center justify-center font-display font-semibold tracking-wide transition-all duration-300 overflow-hidden group cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-primary/10 backdrop-blur-xl border border-primary/30 text-primary hover:bg-primary/20 hover:border-primary/50 hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)]",
        accent:
          "bg-accent/10 backdrop-blur-xl border border-accent/30 text-accent hover:bg-accent/20 hover:border-accent/50 hover:shadow-[0_0_30px_hsl(var(--accent)/0.3)]",
        solid:
          "bg-primary text-primary-foreground hover:shadow-[0_0_40px_hsl(var(--primary)/0.4)] hover:scale-105",
        ghost:
          "bg-transparent border border-foreground/20 text-foreground hover:bg-foreground/5 hover:border-foreground/40",
      },
      size: {
        sm: "px-5 py-2.5 text-sm rounded-lg",
        md: "px-7 py-3.5 text-base rounded-xl",
        lg: "px-10 py-5 text-lg rounded-2xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

interface LiquidGlassButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof liquidGlassVariants> {}

const LiquidGlassButton = forwardRef<HTMLButtonElement, LiquidGlassButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(liquidGlassVariants({ variant, size }), className)}
        {...props}
      >
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
        <span className="relative z-10">{children}</span>
      </button>
    );
  }
);
LiquidGlassButton.displayName = "LiquidGlassButton";

export { LiquidGlassButton, liquidGlassVariants };
