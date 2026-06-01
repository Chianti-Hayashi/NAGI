import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[11px] font-medium tracking-[0.16em] transition-all outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-[#4A5D4E] text-[#F9F8F6] hover:bg-[#394b3e]",
        outline:
          "border border-[#1C1F1D]/15 bg-white/45 text-[#1C1F1D] hover:border-[#4A5D4E]/50 hover:bg-white/75",
        ghost:
          "text-[#1C1F1D]/70 hover:bg-[#4A5D4E]/10 hover:text-[#1C1F1D]",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { Button, buttonVariants };
