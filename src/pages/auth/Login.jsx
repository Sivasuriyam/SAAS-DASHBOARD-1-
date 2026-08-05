import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthSplitLayout from "../../components/auth/AuthSplitLayout";
import SocialButton from "../../components/auth/SocialButton";
import PasswordField from "../../components/ui/PasswordField";
import Checkbox from "../../components/ui/Checkbox";
import Button from "../../components/ui/Button";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app this would call an auth API. For this demo we just
    // simulate a successful login and land on the dashboard.
    navigate("/");
  };

  return (
    <AuthSplitLayout title="Log in" variant="login">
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

        <PasswordField
          required
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="flex items-center justify-between mb-6">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <Checkbox checked={remember} onChange={setRemember} />
            <span className="text-sm text-ink-700">Remember me</span>
          </label>
          <Link to="/recover-password" className="text-sm font-medium text-primary hover:text-primary-600">
            Reset Password?
          </Link>
        </div>

        <Button type="submit" className="w-full mb-6">
          Log in
        </Button>

        <p className="text-center text-sm text-ink-700">
          Don&apos;t have account yet?{" "}
          <Link to="/signup" className="text-primary font-semibold hover:text-primary-600">
            New Account
          </Link>
        </p>
      </form>
    </AuthSplitLayout>
  );
}
