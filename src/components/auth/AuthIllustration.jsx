export default function AuthIllustration({ variant = "login" }) {
  const accent = variant === "signup" ? "#8B85FF" : "#605BFF";

  return (
    <svg viewBox="0 0 520 460" className="w-full h-full max-w-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Soft background blob */}
      <ellipse cx="270" cy="220" rx="220" ry="210" fill="#F0EFFF" />

      {/* Floating decorative dots */}
      <circle cx="105" cy="95" r="7" fill="#FFC632" />
      <circle cx="430" cy="120" r="10" fill="#FF8F6B" />
      <circle cx="450" cy="330" r="6" fill="#3AC97C" />
      <circle cx="90" cy="340" r="8" fill="#5B93FF" />

      {/* Ground shadow */}
      <ellipse cx="270" cy="400" rx="160" ry="14" fill="#E5E4F0" />

      {/* Plant left */}
      <rect x="95" y="300" width="40" height="34" rx="8" fill="#FFC632" />
      <path d="M115 300 C100 270 106 245 115 225 C124 245 130 270 115 300 Z" fill="#3AC97C" />
      <path d="M115 300 C95 282 82 262 78 244 C100 250 112 270 115 300 Z" fill="#2FAE6C" />

      {/* Plant right */}
      <rect x="400" y="315" width="36" height="32" rx="8" fill="#FF8F6B" />
      <path d="M418 315 C405 290 410 268 418 253 C426 268 431 290 418 315 Z" fill="#3AC97C" />

      {/* Desk */}
      <rect x="140" y="290" width="260" height="16" rx="5" fill={accent} />
      <rect x="155" y="306" width="12" height="70" fill={accent} opacity="0.85" />
      <rect x="373" y="306" width="12" height="70" fill={accent} opacity="0.85" />

      {/* Coffee mug */}
      <rect x="330" y="256" width="26" height="28" rx="5" fill="#FF6B72" />
      <path d="M356 262 Q368 262 368 272 Q368 282 356 280" stroke="#FF6B72" strokeWidth="4" fill="none" />

      {/* Laptop */}
      <g>
        <rect x="180" y="240" width="120" height="8" rx="3" fill="#2B2733" />
        <path d="M186 240 L294 240 L284 190 L196 190 Z" fill="#EFF5FF" stroke="#2B2733" strokeWidth="4" />
        <rect x="210" y="204" width="60" height="6" rx="3" fill={accent} />
        <rect x="210" y="216" width="40" height="6" rx="3" fill="#C3C1FF" />
      </g>

      {/* Notebook + pen */}
      <rect x="215" y="248" width="46" height="34" rx="4" fill="#FFF" stroke="#E1E0FF" strokeWidth="3" />
      <line x1="222" y1="258" x2="254" y2="258" stroke="#C4C4D0" strokeWidth="2" />
      <line x1="222" y1="266" x2="248" y2="266" stroke="#C4C4D0" strokeWidth="2" />
      <line x1="255" y1="250" x2="270" y2="235" stroke="#FFC632" strokeWidth="4" strokeLinecap="round" />

      {/* Chair back (person abstracted as a simple friendly blob sitting) */}
      <path d="M300 380 Q300 330 250 320 Q290 305 320 320 Q360 330 360 380 Z" fill={accent} opacity="0.12" />

      {/* Simple person - front view, sitting at desk */}
      <g>
        <ellipse cx="270" cy="340" rx="34" ry="40" fill={accent} />
        <circle cx="270" cy="272" r="26" fill="#F6C7A0" />
        <path d="M245 266 Q245 242 270 242 Q295 242 295 266 Q295 254 270 254 Q245 254 245 266 Z" fill="#2B2733" />
        {/* Arms resting on desk */}
        <ellipse cx="234" cy="300" rx="12" ry="20" fill={accent} />
        <ellipse cx="306" cy="300" rx="12" ry="20" fill={accent} />
        <circle cx="232" cy="284" r="9" fill="#F6C7A0" />
        <circle cx="308" cy="284" r="9" fill="#F6C7A0" />
      </g>

      {/* Wall clock (login variant) */}
      {variant === "login" && (
        <g>
          <circle cx="140" cy="105" r="30" fill="#FFF" stroke="#FF6B5B" strokeWidth="6" />
          <line x1="140" y1="105" x2="140" y2="88" stroke="#2B2733" strokeWidth="3" strokeLinecap="round" />
          <line x1="140" y1="105" x2="152" y2="105" stroke="#2B2733" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {/* Signup variant: small floating badge instead of clock */}
      {variant === "signup" && (
        <g>
          <circle cx="140" cy="110" r="26" fill="#FFF" />
          <path d="M129 110 L137 118 L153 100" stroke="#3AC97C" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      )}
    </svg>
  );
}
