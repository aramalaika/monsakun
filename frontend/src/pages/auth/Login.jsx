// Halaman login. Guru yang masih pending/ditolak diarahkan ke halaman status masing-masing.
import { useState } from 'react';
import Mascot from '../../assets/Mascot.jsx';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';

const HOME = { student: '/siswa', teacher: '/guru', admin: '/admin' };

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setBusy(true);
    try {
      const me = await login(form.username, form.password);
      nav(HOME[me.role]);
    } catch (err) {
      if (err.data?.status === 'pending') return nav('/menunggu-verifikasi');
      if (err.data?.status === 'rejected') return nav('/ditolak');
      setError(err.message);
    } finally { setBusy(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-hero">
        <span className="pill">TEMAN BELAJAR ANAK CERDAS</span>
        <h1>Belajar jadi seru,<br /><em>percaya diri bertumbuh.</em></h1>
        <p>Latihan soal matematika, kumpulkan bintang di setiap petualangan belajar dan jadilah juara!</p>
        <Mascot size={170} mood="cheer" accessory="book" />
        <div className="hero-foot"><span>✓ Kelas 1–3 SD</span><span>★ Belajar sambil bermain</span></div>
      </div>
      <form className="auth-card" onSubmit={submit}>
        <span className="eyebrow">SELAMAT DATANG DI MONSAKUN</span>
        <h2>Halo, teman belajar!</h2>
        <p className="muted">Login dulu, yuk. Petualanganmu menanti!</p>
        <label>Username
          <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="Masukkan username (guru: NIP)" required />
        </label>
        <label>Kata sandi
          <div className="with-btn">
            <input type={show ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Masukkan kata sandi" required />
            <button type="button" className="link" onClick={() => setShow(!show)}>{show ? 'Sembunyi' : 'Lihat'}</button>
          </div>
        </label>
        {error && <div className="alert error" role="alert">{error}</div>}
        <button className="btn primary" disabled={busy}>{busy ? 'Memeriksa…' : 'Masuk & Mulai Belajar →'}</button>
        <p className="muted center">Belum punya akun? <Link to="/daftar">Daftar sekarang</Link></p>
      </form>
    </div>
  );
}
