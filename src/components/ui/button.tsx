import { Slot } from "@radix-ui/react-slot";
import { type VariantProps, cva } from "class-variance-authority";
import * as React from "react";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "group box-border inline-flex min-h-12 max-h-12 h-12 shrink-0 items-stretch justify-center gap-2 whitespace-nowrap rounded-md font-sans text-sm font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/85",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "px-4",
        sm: "rounded-md px-3 text-xs",
        lg: "rounded-md px-8",
        icon: "w-12 px-0",
      },
      pulse: {
        true: "animate-pulse-custom",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      pulse: false, // ✅ fixed here
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, pulse, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, pulse, className }), "cursor-pointer")}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <span className="relative isolate grid h-full min-h-0 w-full min-w-0 flex-1 grid-rows-1 overflow-hidden [grid-template-columns:minmax(0,1fr)]">
            <span className="col-start-1 row-start-1 row-end-2 flex h-full min-h-0 w-full items-center justify-center font-bold transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
              {children}
            </span>
            <span
              aria-hidden
              className="col-start-1 row-start-1 row-end-2 flex h-full min-h-0 w-full items-center justify-center font-bold transition-transform duration-300 ease-in-out translate-y-full group-hover:translate-y-0"
            >
              {children}
            </span>
          </span>
        )}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
