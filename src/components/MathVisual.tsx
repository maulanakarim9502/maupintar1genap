import React from 'react';
import type { MathVisualBlock } from '../types/curriculum';

interface MathVisualProps {
  visual: MathVisualBlock;
  forPrint?: boolean;
}

export const MathVisual: React.FC<MathVisualProps> = ({ visual, forPrint = false }) => {
  const maxVal = Math.max(...visual.items.map((i) => i.nilai), 1);

  return (
    <figure
      className={
        forPrint
          ? 'border border-black p-3 my-2 bg-white print-avoid-break'
          : 'rounded-lg border-2 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 p-4 sm:p-5 my-4'
      }
    >
      <div className={forPrint ? 'font-bold text-[10.5pt] mb-2' : 'font-extrabold text-base sm:text-lg mb-3 text-slate-900 dark:text-white'}>
        {visual.judul}
      </div>

      <div className="space-y-3">
        {visual.items.map((item, idx) => {
          const tens = Math.floor(item.nilai / 10);
          const ones = item.nilai % 10;

          if (visual.jenis === 'hitung' || visual.jenis === 'nilai-tempat') {
            return (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm font-bold">
                  <span>{item.label}</span>
                  <span className="font-mono-num">{item.nilai}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {Array.from({ length: tens }).map((_, tIdx) => (
                    <div
                      key={`t-${tIdx}`}
                      className="inline-flex border-2 border-slate-800 dark:border-slate-200 rounded-sm overflow-hidden"
                      title="1 puluhan (10 balok)"
                    >
                      {Array.from({ length: 10 }).map((_, bIdx) => (
                        <span
                          key={bIdx}
                          className="w-4 h-6 sm:w-5 sm:h-7 border-r border-slate-800/40 last:border-r-0"
                          style={{
                            backgroundColor: forPrint ? '#cbd5e1' : item.warna || '#16a34a',
                          }}
                        />
                      ))}
                    </div>
                  ))}
                  {ones > 0 && (
                    <div className="inline-flex flex-wrap gap-1" title={`${ones} satuan`}>
                      {Array.from({ length: ones }).map((_, oIdx) => (
                        <span
                          key={`o-${oIdx}`}
                          className="w-4 h-6 sm:w-5 sm:h-7 border-2 border-slate-800 dark:border-slate-200 rounded-sm"
                          style={{
                            backgroundColor: forPrint ? '#f8fafc' : '#fbbf24',
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          }

          if (visual.jenis === 'ukur') {
            const pct = Math.round((item.nilai / maxVal) * 100);
            return (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-sm font-bold">
                  <span>{item.label}</span>
                  <span className="font-mono-num">{item.nilai} satuan</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-7 rounded-sm border border-slate-600 overflow-hidden">
                  <div
                    className="h-full flex items-center justify-end pr-2 text-xs font-extrabold font-mono-num"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: forPrint ? '#cbd5e1' : item.warna || '#0284c7',
                      color: forPrint ? '#000' : '#fff',
                    }}
                  >
                    {item.nilai}
                  </div>
                </div>
              </div>
            );
          }

          // diagram gambar (piktogram presisi 1 kotak = 1 benda)
          return (
            <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
              <div className="w-28 text-sm font-bold shrink-0">{item.label}</div>
              <div className="flex flex-wrap items-center gap-1 flex-1">
                {Array.from({ length: item.nilai }).map((_, cIdx) => (
                  <span
                    key={cIdx}
                    className="w-6 h-6 inline-flex items-center justify-center text-[11px] font-bold border border-slate-900 rounded-sm font-mono-num"
                    style={{
                      backgroundColor: forPrint ? '#e2e8f0' : item.warna || '#0284c7',
                      color: forPrint ? '#000' : '#fff',
                    }}
                  >
                    {cIdx + 1}
                  </span>
                ))}
              </div>
              <div className="text-sm font-extrabold font-mono-num shrink-0">= {item.nilai}</div>
            </div>
          );
        })}
      </div>

      <figcaption className={forPrint ? 'text-[9pt] italic mt-2 text-black' : 'text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 italic'}>
        {visual.keterangan}
      </figcaption>
    </figure>
  );
};
