import { Link } from "react-router-dom";
import { Waves } from "lucide-react";
import AuthIllustration from "./AuthIllustration";

export default function AuthSplitLayout({ title, children, variant = "login" }) {
  return (
    <div className="min-h-screen flex bg-white">
      <div className="w-full lg:w-[420px] xl:w-[480px] shrink-0 px-8 sm:px-14 py-12 flex flex-col">
        <Link to="/login" className="flex flex-col items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
            <Waves size={30} className="text-white" strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-bold text-ink-900">{title}</h1>
        </Link>
        <div className="flex-1 max-w-sm mx-auto w-full">{children}</div>
      </div>
      <div className="hidden lg:flex flex-1 items-center justify-center bg-surface">
        <div className="w-full max-w-xl px-10">
          <AuthIllustration variant={variant} />
        </div>
      </div>
    </div>
  );
}
