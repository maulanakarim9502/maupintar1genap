import kurikulumJson from './kurikulum.json';
import suaraJson from './suara.json';
import type { KurikulumIndex, SubBabData } from '../types/curriculum';

export const kurikulum = kurikulumJson as KurikulumIndex;
export const suaraNaskah = suaraJson;

const subBabModules = import.meta.glob<SubBabData>('./*/bab-*/sub-*.json', {
  import: 'default',
});

const cache = new Map<string, SubBabData>();

export async function loadSubBabByPath(relPath: string): Promise<SubBabData> {
  const cached = cache.get(relPath);
  if (cached) return cached;
  const loader = subBabModules[relPath];
  if (!loader) {
    throw new Error(`Data sub bab tidak ditemukan: ${relPath}`);
  }
  const data = await loader();
  cache.set(relPath, data);
  return data;
}

export async function loadSubBabById(subBabId: string): Promise<SubBabData> {
  for (const m of kurikulum.mapel) {
    for (const b of m.bab) {
      const found = b.subBab.find((s) => s.id === subBabId);
      if (found) {
        return loadSubBabByPath(found.file);
      }
    }
  }
  throw new Error(`ID sub bab tidak ditemukan: ${subBabId}`);
}

export async function loadMultipleSubBabs(subBabIds: string[]): Promise<SubBabData[]> {
  return Promise.all(subBabIds.map((id) => loadSubBabById(id)));
}
