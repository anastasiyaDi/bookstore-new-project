import Link from 'next/link';
import Head from 'next/head';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

type LayoutProps = {
  children: React.ReactNode;
  title?: string;
};

export default function Layout({ children, title = 'Bookshop' }: LayoutProps) {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { items } = useSelector((state: RootState) => state.cart);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.margin = '0';
    document.body.style.fontFamily = "'Inter', sans-serif";
  }, []);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content="Bookshop" />
      </Head>

      {/* Шапка по макету */}
      <header style={headerStyle}>
        <div style={containerStyle}>
          <Link href="/" style={logoStyle}>Bookshop</Link>

          <nav style={navStyle}>
            <Link href="/" style={navLinkActive}>Books</Link>
            <Link href="/" style={navLink}>Audiobooks</Link>
            <Link href="/" style={navLink}>Stationery & Gifts</Link>
            <Link href="/" style={navLink}>Blog</Link>
          </nav>

          <div style={iconsWrap}>
            {/* Иконка пользователя */}
            <div style={iconWrap} onClick={() => setMenuOpen(!menuOpen)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>

              {/* Модалка логина/профиля */}
              {menuOpen && (
                <div style={dropdownStyle}>
                  {isAuthenticated ? (
                    <Link href="/profile" style={dropdownLink}>Мой профиль</Link>
                  ) : (
                    <Link href="/profile" style={dropdownLink}>Log in</Link>
                  )}
                </div>
              )}
            </div>

            {/* Иконка корзины с счётчиком */}
            <Link href="/cart" style={iconWrap}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              {items.length > 0 && (
                <span style={badgeStyle}>{items.length}</span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <main>{children}</main>
    </>
  );
}

// Стили шапки по макету
const headerStyle = {
  background: '#fff',
  borderBottom: '1px solid #eee',
  padding: '16px 0',
  position: 'sticky' as const,
  top: 0,
  zIndex: 100,
};

const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 20px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
};

const logoStyle = {
  fontSize: '26px',
  fontWeight: 700,
  color: '#000',
  textDecoration: 'none',
};

const navStyle = {
  display: 'flex',
  gap: '32px',
};

const navLink = {
  color: '#666',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 500,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.5px',
};

const navLinkActive = {
  ...navLink,
  color: '#000',
  fontWeight: 600,
};

const iconsWrap = {
  display: 'flex',
  gap: '24px',
  alignItems: 'center',
  position: 'relative' as const,
};

const iconWrap = {
  position: 'relative' as const,
  cursor: 'pointer',
};

const badgeStyle = {
  position: 'absolute' as const,
  top: '-8px',
  right: '-8px',
  background: '#ff4444',
  color: '#fff',
  fontSize: '10px',
  width: '16px',
  height: '16px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const dropdownStyle = {
  position: 'absolute' as const,
  top: '30px',
  right: 0,
  background: '#fff',
  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
  borderRadius: '8px',
  padding: '12px 0',
  minWidth: '160px',
};

const dropdownLink = {
  display: 'block',
  padding: '8px 16px',
  color: '#333',
  textDecoration: 'none',
  fontSize: '14px',
};