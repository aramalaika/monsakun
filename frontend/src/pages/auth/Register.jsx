// Registrasi siswa (langsung aktif) dan guru (nunggu persetujuan admin)
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../services/api.js';

export default function Register() {
  const nav = useNavigate();
  const [mode, setMode] = useState('student');
  const [f, setF] = useState({ full_name: '', username: '', nip: '', email: '', grade: '1', password: '', confirm_password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setBusy(true);
    try {
      // validasi dasar di frontend (backend tetap memvalidasi ulang)
      if (f.password.length < 6) throw new Error('Kata sandi minimal 6 karakter.');
      if (f.password !== f.confirm_password) throw new Error('Konfirmasi kata sandi tidak sama.');
      if (mode === 'student') {
        await api.registerStudent({ ...f, grade: Number(f.grade) });
        nav('/login');
      } else {
        if (!/^\d{8,20}$/.test(f.nip)) throw new Error('NIP harus 8-20 digit angka.');
        await api.registerTeacher(f);
        nav('/menunggu-verifikasi');
      }
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  };

  return (
    <div className="auth-page single">
      <form className="auth-card" onSubmit={submit}>
        <h2>Buat akun Monsakun</h2>
        <div className="tabs">
          <button type="button" className={mode === 'student' ? 'on' : ''} onClick={() => setMode('student')}>Siswa</button>
          <button type="button" className={mode === 'teacher' ? 'on' : ''} onClick={() => setMode('teacher')}>Guru</button>
        </div>
        <label>Nama lengkap<input value={f.full_name} onChange={set('full_name')} required /></label>
        {mode === 'student' ? (
          <>
            <label>Username<input value={f.username} onChange={set('username')} required /></label>
            <label>Kelas
              <select value={f.grade} onChange={set('grade')}>
                <option value="1">Kelas 1 SD</option><option value="2">Kelas 2 SD</option><option value="3">Kelas 3 SD</option>
              </select>
            </label>
          </>
        ) : (
          <>
            <label>NIP (dipakai sebagai username)<input value={f.nip} onChange={set('nip')} inputMode="numeric" required /></label>
            <label>Email<input type="email" value={f.email} onChange={set('email')} required /></label>
          </>
        )}
        <label>Kata sandi<input type="password" value={f.password} onChange={set('password')} required /></label>
        <label>Konfirmasi kata sandi<input type="password" value={f.confirm_password} onChange={set('confirm_password')} required /></label>
        {error && <div className="alert error" role="alert">{error}</div>}
        <button className="btn primary" disabled={busy}>{busy ? 'Mengirim…' : 'Daftar'}</button>
        <p className="muted center">Sudah punya akun? <Link to="/login">Masuk</Link></p>
      </form>
    </div>
  );
}
