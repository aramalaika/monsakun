// Dashboard guru: ringkasan soal buatannya dan aktivitas siswa
import { Link } from 'react-router-dom';
import { api } from '../../services/api.js';
import { useFetch } from '../../hooks/useFetch.js';
import { Async, Empty, LEVEL_NAMES, Stat, fmtDateTime } from '../../components/ui.jsx';

export default function TeacherDashboard() {
  const state = useFetch(api.teacherDashboard);
  return (
    <div className="page wide">
      <div className="row-between"><h1>Dashboard Guru</h1><Link className="btn primary" to="/guru/soal/baru">+ Tambah soal</Link></div>
      <Async state={state}>
        {(d) => (
          <>
            <div className="stats">
              <Stat tone="pink" value={d.total_questions} label="Soal dibuat" />
              <Stat tone="mint" value={d.students} label="Siswa mengerjakan" />
              <Stat tone="yellow" value={`${d.success_rate}%`} label="Tingkat keberhasilan" />
              <Stat tone="purple" value={d.avg_score} label="Rata-rata nilai" />
            </div>
            <div className="two-col">
              <section className="panel">
                <h3>Soal per level</h3>
                {[1, 2, 3].map((l) => (
                  <div key={l} className="row-between prog-row"><span>Level {l} • {LEVEL_NAMES[l]}</span><b>{d.levels[l]}</b></div>
                ))}
              </section>
              <section className="panel">
                <h3>Aktivitas terbaru</h3>
                {d.recent.length === 0 ? <Empty>Belum ada aktivitas.</Empty> : d.recent.map((r) => (
                  <div key={r.id} className="row-between prog-row">
                    <span><b>{r.student}</b> • {r.title}</span>
                    <small>{r.is_correct ? '✅' : '❌'} {r.score} • {fmtDateTime(r.created_at)}</small>
                  </div>
                ))}
              </section>
            </div>
          </>
        )}
      </Async>
    </div>
  );
}
