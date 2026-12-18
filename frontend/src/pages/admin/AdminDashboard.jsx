// Dashboard admin: angka-angka utama, grafik aktivitas, dan log terbaru
import { Link } from 'react-router-dom';
import { api } from '../../services/api.js';
import { useFetch } from '../../hooks/useFetch.js';
import { Async, Stat, fmtDateTime } from '../../components/ui.jsx';
import BarChart from '../../components/BarChart.jsx';

export default function AdminDashboard() {
  const state = useFetch(api.adminDashboard);
  return (
    <div className="page wide">
      <h1>Dashboard Admin</h1>
      <Async state={state}>
        {(d) => (
          <>
            <div className="stats five">
              <Stat tone="pink" value={d.students} label="Siswa terdaftar" />
              <Stat tone="mint" value={d.teachers} label="Guru terdaftar" />
              <Stat tone="yellow" value={d.pending_teachers} label="Guru menunggu verifikasi" />
              <Stat tone="purple" value={d.questions} label="Soal di bank soal" />
              <Stat tone="pink" value={d.attempts} label={`Pengerjaan • rata-rata ${d.avg_score}`} />
            </div>
            {d.pending_teachers > 0 && (
              <div className="alert warn">⏳ Ada {d.pending_teachers} guru menunggu verifikasi. <Link to="/admin/verifikasi">Periksa sekarang →</Link></div>
            )}
            <div className="two-col">
              <section className="panel"><h3>Aktivitas siswa 7 hari terakhir</h3><BarChart data={d.chart} /></section>
              <section className="panel">
                <h3>Aktivitas terbaru</h3>
                {d.recent.map((r) => (
                  <div key={r.id} className="row-between prog-row"><span><b>{r.full_name || 'Sistem'}</b> • {r.action}</span><small>{fmtDateTime(r.created_at)}</small></div>
                ))}
                <Link to="/admin/log" className="back">Lihat semua →</Link>
              </section>
            </div>
          </>
        )}
      </Async>
    </div>
  );
}
