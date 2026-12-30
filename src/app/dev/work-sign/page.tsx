import type { Metadata } from "next";

import { Picker } from "./picker";

export const metadata: Metadata = {
  title: "Work sign styles (/dev/work-sign)",
  description:
    "Real 3D storefront renders exploring graffiti and street-font treatments for the yellow Work sign panel.",
  robots: { index: false, follow: false },
};

const FONTS = `
@font-face { font-family: "Satoshi"; src: url("/fonts/Satoshi-Regular.woff2") format("woff2"); font-weight: 400; font-display: swap; }
@font-face { font-family: "Satoshi"; src: url("/fonts/Satoshi-Medium.woff2") format("woff2"); font-weight: 500; font-display: swap; }
@font-face { font-family: "Satoshi"; src: url("/fonts/Satoshi-Bold.woff2") format("woff2"); font-weight: 700; font-display: swap; }
`;

export default function DevWorkSignPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: FONTS }} />
      <Picker />
    </>
  );
}
