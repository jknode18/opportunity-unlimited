import * as React from "react";
import clsx from "clsx";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline";
  size?: "sm" | "lg";
  className?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size, ...props }, ref) => {
    const base = "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
    const variants = {
      default: "bg-gray-900 text-white hover:bg-gray-800",
      outline: "border border-gray-300 text-gray-800 hover:bg-gray-50",
    };
    const sizes = {
      sm: "h-9 px-3",
      lg: "h-12 px-6 text-base",
    };
    return (
      <button ref={ref} className={clsx(base, variants[variant], size && sizes[size], className)} {...props} />
    );
  }
);
Button.displayName = "Button";
