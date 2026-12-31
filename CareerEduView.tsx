import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { JOBS } from '../data/careers';
import { MAJORS } from '../data/education';
import { CareerCategory, FameCareer, GameState } from '../types/game';
import { isEligibleForJob } from '../engine/careerSystem';
import { formatRp } from '../engine/utils';

interface Props {
  state: GameState;
  onStudyHarder: () => void;
  onDropOut: () => void;
  onEnrollUni: (majorId: string, abroad: boolean, scholarship: boolean) => void;
  onApplyJob: (jobId: string, negotiationPct: number) => void;
  onWorkHarder: () => void;
  onPromote: () => void;
  onResign: () => void;
  onRetire: () => void;
  onRunPolitics: () => void;
  onSetFame: (career: FameCareer) => void;
}

const CATEGORIES: CareerCategory[] = [
  'Medis', 'Hukum', 'Pendidikan', 'Teknologi', 'Bisnis', 'Pemerintahan',
  'Militer', 'Kepolisian', 'Hiburan', 'Olahraga', 'Transportasi', 'Umum', 'Kriminal',
];

export const CareerEduView: React.FC<Props> = (props) => {
  const { state } = props;
  const c = state.character;
  const [subTab, setSubTab] = useState<'karier' | 'pendidikan' | 'politik'>('karier');
  const [jobCat, setJobCat] = useState<CareerCategory>('Teknologi');
  const [abroad, setAbroad] = useState(false);
  const [scholarship, setScholarship] = useState(true);

  const filteredJobs = JOBS.filter((j) => j.category === jobCat);

  return (
    <div>
      <div className="tabs-row">
        <button className={`tab-chip ${subTab === 'karier' ? 'active' : ''}`} onClick={() => setSubTab('karier')}>
          Pekerjaan ({JOBS.length})
        </button>
        <button className={`tab-chip ${subTab === 'pendidikan' ? 'active' : ''}`} onClick={() => setSubTab('pendidikan')}>
          Pendidikan ({MAJORS.length})
        </button>
        <button className={`tab-chip ${subTab === 'politik' ? 'active' : ''}`} onClick={() => setSubTab('politik')}>
          Politik & Ketenaran
        </button>
      </div>

      {subTab === 'pendidikan' && (
        <div>
          <div className="card">
            <div className="card-header">
              <span>Status Pendidikan</span>
              <span className="row-badge blue">{c.highestEducation}</span>
            </div>
            {c.education ? (
              <div>
                <div className="row-title">{c.education.schoolName} ({c.education.level})</div>
                <div className="row-sub">
                  {c.education.majorName ? `Jurusan ${c.education.majorName} • ` : ''}
                  Nilai: {c.education.grade}/100 • Tahun {c.education.yearsInLevel + 1}/{c.education.totalYears}
                  {c.education.scholarship ? ' • Beasiswa' : ''}
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                  <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={props.onStudyHarder}>
                    Belajar Lebih Giat
                  </button>
                  {c.age >= 15 && (
                    <button className="btn btn-danger btn-sm" onClick={props.onDropOut}>
                      Putus Sekolah
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="row-sub">
                Tidak sedang menempuh pendidikan aktif. {c.completedMajorName ? `Lulusan ${c.completedMajorName}.` : ''}
              </div>
            )}
          </div>

          {!c.education && (c.highestEducation === 'SMA' || c.highestEducation === 'SMK' || c.highestEducation === 'Lulus S1') && (
            <div>
              <div className="card" style={{ display: 'flex', gap: 14, fontSize: 12.5 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <input type="checkbox" checked={scholarship} onChange={(e) => setScholarship(e.target.checked)} />
                  Ajukan Beasiswa
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <input type="checkbox" checked={abroad} onChange={(e) => setAbroad(e.target.checked)} />
                  Kuliah Luar Negeri
                </label>
              </div>
              <div className="list-group">
                <div className="list-group-header">Pilih Jurusan Universitas</div>
                {MAJORS.map((m) => (
                  <button key={m.id} className="list-row" onClick={() => props.onEnrollUni(m.id, abroad, scholarship)}>
                    <div>
                      <div className="row-title">{m.name}</div>
                      <div className="row-sub">{m.faculty} • Cerdas ≥ {m.requiredSmarts - 10} • {formatRp(m.tuitionPerYear)}/thn</div>
                    </div>
                    <ChevronRight size={16} color="#8f9bb3" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {subTab === 'karier' && (
        <div>
          {c.career && (
            <div className="card">
              <div className="card-header">
                <span>Pekerjaan Aktif</span>
                <span className="row-badge green">{formatRp(c.career.salary)}/thn</span>
              </div>
              <div className="row-title">{c.career.title}</div>
              <div className="row-sub">
                Atasan: {c.career.bossName} • Kinerja: {c.career.performance}% • Masa kerja: {c.career.yearsInRole} thn
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 10 }}>
                <button className="btn btn-primary btn-sm" onClick={props.onWorkHarder}>Kerja Lebih Keras</button>
                <button className="btn btn-blue btn-sm" onClick={props.onPromote}>Minta Promosi</button>
                <button className="btn btn-secondary btn-sm" onClick={props.onRetire}>Pensiun</button>
                <button className="btn btn-danger btn-sm" onClick={props.onResign}>Resign</button>
              </div>
            </div>
          )}

          <div className="tabs-row">
            {CATEGORIES.map((cat) => (
              <button key={cat} className={`tab-chip ${jobCat === cat ? 'active' : ''}`} onClick={() => setJobCat(cat)}>
                {cat}
              </button>
            ))}
          </div>

          <div className="list-group">
            <div className="list-group-header">Lowongan Kategori {jobCat}</div>
            {filteredJobs.map((job) => {
              const elig = isEligibleForJob(c, job);
              return (
                <button
                  key={job.id}
                  className="list-row"
                  onClick={() => props.onApplyJob(job.id, 0)}
                >
                  <div>
                    <div className="row-title">{job.title}</div>
                    <div className="row-sub">
                      {formatRp(job.baseSalary)}/thn • {job.workHours} jam/mgg •{' '}
                      {elig.ok ? 'Memenuhi syarat' : elig.reason}
                    </div>
                  </div>
                  <span className={`row-badge ${elig.ok ? 'green' : 'rose'}`}>
                    {elig.ok ? 'Lamar' : 'Terkunci'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {subTab === 'politik' && (
        <div>
          <div className="card">
            <div className="card-header">
              <span>Karier Politik</span>
              <span className="row-badge amber">{c.politics.rank}</span>
            </div>
            <div className="row-sub">
              Partai: {c.politics.party} • Elektabilitas: {c.politics.approval}% • Menang pemilu: {c.counters.electionsWon}x
            </div>
            <button className="btn btn-primary btn-block" style={{ marginTop: 10 }} onClick={props.onRunPolitics}>
              Maju ke Jenjang Politik Berikutnya
            </button>
          </div>

          <div className="card">
            <div className="card-header">
              <span>Ketenaran & Media</span>
              <span className="row-badge blue">{c.fame.popularity}%</span>
            </div>
            <div className="row-sub">
              Status: {c.fame.career} • Pengikut: {c.fame.followers.toLocaleString('id-ID')} • Penggemar: {c.fame.fans.toLocaleString('id-ID')}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
              {(['Aktor', 'Penyanyi', 'Atlet', 'Influencer', 'Pengusaha Terkenal', 'Tokoh Masyarakat'] as FameCareer[]).map((fc) => (
                <button key={fc} className="btn btn-secondary btn-sm" onClick={() => props.onSetFame(fc)}>
                  {fc}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
