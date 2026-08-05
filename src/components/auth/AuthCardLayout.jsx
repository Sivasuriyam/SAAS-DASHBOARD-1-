import { Link } from "react-router-dom";
import { Waves } from "lucide-react";

export default function AuthCardLayout({ title, children }) {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-surface-card rounded-3xl shadow-card p-8 sm:p-12">
        <Link to="/login" className="flex flex-col items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
            <Waves size={30} className="text-white" strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-bold text-ink-900">{title}</h1>
        </Link>
        {children}
      </div>
    </div>
  );
}
