import { cn } from "@/lib/utils";

interface SpacingProps {
  /**
   * The size of the spacing.
   * sm: 48px -> 64px
   * md: 72px -> 120px (Default)
   * lg: 96px -> 128px
   * xl: 128px -> 192px
   * 2xl: 192px -> 256px
   */
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  className?: string;
}

export function Spacing({ size = "md", className }: SpacingProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "w-full",
        {
          "h-8 lg:h-12": size === "xs",
          "h-12 lg:h-16": size === "sm",
          "h-16 lg:h-24": size === "md",
          "h-20 lg:h-28": size === "lg",
          "h-24 lg:h-32": size === "xl",
          "h-28 lg:h-40": size === "2xl",
        },
        className
      )}
    />
  );
}
