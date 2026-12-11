import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  FileText,
  HelpCircle,
  Lightbulb,
  Lock,
  Printer,
  ShieldAlert,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import type {
  AppSettings,
  BabIndexItem,
  MapelIndexItem,
  SubBabData,
  SubBabProgress,
} from '../types/curriculum';
import { loadSubBabByPath } from '../data/loader';
import { MathVisual } from './MathVisual';
import { playBlockSfx, speakMauPintar } from '../utils/audio';
import { NAMA_PEMANDU } from '../config';

type ChapterTab = 'materi' | 'pg' | 'uraian' | 'cetak';

interface MateriViewProps {
  mapel: MapelIndexItem;
  bab: BabIndexItem;
  initialSubBabNo?: number;
  settings: AppSettings;
  progressMap: Record<string, SubBabProgress>;
  isTeacherAuthenticated: boolean;
  onBack: () => void;
  onMarkRead: (subBabId: string) => void;
  onStartExam: (subBabData: SubBabData) => void;
  onRequestTeacherAuth: (afterAction: () => void, title?: string, subtitle?: string) => void;
  onOpenPrintForSubBab: (mapelId: string, babNo: number, subBabId: string, mode?: 'materi' | 'pg' | 'uraian' | 'paket') => void;
}

export const MateriView: React.FC<MateriViewProps> = ({
  mapel,
  bab,
  initialSubBabNo = 1,
  settings,
  progressMap,
  isTeacherAuthenticated,
  onBack,
  onMarkRead,
  onStartExam,
  onRequestTeacherAuth,
  onOpenPrintForSubBab,
}) => {
  const [activeSubNo, setActiveSubNo] = useState(initialSubBabNo);
  const [activeTab, setActiveTab] = useState<ChapterTab>('materi');
  const [subData, setSubData] = useState<SubBabData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showUraianKeys, setShowUraianKeys] = useState(false);

  const currentSubIndex = bab.subBab.find((s) => s.subBabNo === activeSubNo) || bab.subBab[0];

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    loadSubBabByPath(currentSubIndex.file)
      .then((data) => {
        if (cancelled) return;
        setSubData(data);
        setLoading(false);
        onMarkRead(data.id);
        speakMauPintar(data.naskahSuara.pengantar, {
          enabled: settings.voiceEnabled,
          rate: settings.voiceRate,
          emotion: data.naskahSuara.emosi,
        });
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [currentSubIndex.file]);

  const textSizeClass =
    settings.fontSize === 'sangat-besar'
      ? 'text-[21px] sm:text-[23px] leading-relaxed'
      : settings.fontSize === 'besar'
      ? 'text-[18px] sm:text-[20px] leading-relaxed'
      : 'text-[16px] sm:text-[17px] leading-relaxed';

  const handleReadPart = (text: string, emotion = 'ceria') => {
    playBlockSfx('click', settings.sfxEnabled);
    speakMauPintar(text, {
      enabled: true,
      rate: settings.voiceRate,
      emotion,
    });
  };

  const handleTabClick = (tab: ChapterTab) => {
    playBlockSfx('click', settings.sfxEnabled);
    if (tab === 'cetak' && !isTeacherAuthenticated) {
      onRequestTeacherAuth(
        () => {
          setActiveTab('cetak');
        },
        'Kunci Tempat Cetak',
        'Menu cetak materi dan soal hanya boleh dibuka oleh Guru.'
      );
      return;
    }
    setActiveTab(tab);
  };

  const handleToggleKeys = () => {
    playBlockSfx('click', settings.sfxEnabled);
    if (!isTeacherAuthenticated) {
      onRequestTeacherAuth(
        () => setShowUraianKeys(true),
        'Kunci Jawaban Guru',
        'Masukkan sandi guru untuk melihat kunci jawaban dan pedoman skor uraian.'
      );
      return;
    }
    setShowUraianKeys((v) => !v);
  };

  const subProg = progressMap[currentSubIndex.id];

  return (
    <div className="max-w-5xl mx-auto px-4 py-5 pb-32 space-y-5">
      {/* Top chapter navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            playBlockSfx('click', settings.sfxEnabled);
            onBack();
          }}
          className="block-btn px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-bold text-sm flex items-center gap-2 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          Daftar Bab {mapel.namaPendek}
        </button>

        <div className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
          <span>Skor terbaik: {subProg?.skorTerbaik ?? 0}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-0.5 text-amber-500">
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`w-4 h-4 ${
                  (subProg?.bintang ?? 0) >= n ? 'fill-amber-400 text-amber-500' : 'text-slate-400'
                }`}
              />
            ))}
          </span>
        </div>
      </div>

      {/* Chapter Banner */}
      <div
        className="block-panel p-5 sm:p-6 text-white"
        style={{ backgroundColor: mapel.warna }}
      >
        <div className="text-xs sm:text-sm font-bold opacity-90">
          {mapel.nama} · Bab {bab.babNo} · {bab.halamanBuku}
        </div>
        <h1 className="font-pixel text-lg sm:text-2xl mt-1 leading-snug text-balance">
          {bab.judul}
        </h1>
        <p className="text-sm sm:text-base mt-2 opacity-95 max-w-3xl">{bab.cp}</p>
      </div>

      {/* Hotbar Sub Bab Selector (ala game sandbox inventory hotbar) */}
      <div className="block-panel bg-slate-800 dark:bg-slate-950 p-2 flex items-center gap-2 overflow-x-auto">
        <span className="text-xs font-pixel text-amber-300 px-2 shrink-0">SUB BAB:</span>
        {bab.subBab.map((s) => {
          const active = s.subBabNo === activeSubNo;
          const p = progressMap[s.id];
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                playBlockSfx('click', settings.sfxEnabled);
                setActiveSubNo(s.subBabNo);
                setShowUraianKeys(false);
              }}
              className={`min-h-[44px] px-3.5 py-2 rounded border-2 text-left text-sm font-extrabold transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                active
                  ? 'bg-amber-400 border-white text-slate-950 shadow-inner'
                  : 'bg-slate-700 border-slate-600 text-slate-100 hover:bg-slate-600'
              }`}
            >
              <span className="font-mono-num">
                {bab.babNo}.{s.subBabNo}
              </span>
              <span>{s.judul}</span>
              {p && p.bintang > 0 && (
                <span className="text-xs font-mono-num">({p.bintang}★)</span>
              )}
            </button>
          );
        })}
      </div>

      {/* 4 Main Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <button
          type="button"
          onClick={() => handleTabClick('materi')}
          className={`block-btn min-h-[48px] px-3 py-2.5 font-extrabold text-sm flex items-center justify-center gap-2 whitespace-nowrap ${
            activeTab === 'materi'
              ? 'bg-emerald-600 text-white'
              : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100'
          }`}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          Materi
        </button>

        <button
          type="button"
          onClick={() => handleTabClick('pg')}
          className={`block-btn min-h-[48px] px-3 py-2.5 font-extrabold text-sm flex items-center justify-center gap-2 whitespace-nowrap ${
            activeTab === 'pg'
              ? 'bg-red-600 text-white'
              : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100'
          }`}
        >
          <ShieldAlert className="w-4 h-4 shrink-0" />
          Ujian PG (20)
        </button>

        <button
          type="button"
          onClick={() => handleTabClick('uraian')}
          className={`block-btn min-h-[48px] px-3 py-2.5 font-extrabold text-sm flex items-center justify-center gap-2 whitespace-nowrap ${
            activeTab === 'uraian'
              ? 'bg-sky-600 text-white'
              : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100'
          }`}
        >
          <FileText className="w-4 h-4 shrink-0" />
          Uraian (10)
        </button>

        <button
          type="button"
          onClick={() => handleTabClick('cetak')}
          className={`block-btn min-h-[48px] px-3 py-2.5 font-extrabold text-sm flex items-center justify-center gap-2 whitespace-nowrap ${
            activeTab === 'cetak'
              ? 'bg-amber-500 text-slate-950'
              : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100'
          }`}
        >
          {isTeacherAuthenticated ? (
            <Printer className="w-4 h-4 shrink-0" />
          ) : (
            <Lock className="w-4 h-4 shrink-0" />
          )}
          Cetak (Guru)
        </button>
      </div>

      {/* Content Paper Board */}
      {loading || !subData ? (
        <div className="block-panel bg-white dark:bg-slate-900 p-10 text-center text-slate-600 dark:text-slate-300 font-bold">
          Memuat materi sub bab...
        </div>
      ) : activeTab === 'materi' ? (
        <article className="block-panel bg-white dark:bg-slate-900 p-5 sm:p-8 space-y-7 text-slate-900 dark:text-slate-100">
          {/* Sub bab header + Read Full Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <div className="text-sm font-bold text-slate-500 dark:text-slate-400">
                Sub Bab {subData.babNo}.{subData.subBabNo}
              </div>
              <h2 className="font-pixel text-lg sm:text-2xl text-slate-900 dark:text-white mt-0.5">
                {subData.subBabJudul}
              </h2>
            </div>
            <button
              type="button"
              onClick={() =>
                handleReadPart(
                  `Pengertian ${subData.subBabJudul}. ${subData.pengertian} Contohnya: ${subData.contoh.join(
                    ' '
                  )} Sekarang ayo hafalkan poin inti: ${subData.hafalkan.join(' ')}`,
                  'ceria'
                )
              }
              className="block-btn px-4 py-2.5 bg-amber-400 text-slate-950 font-extrabold text-sm flex items-center gap-2 self-start sm:self-auto whitespace-nowrap"
            >
              <Volume2 className="w-4 h-4" />
              Bacakan Materi
            </button>
          </div>

          {/* Identitas Modul Pendamping (Gaya Sigap Belajar / SIBER) */}
          <section className="rounded-lg border-2 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2">
            <div className="text-xs font-extrabold uppercase tracking-wide text-slate-600 dark:text-slate-300">
              Identitas Modul Pendamping Siswa (Ala Sigap Belajar / SIBER · {mapel.namaPendek})
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="p-2.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Capaian Pembelajaran (CP Fase A)
                </div>
                <div className="font-semibold text-slate-800 dark:text-slate-100 mt-0.5">
                  {subData.cp[0]}
                </div>
              </div>
              <div className="p-2.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Tujuan Pembelajaran (TP / ATP) &amp; Sumber Buku
                </div>
                <div className="font-semibold text-slate-800 dark:text-slate-100 mt-0.5">
                  {subData.atp[0]}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Acuan: {subData.sumber[0]?.judul}
                </div>
              </div>
            </div>
          </section>

          {/* Peta Bab singkat */}
          <section className="overflow-x-auto">
            <h3 className="text-sm font-extrabold text-slate-600 dark:text-slate-300 mb-2">
              Peta Tujuan Pembelajaran (ATP)
            </h3>
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800">
                  <th className="border border-slate-300 dark:border-slate-700 p-2 text-left">Sub Bab</th>
                  <th className="border border-slate-300 dark:border-slate-700 p-2 text-left">Tujuan Pembelajaran</th>
                </tr>
              </thead>
              <tbody>
                {bab.subBab.map((s) => (
                  <tr
                    key={s.id}
                    className={
                      s.subBabNo === subData.subBabNo
                        ? 'bg-emerald-50 dark:bg-emerald-950/30 font-semibold'
                        : ''
                    }
                  >
                    <td className="border border-slate-300 dark:border-slate-700 p-2 whitespace-nowrap">
                      {bab.babNo}.{s.subBabNo} {s.judul}
                    </td>
                    <td className="border border-slate-300 dark:border-slate-700 p-2">{s.atp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* Pertanyaan Pemantik */}
          <section className="rounded-lg border-2 border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/30 p-5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-extrabold text-base sm:text-lg text-sky-900 dark:text-sky-200 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 shrink-0" />
                Pertanyaan Pemantik
              </h3>
              <button
                type="button"
                onClick={() => handleReadPart(subData.pertanyaanPemantik.join(' '), 'ceria')}
                className="text-xs font-bold text-sky-800 dark:text-sky-300 hover:underline flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" /> Dengar
              </button>
            </div>
            <ul className={`list-disc pl-6 space-y-1.5 ${textSizeClass}`}>
              {subData.pertanyaanPemantik.map((q, idx) => (
                <li key={idx}>{q}</li>
              ))}
            </ul>
          </section>

          {/* Gambar Pendukung AI (jika bukan visual matematika) */}
          {subData.gambar
            .filter((g) => g.file && g.file !== 'visual-svg-math')
            .map((g, i) => (
              <figure
                key={i}
                className="rounded-lg border-2 border-slate-200 dark:border-slate-700 overflow-hidden bg-white dark:bg-slate-800"
              >
                <img
                  src={g.file}
                  alt={g.alt}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[340px] object-contain bg-white p-2 mx-auto"
                />
                <figcaption className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-600 dark:text-slate-300 text-center">
                  {g.caption}
                </figcaption>
              </figure>
            ))}

          {/* WAJIB: Kotak PENGERTIAN dan CONTOH */}
          <section className="rounded-lg border-2 border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-pixel text-base sm:text-lg text-emerald-900 dark:text-emerald-200">
                Pengertian &amp; Contoh
              </h3>
              <button
                type="button"
                onClick={() =>
                  handleReadPart(
                    `Pengertian: ${subData.pengertian} Contoh nyata: ${subData.contoh.join(' ')}`,
                    'lembut'
                  )
                }
                className="px-3 py-1.5 rounded border border-emerald-600 bg-white dark:bg-slate-800 text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" /> Bacakan
              </button>
            </div>
            <p className={`font-bold text-slate-900 dark:text-white ${textSizeClass}`}>
              {subData.pengertian}
            </p>
            <div className="space-y-1.5">
              <div className="text-sm font-extrabold text-emerald-900 dark:text-emerald-300">
                Contoh nyata di sekitar kita:
              </div>
              <ul className={`list-disc pl-6 space-y-1.5 ${textSizeClass}`}>
                {subData.contoh.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Penjelasan Materi */}
          <div className="space-y-6">
            {subData.penjelasan.map((bag, idx) => (
              <section key={idx} className="space-y-3">
                <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                  {bag.subjudul}
                </h3>
                {bag.paragraf.map((p, pIdx) => (
                  <p key={pIdx} className={textSizeClass}>
                    {p}
                  </p>
                ))}
                {bag.poin && (
                  <ul className={`list-disc pl-6 space-y-1.5 ${textSizeClass}`}>
                    {bag.poin.map((pt, ptIdx) => (
                      <li key={ptIdx}>{pt}</li>
                    ))}
                  </ul>
                )}
                {bag.tabel && (
                  <div className="overflow-x-auto pt-1">
                    <div className="text-sm font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                      Tabel: {bag.tabel.judul}
                    </div>
                    <table className="w-full text-sm sm:text-base border-collapse">
                      <thead>
                        <tr className="bg-slate-100 dark:bg-slate-800">
                          {bag.tabel.headers.map((h, hIdx) => (
                            <th
                              key={hIdx}
                              className="border-2 border-slate-300 dark:border-slate-700 p-2.5 text-left font-extrabold"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {bag.tabel.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="even:bg-slate-50 dark:even:bg-slate-800/40">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="border border-slate-300 dark:border-slate-700 p-2.5"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {bag.visualMath && <MathVisual visual={bag.visualMath} />}
              </section>
            ))}
          </div>

          {/* WAJIB: Kotak HAFALKAN */}
          <section className="rounded-lg border-2 border-amber-400 dark:border-amber-600 bg-amber-50 dark:bg-amber-950/35 p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-pixel text-base sm:text-lg text-amber-900 dark:text-amber-200 flex items-center gap-2">
                <Sparkles className="w-5 h-5 shrink-0" />
                Hafalkan! (Tulis Ulang Nanti)
              </h3>
              <button
                type="button"
                onClick={() =>
                  handleReadPart(
                    `Ayo hafalkan poin penting ini bersama ${NAMA_PEMANDU}: ` +
                      subData.hafalkan.map((h, i) => `Nomor ${i + 1}: ${h}`).join(' '),
                    'lembut'
                  )
                }
                className="px-3 py-1.5 rounded border border-amber-600 bg-white dark:bg-slate-800 text-amber-900 dark:text-amber-200 text-xs font-bold flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" /> Bacakan
              </button>
            </div>
            <ol className={`list-decimal pl-6 space-y-2 font-bold ${textSizeClass}`}>
              {subData.hafalkan.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
          </section>

          {/* Kata Kunci / Kosakata */}
          <section className="space-y-2 overflow-x-auto">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              Kata Kunci / Kosakata
            </h3>
            <table className="w-full text-sm sm:text-base border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800">
                  <th className="border border-slate-300 dark:border-slate-700 p-2.5 text-left">Istilah</th>
                  <th className="border border-slate-300 dark:border-slate-700 p-2.5 text-left">Arti Sederhana</th>
                  <th className="border border-slate-300 dark:border-slate-700 p-2.5 text-left">Contoh Kalimat</th>
                </tr>
              </thead>
              <tbody>
                {subData.kosakata.map((k, idx) => (
                  <tr key={idx}>
                    <td className="border border-slate-300 dark:border-slate-700 p-2.5 font-extrabold">
                      {k.istilah}
                    </td>
                    <td className="border border-slate-300 dark:border-slate-700 p-2.5">{k.arti}</td>
                    <td className="border border-slate-300 dark:border-slate-700 p-2.5 italic">
                      {k.contohKalimat}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* Tahukah Kamu? */}
          <section className="rounded-lg border-2 border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/30 p-5 flex items-start gap-3">
            <Lightbulb className="w-6 h-6 text-violet-600 dark:text-violet-300 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-extrabold text-base text-violet-900 dark:text-violet-200">
                Tahukah Kamu?
              </h3>
              <p className={`mt-1 ${textSizeClass}`}>{subData.tahukahKamu}</p>
            </div>
          </section>

          {/* Rangkuman */}
          <section className="rounded-lg border-2 border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-5 space-y-2">
            <h3 className="font-extrabold text-base sm:text-lg flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              Rangkuman
            </h3>
            <ul className={`list-disc pl-6 space-y-1.5 ${textSizeClass}`}>
              {subData.rangkuman.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </section>

          {/* Sumber & Rujukan */}
          <section className="border-t-2 border-slate-200 dark:border-slate-800 pt-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400 space-y-1">
            <div className="font-extrabold text-slate-800 dark:text-slate-200">
              Sumber &amp; Rujukan Resmi:
            </div>
            <ul className="list-disc pl-5 space-y-0.5">
              {subData.sumber.map((src, i) => (
                <li key={i}>
                  {src.judul} — {src.penerbit} ({src.tahun}), {src.halaman}.
                </li>
              ))}
            </ul>
          </section>

          {/* Quick next action */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => handleTabClick('uraian')}
              className="block-btn px-5 py-3 bg-sky-600 text-white font-extrabold text-base"
            >
              Lanjut: Lihat 10 Soal Uraian →
            </button>
            <button
              type="button"
              onClick={() => onStartExam(subData)}
              className="block-btn px-5 py-3 bg-red-600 text-white font-extrabold text-base"
            >
              Mulai Ujian Aman (20 PG)
            </button>
          </div>
        </article>
      ) : activeTab === 'pg' ? (
        <div className="block-panel bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5 text-center">
          <div className="w-16 h-16 mx-auto rounded-lg bg-red-100 dark:bg-red-950/60 border-2 border-red-400 flex items-center justify-center text-red-700 dark:text-red-300">
            <ShieldAlert className="w-9 h-9" />
          </div>
          <h2 className="font-pixel text-lg sm:text-2xl text-slate-900 dark:text-white">
            Mode Ujian Aman (20 Soal PG)
          </h2>
          <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 max-w-2xl mx-auto">
            Sub Bab {subData.babNo}.{subData.subBabNo}: <strong>{subData.subBabJudul}</strong>.
            Pilihan ganda selalu dijalankan dengan <strong>penguncian layar penuh, anti salin, deteksi kecurangan AI real-time</strong>, acak ulang otomatis, dan kunci perangkat jika terjadi pelanggaran.
          </p>
          <div className="max-w-xl mx-auto text-left p-4 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm space-y-1.5">
            <div className="font-extrabold">Ringkasan Aturan Ketat:</div>
            <p>1. Wajib layar penuh dan tidak boleh keluar halaman / pindah aplikasi sebelum selesai.</p>
            <p>2. Notifikasi dalam aplikasi dan tombol navigasi dinonaktifkan selama ujian.</p>
            <p>3. Jika terjadi pelanggaran: soal langsung diacak ulang dan perangkat otomatis terkunci hingga dibuka oleh guru.</p>
            <p>4. Sistem pemantau AI memeriksa pola aktivitas layar dan kecepatan menjawab secara real-time.</p>
          </div>
          <button
            type="button"
            onClick={() => onStartExam(subData)}
            className="block-btn px-8 py-4 bg-red-600 text-white font-pixel text-sm sm:text-base"
          >
            Buka Layar Pembuka Ujian
          </button>
        </div>
      ) : activeTab === 'uraian' ? (
        <div className="block-panel bg-white dark:bg-slate-900 p-5 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="font-pixel text-lg sm:text-xl text-slate-900 dark:text-white">
                10 Soal Uraian (Total Skor 100)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Tutup materi, lalu tulis ulang jawabanmu di buku tulis atau lembar cetak A4!
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleToggleKeys}
                className="block-btn px-3.5 py-2 bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 whitespace-nowrap"
              >
                <Lock className="w-4 h-4 text-amber-400" />
                {showUraianKeys && isTeacherAuthenticated
                  ? 'Sembunyikan Kunci'
                  : 'Kunci & Skor (Guru)'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!isTeacherAuthenticated) {
                    onRequestTeacherAuth(
                      () => onOpenPrintForSubBab(mapel.id, bab.babNo, subData.id, 'uraian'),
                      'Kunci Tempat Cetak',
                      'Masukkan sandi guru untuk mencetak soal uraian A4.'
                    );
                  } else {
                    onOpenPrintForSubBab(mapel.id, bab.babNo, subData.id, 'uraian');
                  }
                }}
                className="block-btn px-3.5 py-2 bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-1.5 whitespace-nowrap"
              >
                <Printer className="w-4 h-4" />
                Cetak A4
              </button>
            </div>
          </div>

          <ol className="space-y-4">
            {subData.uraian.map((u, idx) => (
              <li
                key={u.id}
                className="p-4 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className={`font-bold text-slate-900 dark:text-white ${textSizeClass}`}>
                    <span className="font-mono-num mr-2">{idx + 1}.</span>
                    {u.soal}
                  </div>
                  <span className="text-xs font-mono-num font-bold text-slate-600 dark:text-slate-300 shrink-0 pt-1">
                    Skor {u.skor}
                  </span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {u.tipeTulisKembali ? 'Latihan tulis ulang hafalan' : 'Pemahaman / penerapan'} · Indikator: {u.indikator}
                </div>
                {showUraianKeys && isTeacherAuthenticated && (
                  <div className="mt-2 p-3 rounded bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 text-sm space-y-1">
                    <div className="font-extrabold text-emerald-900 dark:text-emerald-200">
                      Kunci Jawaban: {u.kunci}
                    </div>
                    <div className="text-emerald-800 dark:text-emerald-300 text-xs">
                      Pedoman Penskoran: {u.pedoman}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <div className="block-panel bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
          <h2 className="font-pixel text-lg sm:text-xl text-slate-900 dark:text-white">
            Cetak Cepat Sub Bab {subData.babNo}.{subData.subBabNo} (A4 · TNR 11 pt)
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Pilih jenis dokumen untuk langsung membuka pratinjau cetak kertas A4 Times New Roman 11 pt (hemat tinta, latar putih polos):
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onOpenPrintForSubBab(mapel.id, bab.babNo, subData.id, 'materi')}
              className="block-btn p-4 bg-emerald-600 text-white text-left font-bold"
            >
              <div className="text-base font-extrabold">a) Materi Lengkap</div>
              <div className="text-xs opacity-90 mt-0.5">Pengertian, contoh, tabel, gambar, Hafalkan, rangkuman.</div>
            </button>
            <button
              type="button"
              onClick={() => onOpenPrintForSubBab(mapel.id, bab.babNo, subData.id, 'pg')}
              className="block-btn p-4 bg-sky-600 text-white text-left font-bold"
            >
              <div className="text-base font-extrabold">b) Soal Pilihan Ganda (20)</div>
              <div className="text-xs opacity-90 mt-0.5">Opsi dengan/tanpa kunci jawaban di halaman terpisah.</div>
            </button>
            <button
              type="button"
              onClick={() => onOpenPrintForSubBab(mapel.id, bab.babNo, subData.id, 'uraian')}
              className="block-btn p-4 bg-violet-600 text-white text-left font-bold"
            >
              <div className="text-base font-extrabold">c) Soal Uraian (10)</div>
              <div className="text-xs opacity-90 mt-0.5">Garis tulis lega khusus kelas 1 + opsi kunci guru.</div>
            </button>
            <button
              type="button"
              onClick={() => onOpenPrintForSubBab(mapel.id, bab.babNo, subData.id, 'paket')}
              className="block-btn p-4 bg-amber-400 text-slate-950 text-left font-bold"
            >
              <div className="text-base font-extrabold">d) Paket Belajar Hafalan</div>
              <div className="text-xs opacity-90 mt-0.5">Sampul + Peta Bab + Materi + 10 Uraian + Lembar Tulis Ulang.</div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
