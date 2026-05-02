import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";

const buttonVariants = cva(
  `size-13
  cursor-pointer
  bg-[conic-gradient(from_45deg,#363636_0deg_90deg,#1B1B1B_90deg_180deg,#363636_180deg_270deg,#515151_270deg)]
  rounded-xs
  relative
  active:shadow-[inset_2px_2px_5px_#141414,inset_-2px_-2px_5px_#141414]
  transition-[transform,box-shadow]
  duration-[180ms]
  ease-[cubic-bezier(0.34,1.56,0.64,1)]
  active:scale-95

  before:content-[var(--key-label,'')]
  before:outline-1 before:outline-[#1B1B1B]
  before:border-[solid_1px_1px_white]
  before:text-white before:text-center
  before:flex before:items-center before:justify-center
  before:bg-gradient-to-r
  before:from-[#2A2A2A] before:via-[#3a3a3a] before:to-[#2A2A2A]
  active:before:ease-linear
  before:absolute
  before:top-1/2 before:left-1/2
  before:-translate-x-1/2 before:-translate-y-1/2
  before:rounded-xs before:size-9
  before:transition-[transform,filter]
  before:duration-[180ms]
  before:ease-[cubic-bezier(0.34,1.56,0.64,1)]
  active:before:duration-[45ms]
  before:z-10

  after:content-['']
  after:absolute
  after:top-1/2 after:left-1/2
  after:-translate-x-1/2 after:-translate-y-1/2
  after:rounded-sm after:size-full
  after:bg-[linear-gradient(to_top_right,transparent_calc(50%-1px),#1B1B1B_50%,transparent_calc(50%+1px)),linear-gradient(to_bottom_right,transparent_calc(50%-1px),#1B1B1B_50%,transparent_calc(50%+1px))]
  `,
);

export function Button3D({
  className,
  label,
  asChild = false,
}: React.ComponentProps<"button"> & { label: string; asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      style={{ "--key-label": `'${label}'` } as React.CSSProperties}
      className={cn(buttonVariants({ className }))}
    />
  );
}
