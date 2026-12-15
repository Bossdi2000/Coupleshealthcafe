import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, CreditCard, LogOut } from 'lucide-react';

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/books', label: 'Books', icon: BookOpen },
  { to: '/admin/payments', label: 'Payments & Analytics', icon: CreditCard },
];

export default function AdminLayout() {
  const navigate = useNavigate();

  const logout = () => {
    try {
      localStorage.removeItem('chc_admin_authed');
    } catch {
      // ignore
    }
    navigate('/admin/login');
  };

  return (
    <div className="min-h-[80vh] pt-24 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
          <aside className="rounded-3xl glass-panel p-4 sm:p-5 h-fit">
            <div className="px-2 pb-4 border-b border-[#FDB6E2]/50">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">Admin</p>
              <p className="mt-1 text-lg font-bold text-[#301024]">Couples Health Cafe</p>
              <p className="mt-1 text-xs text-[#654558]">Manage content & payments</p>
            </div>
            <nav className="mt-4 space-y-1">
              {links.map((l) => {
                const Icon = l.icon;
                return (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.end}
                    className={({ isActive }) =>
                      `flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-[#780247]/10 to-[#E90078]/10 text-[#780247] border border-[#E90078]/20'
                          : 'text-[#301024]/85 hover:bg-white/60'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
                    <span>{l.label}</span>
                  </NavLink>
                );
              })}
            </nav>
            <button
              type="button"
              onClick={logout}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-white/70 border border-[#FDB6E2]/70 px-4 py-3 text-sm font-semibold text-[#780247] hover:bg-white transition-colors"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Log out</span>
            </button>
          </aside>

          <main className="min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
