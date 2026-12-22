"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAppStore } from "@/stores/app-store";

export default function AdminLoginPage() {
  const router = useRouter();
  const login = useAppStore((state) => state.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  return (
    <main className="admin-ui min-h-screen bg-[#F7F4EF] grid place-items-center p-4">
      <div className="w-full max-w-md border border-[#E5DFD7] bg-white p-8">
        <p className="text-xs uppercase tracking-[.08em] text-[#715740]">SEAMORA EDIT · Admin Console</p>
        <h1 className="editorial mt-2 text-4xl">Administration Sign In</h1>
        <form className="mt-6 space-y-4" onSubmit={(event) => { event.preventDefault(); if (!email || password.length < 6) { setError("Enter a valid email and at least 6 characters."); return; } const role = login(email, "admin"); if (role !== "admin") { setError("Invalid demonstration administrator credentials."); return; } router.push("/admin"); }} noValidate>
          <label><span className="label">Admin email</span><input className="field" type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
          <div><label htmlFor="admin-password" className="label">Password</label><div className="flex gap-2"><input id="admin-password" className="field" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} /><button type="button" className="btn-secondary px-3" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)}>{showPassword ? "Hide" : "Show"}</button></div></div>
          {error && <p className="text-sm status-error">{error}</p>}
          <button type="submit" className="btn-primary w-full">Sign In</button>
        </form>
        <p className="mt-5 border-t border-[#E5DFD7] pt-5 text-xs text-[#6B6560]">Demonstration credentials: admin@seamora.pk · any 6+ character password.</p>
      </div>
    </main>
  );
}
