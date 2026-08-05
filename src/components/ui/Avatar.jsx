import { useState } from "react";

export default function Avatar({ src, name = "", size = 40, className = "" }) {
  const [errored, setErrored] = useState(false);

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (!src || errored) {
    return (
      <div
        style={{ width: size, height: size, fontSize: size * 0.36 }}
        className={`rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-semibold shrink-0 ${className}`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt=""
      onError={() => setErrored(true)}
      style={{ width: size, height: size }}
      className={`rounded-full object-cover shrink-0 bg-primary-50 ${className}`}
    />
  );
}
