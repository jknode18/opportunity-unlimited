import * as React from "react";
import clsx from "clsx";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={clsx("inline-block rounded-full px-3 py-1 text-xs font-medium", className)} {...props} />;
}
