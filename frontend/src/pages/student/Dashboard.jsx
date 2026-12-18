// Beranda siswa: sapaan, statistik, rekomendasi latihan, tantangan harian, progres level.
import { Link } from 'react-router-dom';
import { api } from '../../services/api.js';
import { useFetch } from '../../hooks/useFetch.js';
import { Async, Stat } from '../../components/ui.jsx';
import Mascot from '../../assets/Mascot.jsx';

const DAY = ['M', 'S', 'S', 'R', 'K', 'J', 'S'];

export default function Dashboard() {
  const state = useFetch(api.dashboard);
  return (
    <div className="page">
      <Async state={state}>
        {(d) => {
          // 7 hari terakhir: tandai hari yang ada aktivitas
          const week = Array.from({ length: 7 }, (_, i) => {
            const day = new Date(Date.now() - (6 - i) * 86400000);
            const key = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
            return { key, label: DAY[day.getDay() === 0 ? 6 : day.getDay() - 1], on: d.active_days.includes(key) };
          });
          const ch = d.daily_challenge;
          return (
            <>
              <h1>Halo, {d.full_name.split(' ')[0]}! Siap jadi makin jago?</h1>
              <p className="muted">Yuk, lanjutkan petualangan matematikamu hari ini. • Kelas {d.grade} SD</p>

              <section className="hero-card">
                <div>
                  <small className="eyebrow">SATU LATIHAN, SATU LANGKAH MAJU</small>
                  <h2>Angka kecil, petualangan besar!</h2>
                  <p>{d.next_question ? `Rekomendasi: ${d.next_question.title}` : 'Semua latihan sudah selesai. Keren banget! 🎉'}</p>
                  {d.next_question && <Link className="btn primary sm" to={`/siswa/latihan/${d.next_question.id}`}>Mulai Latihan →</Link>}
                </div>
                <Mascot size={150} mood="cheer" accessory="trophy" />
              </section>

              <div className="stats">
                <Stat tone="pink" value={d.done} label="Latihan selesai" />
                <Stat tone="mint" value={`${d.avg_score}%`} label="Rata-rata nilai" />
                <Stat tone="yellow" value={`${d.streak_days} hari`} label="Belajar beruntun" />
                <Stat tone="purple" value={`${d.total_points}`} label="Poin" />
              </div>

              <div className="two-col">
                <section className="panel">
                  <h3>Progres level</h3>
                  {d.levels.map((l) => (
                    <div key={l.level_id} className="prog-row">
                      <div className="row-between"><b>{l.unlocked ? '' : '🔒 '}Level {l.level_id} • {l.name}</b><small>{l.completed}/{l.total}</small></div>
                      <div className="progress"><i style={{ width: `${l.total ? (l.completed / l.total) * 100 : 0}%` }} /></div>
                    </div>
                  ))}
                  <Link to="/siswa/progres" className="back">Lihat semua progres →</Link>
                </section>

                <section className="panel yellow">
                  <small className="eyebrow">MISI HARI INI</small>
                  <h3>Tantangan {ch.target} soal</h3>
                  <p className="muted">Jawab {ch.target} soal berbeda dengan benar hari ini.</p>
                  <div className="progress"><i style={{ width: `${(ch.done / ch.target) * 100}%` }} /></div>
                  <small>{ch.done} dari {ch.target} soal</small>
                  <p className="muted">{ch.claimed ? `✅ Hadiah hari ini sudah diambil (+${ch.bonus_points} poin, +${ch.bonus_stars} bintang)` : `Hadiah: +${ch.bonus_points} poin & +${ch.bonus_stars} bintang`}</p>
                  <div className="week">{week.map((w) => <span key={w.key} className={w.on ? 'on' : ''}>{w.on ? '✓' : ''}<small>{w.label}</small></span>)}</div>
                </section>
              </div>
            </>
          );
        }}
      </Async>
    </div>
  );
}
