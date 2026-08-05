import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import AuthCardLayout from "../../components/auth/AuthCardLayout";
import Button from "../../components/ui/Button";

export default function Recover() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <AuthCardLayout title="Recover">
      {sent ? (
        <div className="text-center py-2">
          <CheckCircle2 size={40} className="text-success-text mx-auto mb-3" />
          <p className="text-sm text-ink-700">
            If an account exists for <span className="font-semibold">{email}</span>, a reset link is on its way.
          </p>
          <Link
            to="/login"
            className="inline-block mt-6 text-sm font-semibold text-primary hover:text-primary-600"
          >
            Back to Log in
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <label className="block mb-6">
            <span className="block text-sm font-medium text-ink-700 mb-1.5">Email Address</span>
            <input
              type="email"
              required
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-surface rounded-xl px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 border border-transparent focus:border-primary focus:bg-white outline-none transition-colors"
            />
          </label>

          <Button type="submit" className="w-full mb-6">
            Reset Your Password
          </Button>

          <p className="text-center text-sm text-ink-700">
            Remembered it?{" "}
            <Link to="/login" className="text-primary font-semibold hover:text-primary-600">
              Back to Log in
            </Link>
          </p>
        </form>
      )}
    </AuthCardLayout>
  );
}
