"use client";
import { useState } from "react";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return <div><Header /><main className="page-shell container-pad py-16"><div className="max-w-xl mx-auto border border-[#E5DFD7] bg-white p-8 text-center"><h1 className="editorial text-5xl">Join the Edit</h1>{sent ? <p className="mt-5 status-success">You have been added to the demonstration list.</p> : <form className="mt-6 flex gap-2" onSubmit={(event) => { event.preventDefault(); setSent(true); }}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" className="field" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" /><button type="submit" className="btn-primary">Subscribe</button></form>}</div></main><Footer /></div>;
}
