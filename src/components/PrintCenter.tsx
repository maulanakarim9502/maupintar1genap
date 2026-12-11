import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, CheckSquare, FileDown, Printer, Square } from 'lucide-react';
import { kurikulum, loadMultipleSubBabs } from '../data/loader';
import type { ExamSessionRecord, SubBabData } from '../types/curriculum';
import { MathVisual } from './MathVisual';
import { stopMauPintar } from '../utils/audio';
import { APP_NAME, APP_REGION, LOGO_PATH } from '../config';

export type PrintDocMode = 'materi' | 'pg' | 'uraian' | 'paket' | 'laporan';

interface PrintCenterProps {
  initialMapelId?: string;
  initialBabNo?: number;
  initialSubBabId?: string;
  initialMode?: PrintDocMode;
  examRecords: ExamSessionRecord[];
  onBack: () => void;
}

export const PrintCenter: React.FC<PrintCenterProps> = ({
  initialMapelId,
  initialBabNo,
  initialSubBabId,
  initialMode = 'paket',
  examRecords,
  onBack,
}) => {
  const defaultMapel =
    kurikulum.mapel.find((m) => m.id === initialMapelId) || kurikulum.mapel[0];
  const [mapelId, setMapelId] = useState(defaultMapel.id);
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    if (initialSubBabId) return [initialSubBabId];
    if (initialBabNo) {
      const b = defaultMapel.bab.find((x) => x.babNo === initialBabNo);
      if (b) return b.subBab.map((s) => s.id);
    }
    return defaultMapel.bab[0].subBab.map((s) => s.id);
  });

  const [mode, setMode] = useState<PrintDocMode>(initialMode);
  const [includeKeys, setIncludeKeys] = useState(false);
  const [includeRewriteSheet, setIncludeRewriteSheet] = useState(true);
  const [includeCombinedUraian, setIncludeCombinedUraian] = useState(false);
  const [schoolName, setSchoolName] = useState('SD/MI Kecamatan Porong, Sidoarjo');
  const [loadedDocs, setLoadedDocs] = useState<SubBabData[]>([]);
  const [loading, setLoading] = useState(false);

  const activeMapel = useMemo(
    () => kurikulum.mapel.find((m) => m.id === mapelId) || kurikulum.mapel[0],
    [mapelId]
  );

  useEffect(() => {
    if (mode === 'laporan') {
      setLoadedDocs([]);
      return;
    }
    if (selectedIds.length === 0) {
      setLoadedDocs([]);
      return;
    }
    let cancelled = false;
    setLoading(true);
    loadMultipleSubBabs(selectedIds)
      .then((docs) => {
        if (!cancelled) {
          setLoadedDocs(docs);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedIds, mode]);

  const toggleSubBab = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectWholeBab = (babNo: number) => {
    const b = activeMapel.bab.find((x) => x.babNo === babNo);
    if (!b) return;
    const ids = b.subBab.map((s) => s.id);
    const allIn = ids.every((id) => selectedIds.includes(id));
    if (allIn) {
      setSelectedIds((prev) => prev.filter((id) => !ids.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...ids])));
    }
  };

  const selectWholeMapel = () => {
    const allIds = activeMapel.bab.flatMap((b) => b.subBab.map((s) => s.id));
    setSelectedIds(allIds);
  };

  const handlePrint = () => {
    stopMauPintar();
    setTimeout(() => window.print(), 100);
  };

  return (
    <div className="min-h-screen pb-16">
      {/* Control Toolbar (hidden when printing) */}
      <div className="no-print max-w-6xl mx-auto px-4 py-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="block-btn px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-bold text-sm flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              disabled={mode !== 'laporan' && loadedDocs.length === 0}
              className="block-btn px-5 py-2.5 bg-emerald-600 text-white font-extrabold text-sm flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              Cetak A4 Sekarang
            </button>
            <button
              type="button"
              onClick={handlePrint}
              disabled={mode !== 'laporan' && loadedDocs.length === 0}
              className="block-btn px-4 py-2.5 bg-amber-400 text-slate-950 font-extrabold text-sm flex items-center gap-2"
            >
              <FileDown className="w-4 h-4" />
              Simpan sebagai PDF
            </button>
          </div>
        </div>

        <div className="block-panel bg-white dark:bg-slate-900 p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h1 className="font-pixel text-lg sm:text-xl text-slate-900 dark:text-white">
                Pusat Cetak Guru (A4 · Times New Roman 11 pt)
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Mode cetak otomatis mematikan tema game menjadi hitam-putih polos hemat tinta. Saat menyimpan PDF, pilih kertas <strong>A4</strong> &amp; Margin <strong>Default</strong>.
              </p>
            </div>
          </div>

          {/* Document Mode Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {(
              [
                ['paket', 'Paket Hafalan'],
                ['materi', 'Materi Lengkap'],
                ['pg', 'Soal PG (20)'],
                ['uraian', 'Soal Uraian (10)'],
                ['laporan', 'Laporan Ujian'],
              ] as [PrintDocMode, string][]
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setMode(k)}
                className={`min-h-[42px] px-3 py-2 rounded border-2 text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap ${
                  mode === k
                    ? 'bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-950 border-slate-900 dark:border-amber-400'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-slate-300 dark:border-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {mode !== 'laporan' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Left: select mapel & bab/sub bab */}
              <div className="lg:col-span-2 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <label htmlFor="print-mapel" className="text-sm font-bold">
                    Mata Pelajaran:
                  </label>
                  <select
                    id="print-mapel"
                    value={mapelId}
                    onChange={(e) => {
                      const nextId = e.target.value;
                      setMapelId(nextId);
                      const nm = kurikulum.mapel.find((m) => m.id === nextId);
                      if (nm) setSelectedIds(nm.bab[0].subBab.map((s) => s.id));
                    }}
                    className="px-3 py-2 rounded border-2 border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-sm font-bold"
                  >
                    {kurikulum.mapel.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.nama}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={selectWholeMapel}
                    className="px-2.5 py-1.5 rounded border border-slate-400 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Pilih Semua Bab
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIds([])}
                    className="px-2.5 py-1.5 rounded border border-slate-400 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Kosongkan
                  </button>
                </div>

                <div className="max-h-56 overflow-y-auto border border-slate-300 dark:border-slate-700 rounded-md p-3 space-y-2.5 bg-slate-50 dark:bg-slate-800/50">
                  {activeMapel.bab.map((b) => {
                    const allIn = b.subBab.every((s) => selectedIds.includes(s.id));
                    return (
                      <div key={b.babNo} className="space-y-1">
                        <button
                          type="button"
                          onClick={() => selectWholeBab(b.babNo)}
                          className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white hover:text-emerald-700"
                        >
                          {allIn ? (
                            <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                          Bab {b.babNo}: {b.judul}
                        </button>
                        <div className="pl-6 flex flex-wrap gap-2">
                          {b.subBab.map((s) => {
                            const checked = selectedIds.includes(s.id);
                            return (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => toggleSubBab(s.id)}
                                className={`px-2.5 py-1 rounded border text-xs font-bold flex items-center gap-1.5 ${
                                  checked
                                    ? 'bg-emerald-600 text-white border-emerald-700'
                                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600'
                                }`}
                              >
                                {b.babNo}.{s.subBabNo} {s.judul}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right: print options */}
              <div className="space-y-3 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 pt-3 lg:pt-0 lg:pl-4">
                <div>
                  <label htmlFor="school-head" className="block text-xs font-bold mb-1">
                    Nama Sekolah (Kop Lembar):
                  </label>
                  <input
                    id="school-head"
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800"
                  />
                </div>

                {(mode === 'pg' || mode === 'uraian' || mode === 'paket') && (
                  <label className="flex items-center gap-2 text-sm font-bold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeKeys}
                      onChange={(e) => setIncludeKeys(e.target.checked)}
                      className="w-4 h-4 accent-emerald-600"
                    />
                    Sertakan Kunci Jawaban (halaman terpisah di akhir)
                  </label>
                )}

                {mode === 'paket' && (
                  <>
                    <label className="flex items-center gap-2 text-sm font-bold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeRewriteSheet}
                        onChange={(e) => setIncludeRewriteSheet(e.target.checked)}
                        className="w-4 h-4 accent-emerald-600"
                      />
                      Sertakan Lembar "Tulis Ulang Materi"
                    </label>
                    <label className="flex items-center gap-2 text-sm font-bold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeCombinedUraian}
                        onChange={(e) => setIncludeCombinedUraian(e.target.checked)}
                        className="w-4 h-4 accent-emerald-600"
                      />
                      Tambah ringkasan gabungan uraian di akhir
                    </label>
                  </>
                )}

                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Terpilih: <strong>{selectedIds.length}</strong> sub bab
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ==================== A4 PRINT PREVIEW / PRINT TARGET ==================== */}
      <div className="print-only-container px-2 sm:px-4">
        {loading ? (
          <div className="no-print text-center py-12 font-bold text-slate-700 dark:text-slate-200">
            Menyiapkan pratinjau kertas A4...
          </div>
        ) : mode === 'laporan' ? (
          <div className="a4-paper-sheet">
            <div className="print-watermark-layer" aria-hidden="true">
              <img src={LOGO_PATH} alt="" referrerPolicy="no-referrer" />
            </div>
            <div className="print-sheet-content">
              <div className="flex items-center gap-3 border-b-2 border-black pb-2 mb-4">
                <img
                  src={LOGO_PATH}
                  alt="Logo MauPintar"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 object-contain shrink-0"
                />
                <div>
                  <h1>LAPORAN HASIL UJIAN AMAN &amp; PEMANTAUAN AI</h1>
                  <div className="text-[10pt]">
                    {schoolName} · Kelas 1 Semester Genap · {APP_NAME}
                  </div>
                  <div className="text-[9pt]">Dicetak: {new Date().toLocaleString('id-ID')}</div>
                </div>
              </div>

              {examRecords.length === 0 ? (
                <p>Belum ada data hasil ujian yang tersimpan pada perangkat ini.</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>Tanggal</th>
                      <th>Siswa (Kls)</th>
                      <th>Mapel / Sub Bab</th>
                      <th>B/S/K</th>
                      <th>Skor</th>
                      <th>Langgar</th>
                      <th>AI</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {examRecords.map((r, i) => (
                      <tr key={r.id}>
                        <td>{i + 1}</td>
                        <td>{new Date(r.tanggal).toLocaleDateString('id-ID')}</td>
                        <td>
                          {r.studentName} ({r.studentClass})
                        </td>
                        <td>
                          {r.mapelNama} — {r.babNo}.{r.subBabNo} {r.subBabJudul}
                        </td>
                        <td>
                          {r.benar}/{r.salah}/{r.kosong}
                        </td>
                        <td>
                          <strong>{r.skor}</strong>
                        </td>
                        <td>{r.jumlahPelanggaran}</td>
                        <td>
                          {r.aiRiskLevel} ({r.aiRiskScore})
                        </td>
                        <td>{r.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            <div className="print-running-footer">
              <span className="flex items-center gap-1.5">
                <img src={LOGO_PATH} alt="" referrerPolicy="no-referrer" className="w-3.5 h-3.5 object-contain" />
                <strong>© MauPintar Bimbingan Belajar · Hak Cipta Terlindungi</strong>
              </span>
              <span>Dokumen Resmi Guru — Dilarang Menggandakan Tanpa Izin</span>
            </div>
          </div>
        ) : loadedDocs.length === 0 ? (
          <div className="no-print max-w-2xl mx-auto p-10 text-center block-panel bg-white dark:bg-slate-900 font-bold">
            Pilih minimal satu sub bab di atas untuk melihat pratinjau cetak A4.
          </div>
        ) : (
          <div className="a4-paper-sheet">
            <div className="print-watermark-layer" aria-hidden="true">
              <img src={LOGO_PATH} alt="" referrerPolicy="no-referrer" />
            </div>
            <div className="print-sheet-content">
              {/* Sampul khusus Paket Belajar Hafalan */}
              {mode === 'paket' && (
                <div className="text-center border-2 border-black p-8 mb-6 flex flex-col items-center justify-center min-h-[220mm]">
                  <img
                    src={LOGO_PATH}
                    alt="Logo MauPintar"
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 object-contain mb-4"
                  />
                  <div className="text-[11pt] font-bold uppercase tracking-wide">{schoolName}</div>
                  <h1 className="mt-4" style={{ fontSize: '13pt' }}>
                    PAKET MODUL PENDAMPING &amp; HAFALAN SISWA
                  </h1>
                <h2 className="mt-2">{activeMapel.nama.toUpperCase()}</h2>
                <div className="mt-2 text-[11pt]">
                  SD/MI Kelas 1 · Semester Genap · Kurikulum Merdeka (Fase A)
                </div>
                <div className="text-[10pt] mt-1">{APP_REGION}</div>

                <div className="w-full max-w-md border border-black p-4 mt-8 text-left space-y-2 text-[11pt]">
                  <div>Nama Siswa : ________________________________________</div>
                  <div>Kelas / No. : ________________________________________</div>
                  <div>Tanggal Mulai : ______________________________________</div>
                </div>

                <div className="w-full mt-8 text-left">
                  <h3>Peta Materi dalam Paket Ini:</h3>
                  <table>
                    <thead>
                      <tr>
                        <th>Sub Bab</th>
                        <th>Judul Materi</th>
                        <th>Tujuan Pembelajaran (ATP)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loadedDocs.map((d) => (
                        <tr key={d.id}>
                          <td>
                            {d.babNo}.{d.subBabNo}
                          </td>
                          <td>{d.subBabJudul}</td>
                          <td>{d.atp[0]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 text-[9.5pt] italic">
                  Cara Belajar: (1) Baca materi → (2) Hafalkan kotak Hafalkan → (3) Tutup materi → (4) Tulis ulang pada lembar soal uraian → (5) Kerjakan ujian PG dengan jujur.
                </div>
              </div>
            )}

            {/* Render each selected sub-chapter */}
            {loadedDocs.map((doc, docIdx) => (
              <div
                key={doc.id}
                className={mode === 'paket' || docIdx > 0 ? 'print-page-break' : ''}
              >
                {/* Running Header per Sub Bab (with MauPintar anti-plagiarism logo) */}
                <div className="border-b-2 border-black pb-1.5 mb-3 flex items-center justify-between gap-2 text-[9.5pt]">
                  <div className="flex items-center gap-2">
                    <img
                      src={LOGO_PATH}
                      alt="Logo MauPintar"
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 object-contain shrink-0"
                    />
                    <div>
                      <strong>{schoolName}</strong> · {doc.mapel} (Kelas 1 Genap)
                    </div>
                  </div>
                  <div className="text-right">
                    Bab {doc.babNo}.{doc.subBabNo} · <strong>{APP_NAME}</strong>
                  </div>
                </div>

                {/* Student Identity Block for PG & Uraian */}
                {(mode === 'pg' || mode === 'uraian') && (
                  <div className="border border-black p-2.5 mb-3 grid grid-cols-2 gap-2 text-[10.5pt]">
                    <div>Nama : _______________________________</div>
                    <div>Tanggal : _______________________</div>
                    <div>Kelas : _____________ No. Absen : ______</div>
                    <div>Nilai : _____________</div>
                  </div>
                )}

                {/* Title */}
                <div className="text-center mb-3">
                  <h1>
                    {mode === 'pg'
                      ? `SOAL PILIHAN GANDA — BAB ${doc.babNo}.${doc.subBabNo}: ${doc.subBabJudul.toUpperCase()}`
                      : mode === 'uraian'
                      ? `SOAL URAIAN — BAB ${doc.babNo}.${doc.subBabNo}: ${doc.subBabJudul.toUpperCase()}`
                      : `BAB ${doc.babNo}.${doc.subBabNo}: ${doc.subBabJudul.toUpperCase()}`}
                  </h1>
                  <div className="text-[10pt]">
                    {doc.mapel} · Bab {doc.babNo}: {doc.babJudul}
                  </div>
                </div>

                {/* MATERI SECTION (for 'materi' and 'paket') */}
                {(mode === 'materi' || mode === 'paket') && (
                  <div className="space-y-2.5">
                    <div className="border border-black p-2 text-[9.5pt] print-avoid-break">
                      <div>
                        <strong>Capaian Pembelajaran (CP):</strong> {doc.cp[0]}
                      </div>
                      <div className="mt-0.5">
                        <strong>Tujuan Pembelajaran (ATP):</strong> {doc.atp[0]}
                      </div>
                      <div className="mt-0.5">
                        <strong>Acuan Modul:</strong> {doc.sumber[0]?.judul} · Format Pendamping Sigap Belajar (SIBER)
                      </div>
                    </div>

                    <div className="border border-black p-2.5 print-avoid-break">
                      <h3>A. Pengertian &amp; Contoh</h3>
                      <p className="mt-1">
                        <strong>Pengertian:</strong> {doc.pengertian}
                      </p>
                      <div className="font-bold text-[10.5pt]">Contoh nyata:</div>
                      <ul className="list-disc pl-5 text-[10.5pt]">
                        {doc.contoh.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>

                    {doc.gambar
                      .filter((g) => g.file && g.file !== 'visual-svg-math')
                      .map((g, i) => (
                        <figure key={i} className="text-center my-2 print-avoid-break">
                          <img
                            src={g.file}
                            alt={g.alt}
                            className="mx-auto max-h-[62mm] object-contain border border-black p-1"
                          />
                          <figcaption className="text-[9pt] italic mt-0.5">{g.caption}</figcaption>
                        </figure>
                      ))}

                    <h3>B. Penjelasan Materi</h3>
                    {doc.penjelasan.map((bag, bIdx) => (
                      <div key={bIdx} className="mb-2">
                        <div className="font-bold">{bag.subjudul}</div>
                        {bag.paragraf.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                        {bag.poin && (
                          <ul className="list-disc pl-5">
                            {bag.poin.map((pt, ptIdx) => (
                              <li key={ptIdx}>{pt}</li>
                            ))}
                          </ul>
                        )}
                        {bag.tabel && (
                          <div className="print-avoid-break">
                            <div className="font-bold text-[10pt] mt-1">Tabel: {bag.tabel.judul}</div>
                            <table>
                              <thead>
                                <tr>
                                  {bag.tabel.headers.map((h, hIdx) => (
                                    <th key={hIdx}>{h}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {bag.tabel.rows.map((r, rIdx) => (
                                  <tr key={rIdx}>
                                    {r.map((cell, cIdx) => (
                                      <td key={cIdx}>{cell}</td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                        {bag.visualMath && <MathVisual visual={bag.visualMath} forPrint />}
                      </div>
                    ))}

                    <div className="border-2 border-black p-2.5 print-avoid-break">
                      <h3>C. KOTAK HAFALKAN (Wajib Dihafal &amp; Ditulis Ulang)</h3>
                      <ol className="list-decimal pl-5 mt-1 space-y-0.5">
                        {doc.hafalkan.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="print-avoid-break">
                      <h3>D. Kata Kunci / Kosakata</h3>
                      <table>
                        <thead>
                          <tr>
                            <th>Istilah</th>
                            <th>Arti Sederhana</th>
                            <th>Contoh Kalimat</th>
                          </tr>
                        </thead>
                        <tbody>
                          {doc.kosakata.map((k, i) => (
                            <tr key={i}>
                              <td>
                                <strong>{k.istilah}</strong>
                              </td>
                              <td>{k.arti}</td>
                              <td>{k.contohKalimat}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <p>
                      <strong>Tahukah Kamu?</strong> {doc.tahukahKamu}
                    </p>

                    <div className="print-avoid-break">
                      <strong>Rangkuman:</strong>
                      <ul className="list-disc pl-5">
                        {doc.rangkuman.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="text-[9pt] border-t border-black pt-1 mt-2">
                      <strong>Sumber:</strong>{' '}
                      {doc.sumber.map((s) => `${s.judul} (${s.tahun}, ${s.halaman})`).join(' | ')}
                    </div>
                  </div>
                )}

                {/* PG SECTION */}
                {mode === 'pg' && (
                  <div className="space-y-2">
                    <p className="italic text-[10pt]">
                      Berilah tanda silang (X) pada huruf A, B, C, atau D untuk jawaban yang paling benar!
                    </p>
                    <ol className="space-y-2.5 pl-0 list-none">
                      {doc.pilgan.map((q, idx) => (
                        <li key={q.id} className="print-avoid-break">
                          <div className="flex gap-1.5">
                            <span className="font-bold min-w-[20pt]">{idx + 1}.</span>
                            <div className="flex-1">
                              <div>{q.soal}</div>
                              <div className="pl-2 mt-0.5 space-y-0.5">
                                {(['A', 'B', 'C', 'D'] as const).map((opt) => (
                                  <div key={opt}>
                                    {opt}. {q.pilihan[opt]}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* URAIAN SECTION (for 'uraian' and 'paket') */}
                {(mode === 'uraian' || mode === 'paket') && (
                  <div className={mode === 'paket' ? 'print-page-break' : ''}>
                    {mode === 'paket' && (
                      <>
                        <div className="border-b-2 border-black pb-1 mb-2.5 flex items-center justify-between gap-2 text-[9pt]">
                          <div className="flex items-center gap-1.5">
                            <img
                              src={LOGO_PATH}
                              alt="Logo MauPintar"
                              referrerPolicy="no-referrer"
                              className="w-6 h-6 object-contain shrink-0"
                            />
                            <strong>{schoolName}</strong> · {doc.mapel}
                          </div>
                          <div>Lembar Soal Uraian · {APP_NAME}</div>
                        </div>
                        <div className="text-center border-b-2 border-black pb-1.5 mb-3">
                          <h2>
                            SOAL URAIAN — SUB BAB {doc.babNo}.{doc.subBabNo}: {doc.subBabJudul}
                          </h2>
                          <div className="text-[9.5pt]">
                            Tutup halaman materi, lalu tuliskan kembali jawabanmu dengan rapi! (Total skor 100)
                          </div>
                        </div>
                      </>
                    )}
                    <ol className="space-y-3 pl-0 list-none">
                      {doc.uraian.map((u, idx) => (
                        <li key={u.id} className="print-avoid-break">
                          <div className="flex justify-between gap-2">
                            <div>
                              <strong>{idx + 1}.</strong> {u.soal}
                            </div>
                            <span className="text-[9.5pt] whitespace-nowrap">(Skor {u.skor})</span>
                          </div>
                          <div className="mt-1 pl-4">
                            {Array.from({ length: u.jumlahGaris }).map((_, gIdx) => (
                              <div key={gIdx} className="a4-writing-line" />
                            ))}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Optional LEMBAR TULIS ULANG MATERI (for 'paket') */}
                {mode === 'paket' && includeRewriteSheet && (
                  <div className="print-page-break">
                    <div className="border-b-2 border-black pb-1 mb-2.5 flex items-center justify-between gap-2 text-[9pt]">
                      <div className="flex items-center gap-1.5">
                        <img
                          src={LOGO_PATH}
                          alt="Logo MauPintar"
                          referrerPolicy="no-referrer"
                          className="w-6 h-6 object-contain shrink-0"
                        />
                        <strong>{schoolName}</strong> · {doc.mapel}
                      </div>
                      <div>Lembar Tulis Ulang · {APP_NAME}</div>
                    </div>
                    <div className="text-center border-b-2 border-black pb-1.5 mb-3">
                      <h2>
                        LEMBAR TULIS ULANG MATERI — {doc.babNo}.{doc.subBabNo} {doc.subBabJudul}
                      </h2>
                      <div className="text-[9.5pt]">
                        Tutup materi, lalu tulis ulang poin hafalan memakai kata kunci di bawah ini!
                      </div>
                    </div>
                    <div className="border border-black p-2 mb-4 text-[10pt]">
                      <strong>Kata Kunci:</strong>{' '}
                      {doc.kosakata.map((k) => k.istilah).join(' · ')}
                    </div>
                    {Array.from({ length: 18 }).map((_, i) => (
                      <div key={i} className="a4-writing-line" />
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Optional Combined Uraian at end of Paket */}
            {mode === 'paket' && includeCombinedUraian && loadedDocs.length > 1 && (
              <div className="print-page-break">
                <div className="border-b-2 border-black pb-1 mb-2.5 flex items-center justify-between gap-2 text-[9.5pt]">
                  <div className="flex items-center gap-2">
                    <img
                      src={LOGO_PATH}
                      alt="Logo MauPintar"
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 object-contain shrink-0"
                    />
                    <strong>{schoolName}</strong> · {activeMapel.nama}
                  </div>
                  <div>{APP_NAME}</div>
                </div>
                <h1 className="text-center border-b-2 border-black pb-1 mb-3">
                  GABUNGAN SOAL URAIAN PILIHAN ({activeMapel.nama.toUpperCase()})
                </h1>
                <ol className="list-decimal pl-5 space-y-2.5">
                  {loadedDocs.flatMap((d) =>
                    d.uraian.slice(0, 5).map((u) => (
                      <li key={`comb-${u.id}`} className="print-avoid-break">
                        <div>
                          [{d.babNo}.{d.subBabNo}] {u.soal}
                        </div>
                        <div className="a4-writing-line" />
                        <div className="a4-writing-line" />
                      </li>
                    ))
                  )}
                </ol>
              </div>
            )}

            {/* SEPARATE FINAL PAGE: ANSWER KEYS (if teacher checked includeKeys) */}
            {includeKeys && (mode === 'pg' || mode === 'uraian' || mode === 'paket') && (
              <div className="print-page-break">
                <div className="border-b-2 border-black pb-1 mb-2.5 flex items-center justify-between gap-2 text-[9.5pt]">
                  <div className="flex items-center gap-2">
                    <img
                      src={LOGO_PATH}
                      alt="Logo MauPintar"
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 object-contain shrink-0"
                    />
                    <strong>{schoolName}</strong> · Khusus Guru
                  </div>
                  <div>{APP_NAME}</div>
                </div>
                <h1 className="text-center border-b-2 border-black pb-1.5 mb-4">
                  KUNCI JAWABAN &amp; PEDOMAN PENSKORAN (KHUSUS GURU)
                </h1>
                {loadedDocs.map((doc) => (
                  <div key={`key-${doc.id}`} className="mb-5 print-avoid-break">
                    <h3>
                      Bab {doc.babNo}.{doc.subBabNo}: {doc.subBabJudul}
                    </h3>
                    {mode === 'pg' && (
                      <table>
                        <thead>
                          <tr>
                            <th>No</th>
                            <th>Kunci</th>
                            <th>Pembahasan Singkat</th>
                          </tr>
                        </thead>
                        <tbody>
                          {doc.pilgan.map((q, i) => (
                            <tr key={q.id}>
                              <td>{i + 1}</td>
                              <td>
                                <strong>{q.kunci}</strong>
                              </td>
                              <td>{q.pembahasan}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                    {(mode === 'uraian' || mode === 'paket') && (
                      <table>
                        <thead>
                          <tr>
                            <th>No</th>
                            <th>Skor</th>
                            <th>Kunci Jawaban</th>
                            <th>Pedoman Penskoran</th>
                          </tr>
                        </thead>
                        <tbody>
                          {doc.uraian.map((u, i) => (
                            <tr key={u.id}>
                              <td>{i + 1}</td>
                              <td>{u.skor}</td>
                              <td>{u.kunci}</td>
                              <td>{u.pedoman}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                ))}
              </div>
            )}
            </div>
            <div className="print-running-footer">
              <span className="flex items-center gap-1.5">
                <img src={LOGO_PATH} alt="" referrerPolicy="no-referrer" className="w-3.5 h-3.5 object-contain" />
                <strong>© MauPintar Bimbingan Belajar · Hak Cipta Terlindungi</strong>
              </span>
              <span>Modul Pendamping Siswa Kelas 1 (Ala Sigap Belajar / SIBER) · Dilarang Menggandakan Tanpa Izin</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
