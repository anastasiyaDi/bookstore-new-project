import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { login, logout } from '@/store/authSlice';

export default function Profile() {
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Обработка входа
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Your password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();

    if (data.success && data.user) {
      dispatch(login({ email: data.user.email, token: data.user.token }));
    } else {
      setError(data.message || 'Ошибка входа');
    }
    setLoading(false);
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  // Если пользователь авторизован — показываем профиль по макету
  if (isAuthenticated && user) {
    return (
      <div style={pageContainer}>
        <h1 style={pageTitle}>PROFILE</h1>

        <div style={profileLayout}>
          {/* Иллюстрация */}
          <div style={illustrationContainer}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/5983/5983379.png"
              alt="Profile illustration"
              style={illustrationStyle}
            />
          </div>

          {/* Данные пользователя */}
          <div style={userInfoContainer}>
            <div style={infoRow}>
              <p style={infoLabel}>YOUR NAME</p>
              <p style={infoValue}>John Smith</p>
            </div>
            <div style={infoRow}>
              <p style={infoLabel}>YOUR EMAIL</p>
              <p style={infoValue}>{user.email}</p>
            </div>
            <button style={editBtnStyle}>EDIT PROFILE</button>
          </div>

          {/* Блок About Me */}
          <div style={aboutMeCard}>
            <h3 style={aboutMeTitle}>ABOUT ME</h3>
            <p style={aboutMeText}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed in ante consequat, ornare nisi et, ultrices libero. Nunc nibh dolor, maximus quis auctor nec, tempor quis ipsum. Proin mollis pellentesque nulla ac varius.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Если не авторизован — показываем форму входа
  return (
    <div style={loginPageStyle}>
      <div style={loginCardStyle}>
        <h2 style={loginTitleStyle}>Log in</h2>
        <form onSubmit={handleLogin} style={loginFormStyle}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={inputStyle}
              placeholder="example@mail.com"
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={inputStyle}
              placeholder="••••••••"
            />
            {error && <p style={errorStyle}>{error}</p>}
          </div>

          <button type="submit" style={btnLogin} disabled={loading}>
            {loading ? 'Загрузка...' : 'LOG IN'}
          </button>
        </form>
      </div>
    </div>
  );
}

// Стили для авторизованного профиля (по макету)
const pageContainer = {
  maxWidth: '1200px',
  margin: '40px auto',
  padding: '0 20px',
};

const pageTitle = {
  fontSize: '28px',
  fontWeight: 700,
  marginBottom: '40px',
};

const profileLayout = {
  display: 'grid',
  gridTemplateColumns: '1fr 2fr 1fr',
  gap: '40px',
  alignItems: 'start',
};

const illustrationContainer = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const illustrationStyle = {
  width: '240px',
  height: 'auto',
};

const userInfoContainer = {
  display: 'flex',
  flexDirection: 'column' as const,
  gap: '30px',
};

const infoRow = {
  display: 'flex',
  flexDirection: 'column' as const,
  gap: '8px',
};

const infoLabel = {
  fontSize: '14px',
  fontWeight: 600,
  textTransform: 'uppercase' as const,
  margin: 0,
};

const infoValue = {
  fontSize: '24px',
  fontWeight: 700,
  margin: 0,
};

const editBtnStyle = {
  border: '1px solid #7a5af8',
  background: '#fff',
  color: '#7a5af8',
  padding: '12px 24px',
  borderRadius: '4px',
  cursor: 'pointer',
  fontWeight: 500,
};

const aboutMeCard = {
  background: '#ffe6e6',
  padding: '30px',
  borderRadius: '4px',
  boxShadow: '0 8px 16px rgba(0,0,0,0.08)',
};

const aboutMeTitle = {
  textAlign: 'center' as const,
  fontSize: '16px',
  fontWeight: 600,
  marginBottom: '20px',
};

const aboutMeText = {
  fontSize: '14px',
  lineHeight: 1.6,
  color: '#333',
};

// Стили для формы входа
const loginPageStyle = {
  maxWidth: '400px',
  margin: '60px auto',
  padding: '0 20px',
};

const loginCardStyle = {
  background: '#fff',
  padding: '32px',
  borderRadius: '8px',
  boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
};

const loginTitleStyle = {
  textAlign: 'center' as const,
  fontSize: '20px',
  fontWeight: 600,
  marginBottom: '24px',
};

const loginFormStyle = {
  display: 'flex',
  flexDirection: 'column' as const,
  gap: '20px',
};

const fieldStyle = {
  display: 'flex',
  flexDirection: 'column' as const,
  gap: '6px',
};

const labelStyle = {
  fontSize: '14px',
  fontWeight: 500,
};

const inputStyle = {
  padding: '10px 12px',
  border: '1px solid #ddd',
  borderRadius: '4px',
  fontSize: '16px',
};

const errorStyle = {
  color: '#ff3333',
  fontSize: '12px',
  margin: '4px 0 0 0',
};

const btnLogin = {
  background: '#b19cd9',
  color: '#fff',
  border: 'none',
  padding: '12px',
  borderRadius: '4px',
  fontSize: '16px',
  fontWeight: 500,
  cursor: 'pointer',
};