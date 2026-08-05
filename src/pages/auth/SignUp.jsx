import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthSplitLayout from "../../components/auth/AuthSplitLayout";
import SocialButton from "../../components/auth/SocialButton";
import PasswordField from "../../components/ui/PasswordField";
import Checkbox from "../../components/ui/Checkbox";
import Button from "../../components/ui/Button";

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: "", email: "", username: "", password: "" });
  const [agreed, setAgreed] = useState(false);
  const [touched, setTouched] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!agreed) return;
    // In a real app this would call an auth API. For this demo we just
    // simulate a successful signup and land on the dashboard.
    navigate("/");
  };

  return (
    <AuthSplitLayout title="Sign Up" variant="signup">
      <div className="flex gap-3 mb-6">
        <SocialButton provider="google">Google</SocialButton>
        <SocialButton provider="facebook">Facebook</SocialButton>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <div className="flex-1 h-px bg-surface-border" />
        <span className="text-sm text-ink-400">Or</span>
        <div className="flex-1 h-px bg-surface-border" />
      </div>

      <form onSubmit={handleSubmit}>
        <label className="block mb-4">
          <span className="block text-sm font-medium text-ink-700 mb-1.5">Full Name</span>
          <input
            required
            placeholder="Jiangyu"
            value={form.fullName}
            onChange={update("fullName")}
            className="w-full bg-surface rounded-xl px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 border border-transparent focus:border-primary focus:bg-white outline-none transition-colors"
          />
        </label>

        <label className="block mb-4">
          <span className="block text-sm font-medium text-ink-700 mb-1.5">Email Address</span>
          <input
            type="email"
            required
            placeholder="example@gmail.com"
            value={form.email}
            onChange={update("email")}
            className="w-full bg-surface rounded-xl px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 border border-transparent focus:border-primary focus:bg-white outline-none transition-colors"
          />
        </label>

        <label className="block mb-4">
          <span className="block text-sm font-medium text-ink-700 mb-1.5">Username</span>
          <input
            required
            placeholder="johnkevine4362"
            value={form.username}
            onChange={update("username")}
            className="w-full bg-surface rounded-xl px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 border border-transparent focus:border-primary focus:bg-white outline-none transition-colors"
          />
        </label>

        <PasswordField
          required
          placeholder="••••••••"
          value={form.password}
          onChange={update("password")}
        />

        <label className="flex items-start gap-2.5 mb-6 cursor-pointer select-none">
          <span className="mt-0.5">
            <Checkbox checked={agreed} onChange={setAgreed} />
          </span>
          <span className="text-sm text-ink-700 leading-snug">
            By creating an account you agree to the{" "}
            <a href="#" onClick={(e) => e.preventDefault()} className="text-primary font-medium hover:text-primary-600">
              terms of use
            </a>{" "}
            and our{" "}
            <a href="#" onClick={(e) => e.preventDefault()} className="text-primary font-medium hover:text-primary-600">
              privacy policy.
            </a>
          </span>
        </label>
        {touched && !agreed && (
          <p className="text-xs text-danger-text -mt-4 mb-4">Please accept the terms to continue.</p>
        )}

        <Button type="submit" className="w-full mb-6">
          Create account
        </Button>

        <p className="text-center text-sm text-ink-700">
          Already have an account?{" "}
          <Link to="/login" className="text-primary font-semibold hover:text-primary-600">
            Log in
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
}
