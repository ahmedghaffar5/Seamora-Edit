"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { useAppStore } from "@/stores/app-store";

export default function LoginPage() {
  const router = useRouter();
  const login = useAppStore((state) => state.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!email || password.length < 6) { setError("Enter a valid email and at least 6 characters."); return; }
    const marker = email.toLowerCase() === "admin@seamora.pk" ? "admin" : email.toLowerCase() === "demo@seamora.pk" ? "demo" : "registered";
    const role = login(email, marker);
    if (!role) { setError("Invalid demonstration credentials."); return; }
    router.push(role === "admin" ? "/admin" : "/account");
  }

  return <div><Header /><main className="page-shell container-pad py-16 min-h-[520px]"><div className="max-w-md mx-auto border border-[#E5DFD7] bg-white p-7 sm:p-10"><p className="text-xs uppercase tracking-[.08em] text-[#715740]">Account</p><h1 className="editorial mt-2 text-[36px]">Sign In</h1><form className="mt-6 space-y-4" onSubmit={submit} noValidate><label><span className="label">Email</span><input className="field" type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label><div><label htmlFor="login-password" className="label">Password</label><div className="flex gap-2"><input id="login-password" className="field" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} /><button type="button" className="btn-secondary px-3" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)}>{showPassword ? "Hide" : "Show"}</button></div></div>{error && <p className="text-sm status-error">{error}</p>}<button type="submit" className="btn-primary w-full">Sign In</button></form><div className="mt-5 flex justify-between text-sm"><Link href="/register" className="underline">Create account</Link><Link href="/forgot-password" className="underline">Forgot password</Link></div><p className="mt-6 border-t border-[#E5DFD7] pt-5 text-xs text-[#6B6560]">Demonstration customer: demo@seamora.pk · any 6+ character password. Admin: admin@seamora.pk · any 6+ character password.</p></div></main><Footer /></div>;
}
