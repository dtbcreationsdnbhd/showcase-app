import Image from "next/image";

/** `logo_v1.png` is a 1254px square. The glowing mark occupies this box; the wordmark below it is too dark to read on the site background. */
const FILE = 1254;
const MARK_TOP = 330;
const MARK_BOTTOM = 765;
const MARK_LEFT = 249;
const MARK_RIGHT = 1002;

export default function BrandLogo({
  src,
  markHeight,
  priority = false,
}: {
  src: string;
  /** Height of the glowing mark, in px. */
  markHeight: number;
  priority?: boolean;
}) {
  const markH = MARK_BOTTOM - MARK_TOP;
  const markW = MARK_RIGHT - MARK_LEFT;
  const size = (markHeight * FILE) / markH;
  const shiftY = (FILE / 2 - (MARK_TOP + MARK_BOTTOM) / 2) * (size / FILE);

  return (
    <span
      style={{
        position: "relative",
        display: "block",
        height: markHeight,
        width: (markHeight * markW) / markH,
        flexShrink: 0,
        overflow: "hidden",
      }}
    >
      <Image
        src={src}
        alt="VISECONNECT"
        width={FILE}
        height={FILE}
        priority={priority}
        draggable={false}
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: size,
          height: size,
          maxWidth: "none",
          transform: `translate(-50%, calc(-50% + ${shiftY}px))`,
        }}
      />
    </span>
  );
}
