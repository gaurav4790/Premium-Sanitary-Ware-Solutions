import Link from "next/link";
import { getServerSession } from "next-auth";
import { Droplets, LayoutDashboard, Package, FolderOpen, MessageSquare, LogOut } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <>{children}</>;
  }

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/categories", label: "Categories", icon: FolderOpen },
    { href: "/admin/products", label: "Products", icon: Package },
    { href: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-white">
        <div className="container mx-auto flex h-14 items-center justify-between px-4 md:px-6">
          <Link href="/admin" className="flex items-center gap-2 font-display font-bold text-primary">
            <Droplets className="h-5 w-5 text-accent" />
            Sagulware Admin
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-muted-foreground sm:inline">{session.user.email}</span>
            <Button asChild variant="ghost" size="sm">
              <Link href="/api/auth/signout">
                <LogOut className="h-4 w-4" />
                Sign Out
              </Link>
            </Button>
          </div>
        </div>
      </header>
      <div className="container mx-auto flex gap-8 px-4 py-8 md:px-6">
        <aside className="hidden w-48 shrink-0 md:block">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-white hover:text-primary"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
            <Link
              href="/"
              className="mt-4 block px-3 text-sm text-accent hover:underline"
            >
              View Site
            </Link>
          </nav>
        </aside>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
