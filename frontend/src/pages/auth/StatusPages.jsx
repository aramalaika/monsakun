// Halaman status: guru menunggu verifikasi, ditolak, dan akses ditolak
import { Link } from 'react-router-dom';
import Mascot from '../../assets/Mascot.jsx';

const Card = ({ emoji, mood = 'happy', title, children }) => (
  <div className="auth-page single">
    <div className="auth-card center">
      <Mascot size={110} mood={mood} /><div className="big-emoji">{emoji}</div>
      <h2>{title}</h2>
      <p className="muted">{children}</p>
      <Link className="btn primary" to="/login">Kembali ke Login</Link>
    </div>
  </div>
);

export const PendingTeacher = () => (
  <Card emoji="⏳" title="Menunggu verifikasi">Pendaftaranmu sudah kami terima. Admin akan memeriksa datamu. Kamu bisa login setelah disetujui.</Card>
);
export const RejectedTeacher = () => (
  <Card emoji="😔" mood="oops" title="Pendaftaran ditolak">Maaf, pendaftaran gurumu belum disetujui admin. Hubungi admin sekolah untuk informasi lebih lanjut.</Card>
);
export const Forbidden = () => (
  <Card emoji="🚫" mood="oops" title="Akses ditolak">Kamu tidak punya izin untuk membuka halaman ini.</Card>
);
export const NotFound = () => (
  <Card emoji="🔎" mood="oops" title="Halaman tidak ditemukan">Alamat yang kamu buka tidak ada. Mungkin salah ketik atau halamannya sudah dipindah.</Card>
);
