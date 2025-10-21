import * as React from "react";

interface AccordionRootProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "single";
  collapsible?: boolean;
}
export function Accordion({ children, ...props }: AccordionRootProps) {
  return <div {...props}>{children}</div>;
}

interface ItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}
export function AccordionItem({ children, ...props }: ItemProps) {
  return <div {...props}>{children}</div>;
}

export function AccordionTrigger({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className="w-full text-left py-3 font-medium"
      aria-expanded={open}
    >
      {children}
    </button>
  );
}

export function AccordionContent({ children }: { children: React.ReactNode }) {
  return <div className="text-sm text-gray-600 pb-4">{children}</div>;
}
