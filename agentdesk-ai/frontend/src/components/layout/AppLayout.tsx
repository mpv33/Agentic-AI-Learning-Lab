import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquare,
  Package,
  RotateCcw,
  ShieldCheck,
  Activity,
  Plug,
  LineChart,
  LogOut,
  Layers,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/utils';
import { ConceptRail } from '../lab/ConceptRail';

const adminNav = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/lab', label: 'SDK lab', icon: Layers },
  { to: '/chat', label: 'AI Chat', icon: MessageSquare },
  { to: '/orders', label: 'Orders', icon: Package },
  { to: '/refunds', label: 'Refunds', icon: RotateCcw },
  { to: '/approvals', label: 'Approvals · 07', icon: ShieldCheck },
  { to: '/analytics', label: 'Analytics · 02', icon: LineChart },
  { to: '/monitor', label: 'Monitor · 03/05', icon: Activity },
  { to: '/integrations', label: 'MCP · 08', icon: Plug },
];

const customerNav = [
  { to: '/', label: 'Home', icon: LayoutDashboard },
  { to: '/lab', label: 'SDK lab', icon: Layers },
  { to: '/chat', label: 'Support chat', icon: MessageSquare },
  { to: '/orders', label: 'My orders', icon: Package },
  { to: '/refunds', label: 'Refunds', icon: RotateCcw },
];

export function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const nav = user?.role === 'admin' ? adminNav : customerNav;
  const flush = pathname.startsWith('/chat');

  return (
    <div className="flex min-h-screen bg-[#f3f1ec]">
      <aside className="flex w-60 flex-col bg-ink-950 text-slate-300">
        <div className="border-b border-white/10 px-5 py-5">
          <div className="font-semibold tracking-tight text-white">AgentDesk</div>
          <div className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-teal-300">
            Multi-agent lab
          </div>
        </div>
        <nav className="flex-1 space-y-0.5 p-3">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2 rounded-md px-3 py-2 text-sm',
                  isActive
                    ? 'bg-teal-800/80 text-white shadow-inner'
                    : 'hover:bg-white/5 hover:text-white'
                )
              }
            >
              <item.icon size={16} />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <div className="text-sm text-white">{user?.name}</div>
          <div className="text-xs text-slate-400">{user?.email}</div>
          <div className="mt-1 font-mono text-[10px] text-teal-400">
            06 {user?.id}
            {user?.customerId ? ` · ${user.customerId}` : ''}
          </div>
          <button
            className="mt-3 flex items-center gap-2 text-xs text-slate-400 hover:text-white"
            onClick={() => {
              logout();
              navigate('/login');
            }}
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </aside>
      <main className="flex min-w-0 flex-1 flex-col">
        <header className="border-b border-slate-200 bg-white/90 px-6 py-3 backdrop-blur">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <h1 className="text-base font-semibold text-slate-900">
                {user?.role === 'admin' ? 'Admin workspace' : 'Customer support'}
              </h1>
              <p className="text-[11px] text-slate-500">
                Eight SDK modules on a database-free operations desk
              </p>
            </div>
            <span className="rounded-full bg-ink-950 px-3 py-1 font-mono text-[11px] text-teal-200">
              {user?.role}
            </span>
          </div>
          {!flush && <ConceptRail compact />}
        </header>
        <div className={flush ? 'min-h-0 flex-1' : 'flex-1 p-6 lg:p-8'}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
