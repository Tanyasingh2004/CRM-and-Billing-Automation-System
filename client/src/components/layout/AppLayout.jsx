import { NavLink, useLocation } from 'react-router-dom';
import useAuthStore from '../../stores/authStore.js';
import useUIStore from '../../stores/uiStore.js';
import { getInitials, getAvatarColor } from '../../utils/formatters.js';
import {
  LayoutDashboard, Users, GitBranch, CalendarCheck, FileText,
  CreditCard, Package, FileSignature, Settings, Shield,
  Activity, ScrollText, Menu, LogOut, ChevronLeft, Bell
} from 'lucide-react';

const navSections = [
  {
    title: 'Overview',
    items: [
      { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    ],
  },
  {
    title: 'CRM',
    items: [
      { path: '/contacts', icon: Users, label: 'Contacts' },
      { path: '/pipeline', icon: GitBranch, label: 'Pipeline' },
      { path: '/activities', icon: CalendarCheck, label: 'Activities' },
    ],
  },
  {
    title: 'Billing',
    items: [
      { path: '/invoices', icon: FileText, label: 'Invoices' },
      { path: '/subscriptions', icon: CreditCard, label: 'Subscriptions' },
      { path: '/plans', icon: Package, label: 'Plans' },
    ],
  },
  {
    title: 'Bridge',
    items: [
      { path: '/quotes', icon: FileSignature, label: 'Quotes' },
    ],
  },
  {
    title: 'Admin',
    items: [
      { path: '/users', icon: Shield, label: 'Users' },
      { path: '/workflows', icon: Activity, label: 'Workflows' },
      { path: '/audit-log', icon: ScrollText, label: 'Audit Log' },
    ],
  },
];

export default function AppLayout({ children }) {
  const { user, logout } = useAuthStore();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const location = useLocation();

  const pageTitle = (() => {
    const current = navSections.flatMap(s => s.items).find(i => i.path === location.pathname);
    return current?.label || 'Dashboard';
  })();

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">T</div>
          <span className="sidebar-logo-text">Tanya</span>
        </div>

        <nav className="sidebar-nav">
          {navSections.map((section) => (
            <div className="sidebar-section" key={section.title}>
              <div className="sidebar-section-title">{section.title}</div>
              {section.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <item.icon size={18} />
                  <span className="sidebar-link-text">{item.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-link" onClick={logout} style={{ cursor: 'pointer' }}>
            <LogOut size={18} />
            <span className="sidebar-link-text">Logout</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <header className="header">
          <div className="header-left">
            <button className="btn btn-ghost btn-icon" onClick={toggleSidebar} id="toggle-sidebar">
              {sidebarCollapsed ? <Menu size={20} /> : <ChevronLeft size={20} />}
            </button>
            <div>
              <h1 className="header-title">{pageTitle}</h1>
            </div>
          </div>
          <div className="header-right">
            <button className="btn btn-ghost btn-icon" id="notifications-btn">
              <Bell size={20} />
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                className="avatar avatar-md"
                style={{ background: getAvatarColor(user?.firstName || '') }}
              >
                {getInitials(user?.firstName, user?.lastName)}
              </div>
              {!sidebarCollapsed && (
                <div>
                  <div style={{ fontSize: 'var(--font-sm)', fontWeight: 500 }}>{user?.firstName} {user?.lastName}</div>
                  <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', textTransform: 'capitalize' }}>{user?.role?.replace('_', ' ')}</div>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
}
