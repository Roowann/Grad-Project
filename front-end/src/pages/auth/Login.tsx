import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { apiLogin, saveTokens } from "../../lib/api";

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await apiLogin(email, password);
      saveTokens(data.access_token, data.refresh_token);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-[2rem] font-extrabold text-[#11233E] tracking-tight">Sign in</h2>
        <p className="text-[#11233E]/60 text-base">Enter your email and password to access your account</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-md bg-red-50 p-3 text-sm text-red-600 font-medium text-center border border-red-200">
            {error}
          </div>
        )}
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-semibold text-[#11233E]">
            Email
          </label>
          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border-gray-200 h-11 bg-gray-50/50 focus:bg-white"
            required
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-semibold text-[#11233E]">
              Password
            </label>
            <Link
              to="/auth/forgot-password"
              className="text-sm font-semibold text-[#D4A34B] hover:underline hover:text-[#c0913f]"
            >
              Forgot password?
            </Link>
          </div>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-xl border-gray-200 h-11 bg-gray-50/50 focus:bg-white"
            required
          />
        </div>
        <div className="pt-2">
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-[#11233E] hover:bg-[#1c3559] text-white font-semibold rounded-xl h-11 shadow-md transition-all"
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </div>
      </form>

      <div className="text-center text-sm text-[#11233E]/60">
        Don't have an account?{" "}
        <Link to="/auth/register" className="font-semibold text-[#D4A34B] hover:underline hover:text-[#c0913f]">
          Sign up
        </Link>
      </div>
    </div>
  );
}
