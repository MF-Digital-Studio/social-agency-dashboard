"use client";

import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";

function Popover({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

function PopoverTrigger({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverContent({
  className,
  align = "center",
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={`z-[135] w-72 rounded-[1.35rem] border border-zinc-200/80 bg-white/92 p-3 shadow-[0_18px_56px_rgba(0,0,0,0.18)] backdrop-blur-md outline-none transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-900/92 dark:shadow-[0_20px_68px_rgba(0,0,0,0.5)] ${className ?? ""}`}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}

export { Popover, PopoverContent, PopoverTrigger };
