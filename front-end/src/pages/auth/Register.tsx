import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { apiRegister, saveTokens } from "../../lib/api";

export function Register() {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await apiRegister({
        userName: `${firstName} ${lastName}`,
        email,
        password,
        DOB: "2000-01-01",       // collected in Assessment step; using placeholder here
        location: "Cairo",       // collected in Assessment step; using placeholder here
        gender: "male",          // collected in Assessment step; using placeholder here
      });
      saveTokens(data.access_token, data.refresh_token);
      navigate("/assessment");
    } catch (err: any) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-[2rem] font-extrabold text-[#11233E] tracking-tight">Create an account</h2>
        <p className="text-[#11233E]/60 text-base">Enter your information to get started</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-md bg-red-50 p-3 text-sm text-red-600 font-medium text-center border border-red-200">
            {error}
          </div>
        )}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="first-name" className="text-sm font-semibold text-[#11233E]">First name</label>
            <Input
              id="first-name"
              placeholder="John"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="rounded-xl border-gray-200 h-11 bg-gray-50/50 focus:bg-white"
              required
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="last-name" className="text-sm font-semibold text-[#11233E]">Last name</label>
            <Input
              id="last-name"
              placeholder="Doe"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="rounded-xl border-gray-200 h-11 bg-gray-50/50 focus:bg-white"
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-semibold text-[#11233E]">Email</label>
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
          <label htmlFor="password" className="text-sm font-semibold text-[#11233E]">Password</label>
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
            className="w-full bg-[#11233E] hover:bg-[#d4a34b] text-white font-semibold rounded-xl h-11 shadow-md transition-all"
          >
            {loading ? "Creating account..." : "Create Account"}
          </Button>
        </div>
      </form>

      <div className="text-center text-sm text-[#11233E]/60">
        Already have an account?{" "}
        <Link to="/auth/login" className="font-semibold text-[#d4a34b] hover:underline hover:text-[#c0913f]">
          Sign in
        </Link>
      </div>
    </div>
  );
}