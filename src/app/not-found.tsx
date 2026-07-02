import Link from "next/link";
import { GlobalFooter } from "@/components/layout/GlobalFooter";
import { ROUTES } from "@/constants/routes";

export default function NotFound() {
  return (
    <>
      <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-28 pb-20 text-center">
        <p className="mb-3 text-sm font-semibold tracking-widest text-[#0D0E15]/38 uppercase">
          404
        </p>
        <h1 className="mb-4 text-4xl text-[#0D0E15]" style={{ fontWeight: 800 }}>
          Page not found
        </h1>
        <p className="mb-8 max-w-md text-[#0D0E15]/55">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link
          href={ROUTES.home}
          className="rounded-xl px-6 py-3 text-sm font-semibold text-white"
          style={{
            background: "linear-gradient(135deg, #00D4FF, #2563EB, #7C3AED, #EC4899)",
            boxShadow: "0 8px 24px rgba(124,58,237,0.3)",
          }}
        >
          Back to Home
        </Link>
      </main>
      <GlobalFooter />
    </>
  );
}
