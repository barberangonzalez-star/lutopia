import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";

const NAV_ITEMS = [
  { href: "/", label: "Inicio" },
  { href: "/negocios", label: "Negocios" },
];

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="font-semibold">Lutopia</span>
            <nav className="flex items-center gap-4 text-sm text-neutral-300">
              {NAV_ITEMS.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-white transition">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <LogoutButton />
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
