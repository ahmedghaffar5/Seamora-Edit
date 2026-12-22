import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#E5DFD7] bg-[#262421] text-white">
      <div className="page-shell container-pad py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <span className="editorial text-xl uppercase">SEAMORA EDIT</span>
          <p className="mt-3 text-sm text-[#DFD6CA]">Wear Your Own Story.</p>
        </div>
        <div><h2 className="text-xs uppercase tracking-[.08em]">Shop</h2><div className="mt-4 flex flex-col gap-3 text-sm text-[#DFD6CA]"><Link href="/collections">Collections</Link><Link href="/wishlist">Wishlist</Link><Link href="/bag">Shopping Bag</Link></div></div>
        <div><h2 className="text-xs uppercase tracking-[.08em]">Client Care</h2><div className="mt-4 flex flex-col gap-3 text-sm text-[#DFD6CA]"><Link href="/track-order">Track Order</Link><Link href="/contact">Contact</Link><Link href="/faq">FAQs</Link><Link href="/size-guide">Size Guide</Link><Link href="/about">About</Link></div></div>
        <div><h2 className="text-xs uppercase tracking-[.08em]">Newsletter</h2><p className="mt-4 text-sm text-[#DFD6CA]">Private edits and collection notes.</p><Link href="/newsletter" className="mt-4 inline-block border-b border-white pb-1 text-xs uppercase">Join the Edit</Link></div>
      </div>
    </footer>
  );
}
