import { PageProps } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { LogOut, Menu, X } from 'lucide-react';
import { PropsWithChildren, useState } from 'react';

export default function DashboardLayout({ children }: PropsWithChildren) {
    const { auth, flash, pendingReviews } = usePage<PageProps>().props;
    const [mobileOpen, setMobileOpen] = useState(false);
    const canManageRooms = ['manager', 'owner', 'system_admin'].includes(
        auth.user.role,
    );
    const roleLabel = auth.user.role.replace('_', ' ');

    const navItems = [
        { href: '/dashboard', label: 'Overview' },
        { href: '/dashboard/bookings', label: 'Bookings' },
        { href: '/dashboard/reviews', label: 'Reviews', badge: pendingReviews },
        ...(canManageRooms
            ? [
                  { href: '/dashboard/rooms', label: 'Rooms' },
                  { href: '/dashboard/users', label: 'Users' },
              ]
            : []),
    ];

    const handleSignOut = () => {
        setMobileOpen(false);
        router.post('/logout');
    };

    return (
        <div className="min-h-screen bg-cream">
            {/* Mobile top bar */}
            <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur sm:hidden">
                <div className="flex items-center justify-between px-4 py-3">
                    <div className="min-w-0">
                        <Link
                            href="/"
                            onClick={() => setMobileOpen(false)}
                            className="block truncate font-display text-lg text-ink"
                        >
                            Summit Lodge
                        </Link>
                        <p className="text-[11px] uppercase tracking-wide text-ink/40">
                            {roleLabel}
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={handleSignOut}
                            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-ink/60 transition hover:bg-cream-deep hover:text-ink"
                        >
                            <LogOut className="h-4 w-4" />
                            <span>Sign out</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setMobileOpen((o) => !o)}
                            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={mobileOpen}
                            className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:bg-cream-deep"
                        >
                            {mobileOpen ? (
                                <X className="h-5 w-5" />
                            ) : (
                                <Menu className="h-5 w-5" />
                            )}
                        </button>
                    </div>
                </div>

                {mobileOpen && (
                    <nav className="space-y-1 border-t border-line/70 bg-white px-4 py-3 text-sm">
                        {navItems.map((item) => (
                            <NavItem
                                key={item.href}
                                href={item.href}
                                badge={item.badge}
                                onClick={() => setMobileOpen(false)}
                            >
                                {item.label}
                            </NavItem>
                        ))}
                    </nav>
                )}
            </header>

            <div className="flex sm:min-h-screen">
                <aside className="hidden w-56 shrink-0 border-r border-line bg-white/60 p-6 sm:block">
                    <Link href="/" className="font-display text-lg text-ink">
                        Summit Lodge
                    </Link>
                    <p className="mt-1 text-xs uppercase tracking-wide text-ink/40">
                        {roleLabel}
                    </p>

                    <nav className="mt-8 space-y-1 text-sm">
                        {navItems.map((item) => (
                            <NavItem
                                key={item.href}
                                href={item.href}
                                badge={item.badge}
                            >
                                {item.label}
                            </NavItem>
                        ))}
                    </nav>

                    <button
                        type="button"
                        onClick={handleSignOut}
                        className="mt-10 text-sm text-ink/50 hover:text-ink"
                    >
                        Sign out
                    </button>
                </aside>

                <main className="min-w-0 flex-1 p-6 sm:p-10">
                    {flash?.success && (
                        <div className="mb-6 rounded-xl border border-gold-light bg-gold-light/20 px-4 py-3 text-sm text-gold-dark">
                            {flash.success}
                        </div>
                    )}
                    {children}
                </main>
            </div>
        </div>
    );
}

function NavItem({
    href,
    children,
    badge,
    onClick,
}: PropsWithChildren<{
    href: string;
    badge?: number | null;
    onClick?: () => void;
}>) {
    const { url } = usePage();
    const active =
        url.startsWith(href) && (href !== '/dashboard' || url === '/dashboard');

    return (
        <Link
            href={href}
            onClick={onClick}
            className={`block rounded-lg px-3 py-2 transition ${
                active ? 'bg-ink text-cream' : 'text-ink/70 hover:bg-cream-deep'
            }`}
        >
            <span className="flex items-center justify-between">
                {children}
                {badge ? (
                    <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-semibold text-ink">
                        {badge}
                    </span>
                ) : null}
            </span>
        </Link>
    );
}
