// CLIENT ISLAND — componente React hidratado en el browser
//
// Por qué aplica la arquitectura de islas aquí:
// - Necesita APIs del browser: setTimeout, estado reactivo con useState
// - El timer solo tiene sentido ejecutándose en el cliente
// - Con `client:visible`, Astro NO carga el JS hasta que el usuario
//   hace scroll y el componente entra en el viewport (Intersection Observer)
// - El resto de la página sigue siendo HTML estático; solo este widget carga JS
//
// Uso en una página:
//   <ReadingTimer client:visible />            ← hidrata al entrar en viewport
//   <ReadingTimer client:load />               ← hidrata inmediatamente al cargar
//   <ReadingTimer client:idle />               ← hidrata cuando el browser está idle

import { useEffect, useRef, useState } from 'react';

type Status = 'idle' | 'running' | 'paused';

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function ReadingTimer() {
  const [status, setStatus] = useState<Status>('idle');
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (status === 'running') {
      intervalRef.current = setInterval(() => setElapsed((s) => s + 1), 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [status]);

  function toggle() {
    setStatus((s) => (s === 'running' ? 'paused' : 'running'));
  }

  function reset() {
    setStatus('idle');
    setElapsed(0);
  }

  const statusColor =
    status === 'running'
      ? 'bg-indigo-500'
      : status === 'paused'
        ? 'bg-amber-400'
        : 'bg-gray-300';

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 space-y-4 shadow-sm">
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${statusColor} transition-colors`}></span>
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
          Client Island — timer de lectura
        </p>
      </div>

      <p className="text-5xl font-mono font-bold text-center text-gray-900 tabular-nums">
        {formatTime(elapsed)}
      </p>

      <div className="flex gap-3">
        <button
          onClick={toggle}
          className="flex-1 rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 active:scale-95"
        >
          {status === 'running' ? 'Pausar' : 'Iniciar'}
        </button>
        <button
          onClick={reset}
          disabled={elapsed === 0}
          className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-500 transition hover:bg-gray-50 disabled:opacity-30"
        >
          Reset
        </button>
      </div>

      <p className="text-[11px] text-gray-300 italic text-center">
        Hidratado en el browser · JS cargado solo para este widget
      </p>
    </div>
  );
}
