import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";

export default function SizeGuidePage() {
  return (
    <div><Header /><main className="page-shell container-pad py-12"><h1 className="editorial text-5xl">Size &amp; Fit Guide</h1><div className="mt-8 max-w-2xl overflow-x-auto border border-[#E5DFD7] bg-white"><table className="w-full text-sm"><thead className="bg-[#FAF8F5]"><tr><th className="p-4 text-left">Size</th><th className="p-4 text-left">Chest / inches</th><th className="p-4 text-left">Fit</th></tr></thead><tbody>{[["XS","34–36","Relaxed"],["S","36–38","Relaxed"],["M","38–40","Relaxed"],["L","40–42","Relaxed"],["XL","42–44","Relaxed"]].map((row) => <tr key={row[0]} className="border-t border-[#E5DFD7]">{row.map((cell) => <td key={cell} className="p-4">{cell}</td>)}</tr>)}</tbody></table></div></main><Footer /></div>
  );
}
