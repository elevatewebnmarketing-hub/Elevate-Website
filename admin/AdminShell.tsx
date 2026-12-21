'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/ui/Logo';
import { LayoutDashboard, FileText, MessageSquare, Briefcase, DollarSign, Menu, X, Receipt, ClipboardList, ShieldAlert, Wallet, Inbox, FolderKanban, Send, Search } from 'lucide-react';

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [twoFactorOff, setTwoFactorOff] = useState(false);
  const isLogin = pathname === '/admin/login';
  // Print view: just the document, no admin chrome.
  const isPrint = pathname.endsWith('/print');

  useEffect(() => {
    if (isLogin) return;
    fetch('/api/auth/session', { credentials: 'include', cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setTwoFactorOff(!!d && d.twoFactorEnabled === false))
      .catch(() => {});
  }, [isLogin]);

  if (isLogin || isPrint) {
    return <div className="admin-panel min-h-screen">{children}</div>;
  }

  const navLinks = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/search', label: 'Search performance', icon: Search },
    { href: '/admin/leads', label: 'Leads', icon: Inbox },
    { href: '/admin/outreach', label: 'Outreach', icon: Send },
    { href: '/admin/projects', label: 'Projects', icon: FolderKanban, match: (p: string) => p.startsWith('/admin/projects') },
    { href: '/admin/invoices', label: 'Invoices', icon: Receipt, match: (p: string) => p.startsWith('/admin/invoices') },
    { href: '/admin/intakes', label: 'Onboarding', icon: ClipboardList, match: (p: string) => p.startsWith('/admin/intakes') },
    { href: '/admin/payments', label: 'Payments', icon: Wallet },
  ];
  // Keep editorial tools together, below client work.
  const contentLinks = [
    { href: '/admin/blog', label: 'Blog', icon: FileText, match: (p: string) => p.startsWith('/admin/blog') },
    { href: '/admin/testimonials', label: 'Testimonials', icon: MessageSquare },
    { href: '/admin/portfolio', label: 'Portfolio', icon: Briefcase },
    { href: '/admin/pricing', label: 'Pricing', icon: DollarSign, match: (p: string) => p.startsWith('/admin/pricing') },
  ];
  function links(items: typeof navLinks) {
    return items.map(({href,label,icon:Icon,match}) => {
      const active = match ? match(pathname) : pathname === href;
      return <Link key={href} href={href} aria-current={active ? 'page' : undefined}
        onClick={()=>setMobileOpen(false)}
        className={'flex gap-3 items-center rounded-lg px-3 min-h-[44px] text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 ' +
          (active ? 'bg-primary text-white' : 'text-slate-700 hover:bg-slate-100')}>
        <Icon size={18} aria-hidden/>{label}
      </Link>;
    });
  }
  return (
    <div className="admin-panel min-h-screen lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] print:block">
      <a href="#admin-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 bg-white p-3">Skip to dashboard content</a>
      <aside className="bg-white border-r border-slate-200 lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto print:hidden">
        <div className="flex items-center justify-between p-4">
          <Link href="/admin" aria-label="Elevate dashboard" onClick={()=>setMobileOpen(false)}><Logo variant="black" width={125} height={40}/></Link>
          <button type="button" className="lg:hidden p-3" aria-expanded={mobileOpen} aria-controls="admin-links"
            aria-label="Admin menu" onClick={()=>setMobileOpen(!mobileOpen)}>{mobileOpen?<X/>:<Menu/>}</button>
        </div>
        <div id="admin-links" className={(mobileOpen?'block':'hidden')+' lg:block px-3 pb-6'}>
          <nav aria-label="Admin navigation" className="space-y-1">
            {links(navLinks)}
            <p className="px-3 pt-5 pb-1 text-xs uppercase tracking-wider font-semibold text-slate-600">Site content</p>
            {links(contentLinks)}
          </nav>
          <div className="mt-5 pt-3 border-t">
            <Link href="/" target="_blank" rel="noopener noreferrer" className="block px-3 py-3 text-sm underline">View site in new tab</Link>
            <form action="/api/auth/logout" method="POST"><button className="px-3 py-3 text-red-800 text-sm">Log out</button></form>
          </div>
        </div>
      </aside>
      <div className="min-w-0">
      {twoFactorOff && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 text-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-start gap-2">
            <ShieldAlert size={18} className="mt-0.5 flex-shrink-0" aria-hidden />
            <p>
              Two-step login is off, so the password alone protects client data and invoices. Run{' '}
              <code className="font-mono text-xs bg-amber-100 px-1 rounded">node scripts/admin-security-setup.mjs</code>, add{' '}
              <code className="font-mono text-xs bg-amber-100 px-1 rounded">ADMIN_TOTP_SECRET</code> in Vercel and redeploy.
            </p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <main id="admin-content" tabIndex={-1}>{children}</main>
      </div>
      </div>
    </div>
  );
}
