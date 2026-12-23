import { useState, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import srcShiranLogo from '../../assets/shiran_logo.svg';
import { useScreenContext } from '../../contexts/ScreenProvider';
import AdminNavbar from './AdminNavbar';
import { AdminNavLink } from './AdminNavLink';
import { ADMIN_NAV_ITEMS } from './adminNavItems';
import { useEffect } from 'react';

/**
 * Font Awesome icons are used by the admin screens only, so the stylesheet loads
 * here instead of on every public page, where it cost visitors a download.
 */
const FONT_AWESOME_HREF = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css';
const FONT_AWESOME_SRI =
  'sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA==';

function useFontAwesome() {
  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_AWESOME_HREF}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_AWESOME_HREF;
    link.integrity = FONT_AWESOME_SRI;
    link.crossOrigin = 'anonymous';
    link.referrerPolicy = 'no-referrer';
    document.head.appendChild(link);
  }, []);
}

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { isSmallScreen } = useScreenContext();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  useFontAwesome();

  // Close sidebar on route change for mobile
  useEffect(() => {
    if (isSmallScreen) {
      setIsSidebarOpen(false);
    }
  }, [location, isSmallScreen]);

  return (
    <div className="flex min-h-screen bg-surface-soft" dir="rtl">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 z-50 h-full bg-primary text-on-dark transition-all duration-300 ease-in-out ${
          isSmallScreen
            ? isSidebarOpen
              ? 'right-0 w-64'
              : '-right-64 w-64'
            : 'w-64' // Desktop always open
        } ${!isSmallScreen && 'flex-shrink-0'}`}
      >
        <div className="flex items-center justify-between p-4 border-b border-primary-light">
          <Link to="/admin">
            <img className="h-10" src={srcShiranLogo} alt="shiran logo icon" />
          </Link>
          {isSmallScreen && (
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="text-on-dark text-2xl"
              aria-label="סגור תפריט"
            >
              <i className="fa-solid fa-times" aria-hidden />
            </button>
          )}
        </div>
        <nav className="mt-5">
          <ul>
            {ADMIN_NAV_ITEMS.map((item) => (
              <AdminNavLink key={item.to} {...item} />
            ))}
          </ul>
        </nav>
      </aside>

      {/* Backdrop for mobile sidebar */}
      {isSidebarOpen && isSmallScreen && (
        <div
          className="fixed inset-0 z-40 bg-black/50"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content - mr-64 reserves space for fixed sidebar on right (RTL) */}
      <div className={`flex min-w-0 flex-1 flex-col overflow-x-hidden ${!isSmallScreen ? 'mr-64' : ''}`}>
        <AdminNavbar onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} />
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
