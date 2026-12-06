"use client";

import { Suspense, lazy } from "react";

const Dithering = lazy(() =>
  import("@paper-design/shaders-react").then((mod) => ({
    default: mod.Dithering,
  })),
);

export function SubtleDitherBg({
  className = "fixed inset-0 z-0 pointer-events-none bg-white",
}: {
  className?: string;
}) {
  return (
    <div className={className} aria-hidden="true">
      <Suspense fallback={null}>
        <div className="absolute inset-0 opacity-[0.06] mix-blend-multiply">
          <Dithering
            colorBack="#00000000"
            colorFront="#0038A8"
            shape="warp"
            type="4x4"
            speed={0.14}
            className="size-full"
            minPixelRatio={1}
          />
        </div>
        <div className="absolute inset-0 opacity-[0.06] scale-x-[-1]">
          <Dithering
            colorBack="#00000000"
            colorFront="#d49b27"
            shape="warp"
            type="4x4"
            speed={0.12}
            className="size-full"
            minPixelRatio={1}
          />
        </div>
      </Suspense>
    </div>
  );
}
