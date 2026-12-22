import Link from "next/link";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
export default function NotFound() {
  return <div><Header /><main className="page-shell container-pad py-20 text-center"><p className="text-xs uppercase text-[#715740]">404</p><h1 className="editorial mt-2 text-5xl">Page not found</h1><Link href="/" className="btn-primary mt-6">Return Home</Link></main><Footer /></div>;
}
