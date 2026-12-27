import { useEffect, useState } from 'react';
import { api } from './api';
import './fraud.css';

type Flag = { level: 'high' | 'medium' | 'low'; title: string; detail: string };
const radius = { high: 18, medium: 31, low: 43 }; // higher risk sits nearer the centre

export default function FraudRadar({ token }: { token: string }) {
  const [flags, setFlags] = useState<Flag[] | null>(null);
  const [picked, setPicked] = useState(-1);
  const [error, setError] = useState('');

  useEffect(() => {
    api<Flag[]>('/fraud', token).then(setFlags).catch((e: Error) => setError(e.message));
  }, [token]);

  return (
    <section className="card">
      <h2>Fraud radar</h2>
      <p>These are prompts to check, not proof of wrongdoing. Higher risk sits nearer the centre.</p>
      {error && <p className="error">{error}</p>}
      {!flags && !error && <p>Scanning…</p>}

      <div className="radar" aria-hidden="true">
        {flags?.slice(0, 40).map((f, i) => (
          <i key={i} className={`blip ${f.level} ${i === picked ? 'picked' : ''}`}
            style={{
              left: `${50 + radius[f.level] * Math.cos(i * 2.4)}%`,
              top: `${50 + radius[f.level] * Math.sin(i * 2.4)}%`,
            }} />
        ))}
      </div>

      {flags?.length === 0 && <p>Nothing flagged.</p>}
      {flags?.map((f, i) => (
        <button key={i} className={`flag ${f.level}`} onClick={() => setPicked(i)}>
          <b>{f.level}: {f.title}</b>
          <span>{f.detail}</span>
        </button>
      ))}
    </section>
  );
}
