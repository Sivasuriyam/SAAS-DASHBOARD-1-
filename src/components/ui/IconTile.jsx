const TINTS = {
  info: "bg-info-bg text-info",
  accentYellow: "bg-accentYellow-bg text-accentYellow",
  accentOrange: "bg-accentOrange-bg text-accentOrange",
  accentPurple: "bg-accentPurple-bg text-accentPurple",
  success: "bg-success-bg text-success-text",
};

export default function IconTile({ icon: Icon, tint = "info", size = 48, rounded = "rounded-2xl" }) {
  return (
    <div
      style={{ width: size, height: size }}
      className={`flex items-center justify-center ${rounded} ${TINTS[tint]} shrink-0`}
    >
      <Icon size={size * 0.42} strokeWidth={2.25} />
    </div>
  );
}
