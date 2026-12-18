// Kerangka halaman siswa: sidebar + topbar
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

const links = [
  ['/siswa', '🏠', 'Beranda', true],
  ['/siswa/bank-soal', '📘', 'Bank Soal'],
  ['/siswa/progres', '📈', 'Progres Belajar'],
  ['/siswa/riwayat', '🕑', 'Riwayat Belajar'],
  ['/siswa/reward', '🏅', 'Reward'],
  ['/siswa/profil', '🙂', 'Profil'],
];

export default function StudentLayout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="logo">monsakun</div>
        <nav>
          {links.map(([to, icon, label, end]) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
              <span>{icon}</span>{label}
            </NavLink>
          ))}
        </nav>
        <div className="tip-card"><strong>Sedikit demi sedikit, makin jago!</strong><small>Luangkan 10 menit untuk belajar hari ini.</small></div>
        <button className="nav-item logout" onClick={() => { logout(); nav('/login'); }}>↩ Keluar</button>
      </aside>
      <main className="main">
        <header className="topbar">
          <span className="chip star">⭐ {user.total_stars} bintang</span>
          <div className="who"><strong>{user.full_name}</strong><small>Petualang • Kelas {user.grade} SD</small></div>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
