"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { useAppStore } from "@/stores/app-store";

export default function RegisterPage() {
  const router = useRouter();
  const register = useAppStore((state) => state.register);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.password.length < 6) { setError("Enter your name, a valid email and at least 6 password characters."); return; }
    if (!register(form.name, form.email)) { setError("This email is already registered in this demonstration."); return; }
    router.push("/account");
  }
  return <div><Header /><main className="page-shell container-pad py-16 min-h-[520px]"><div className="max-w-md mx-auto border border-[#E5DFD7] bg-white p-7 sm:p-10"><p className="text-xs uppercase tracking-[.08em] text-[#715740]">Create Account</p><h1 className="editorial mt-2 text-[36px]">Join the Edit</h1><form className="mt-6 space-y-4" onSubmit={submit} noValidate><label><span className="label">Full name</span><input className="field" value={form.name} onChange={(event) => setForm((state) => ({ ...state, name: event.target.value }))} /></label><label><span className="label">Email</span><input className="field" type="email" value={form.email} onChange={(event) => setForm((state) => ({ ...state, email: event.target.value }))} /></label><div><label htmlFor="register-password" className="label">Password</label><div className="flex gap-2"><input id="register-password" className="field" type={showPassword ? "text" : "password"} value={form.password} onChange={(event) => setForm((state) => ({ ...state, password: event.target.value }))} /><button type="button" className="btn-secondary px-3" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)}>{showPassword ? "Hide" : "Show"}</button></div></div>{error && <p className="text-sm status-error">{error}</p>}<button type="submit" className="btn-primary w-full">Create Demonstration Account</button></form><p className="mt-5 text-sm text-[#6B6560]">Already registered? <Link href="/login" className="underline">Sign in</Link></p><p className="mt-5 border-t border-[#E5DFD7] pt-5 text-xs text-[#6B6560]">This is browser-local demonstration authentication. The password is not stored.</p></div></main><Footer /></div>;
}
