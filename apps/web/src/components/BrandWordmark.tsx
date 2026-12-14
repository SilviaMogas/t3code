import type { SVGProps } from "react";

export function BrandWordmark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg">
      <text
        x="32"
        y="33"
        textAnchor="middle"
        fontFamily='Georgia, "Times New Roman", serif'
        fontSize="40"
        letterSpacing="-1"
        fill="currentColor"
      >
        SM
      </text>
    </svg>
  );
}
