// Kerangka dashboard guru & admin (lebih rapi/profesional, tetap warna Monsakun)
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

const MENU = {
  teacher: [
    ['/guru', '🏠', 'Dashboard', true],
    ['/guru/soal', '📘', 'Bank Soal'],
    ['/guru/siswa', '👧', 'Daftar Siswa'],
    ['/guru/hasil', '📝', 'Hasil Pengerjaan'],
    ['/guru/profil', '🙂', 'Profil'],
  ],
  admin: [
    ['/admin', '🏠', 'Dashboard', true],
    ['/admin/pengguna', '👥', 'Pengguna'],
    ['/admin/verifikasi', '✅', 'Verifikasi Guru'],
    ['/admin/soal', '📘', 'Bank Soal'],
    ['/admin/kategori', '🏷️', 'Kategori'],
    ['/admin/kelas', '🏫', 'Manajemen Kelas'],
    ['/admin/level', '🎚️', 'Manajemen Level'],
    ['/admin/laporan', '📊', 'Laporan'],
    ['/admin/log', '🕑', 'Riwayat Aktivitas'],
    ['/admin/profil', '🙂', 'Profil'],
  ],
};

export default function StaffLayout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <div className="shell staff">
      <aside className="sidebar">
        <div className="logo">monsakun</div>
        <small className="muted role-tag">{user.role === 'admin' ? 'Panel Admin' : 'Panel Guru'}</small>
        <nav>
          {MENU[user.role].map(([to, icon, label, end]) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
              <span>{icon}</span>{label}
            </NavLink>
          ))}
        </nav>
        <button className="nav-item logout" onClick={() => { logout(); nav('/login'); }}>↩ Keluar</button>
      </aside>
      <main className="main">
        <header className="topbar">
          <div className="who"><strong>{user.full_name}</strong><small>{user.role === 'admin' ? 'Administrator' : `Guru • NIP ${user.username}`}</small></div>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
