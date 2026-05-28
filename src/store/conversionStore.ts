import { create } from 'zustand';
import { runConversion, ConversionResult } from '../engine/ConversionRouter';
import { getInfoAsync, readAsStringAsync, writeAsStringAsync, makeDirectoryAsync, documentDirectory, EncodingType } from '../utils/fs';
import JSZip from 'jszip';
import * as SQLite from 'expo-sqlite';
import { initializeDatabase } from '../db/schema';
import * as Repo from '../db/repository';

export type ConversionStatus = 'idle' | 'picking' | 'converting' | 'done' | 'error';

export interface ActiveJob {
  id: string;
  inputPath: string;
  inputName: string;
  inputSize: number;
  inputFormat: string;
  outputFormat: string;
  progress: number;
  progressMessage: string;
  result: ConversionResult | null;
  error: string | null;
  inputs?: Array<{ uri: string; name: string; size: number; format: string; targetFormat?: string }>;
  outputs?: Array<{ name: string; uri: string; size: number; durationMs: number }>;
}

interface ConversionStore {
  status: ConversionStatus;
  activeJob: ActiveJob | null;
  history: ActiveJob[];
  setStatus: (s: ConversionStatus) => void;
  init: () => Promise<void>;
  startConversion: (
    inputs: string | Array<{ uri: string; name: string; size: number; format: any; targetFormat?: string }>,
    outputFormat: string,
    maybeOutputFormat?: string
  ) => Promise<void>;
  resetJob: () => void;
  clearHistory: () => Promise<void>;
}

// Open local SQLite database synchronously
const db = SQLite.openDatabaseSync('fileforge.db');

// Self-invoking database initialization promise
let dbInitialized = false;
const initPromise = initializeDatabase(db).then(() => {
  dbInitialized = true;
}).catch(err => {
  console.error('Failed to initialize SQLite database:', err);
});

// Helper to map SQLite repository row back to the Zustand ActiveJob format
function mapDbToActiveJob(row: Repo.Conversion): ActiveJob {
  const isCompleted = row.status === 'completed';
  const isFailed = row.status === 'failed';

  return {
    id: row.id.toString(),
    inputPath: row.input_path,
    inputName: row.input_name,
    inputSize: row.input_size,
    inputFormat: row.input_format,
    outputFormat: row.output_format,
    progress: isCompleted ? 100 : 0,
    progressMessage: row.status === 'processing' ? 'Converting…' : row.status,
    result: isCompleted && row.output_path ? {
      outputPath: row.output_path,
      outputSize: row.output_size ?? 0,
      durationMs: row.duration_ms ?? 0,
    } : null,
    error: isFailed ? row.error_message : null,
  };
}

export const useConversionStore = create<ConversionStore>((set, get) => ({
  status: 'idle',
  activeJob: null,
  history: [],

  setStatus: (status) => set({ status }),

  init: async () => {
    await initPromise;
    try {
      const dbHistory = await Repo.getRecentConversions(db, 50);
      set({ history: dbHistory.map(mapDbToActiveJob) });
    } catch (err) {
      console.error('Failed to load conversion history from SQLite:', err);
    }
  },

  startConversion: async (
    inputs: string | Array<{ uri: string; name: string; size: number; format: any; targetFormat?: string }>,
    outputFormat: string,
    maybeOutputFormat?: string
  ) => {
    await initPromise;
    let actualInputs: Array<{ uri: string; name: string; size: number; format: string; targetFormat?: string }> = [];
    let actualOutputFormat = '';

    if (Array.isArray(inputs)) {
      actualInputs = inputs.map(inp => ({
        uri: inp.uri,
        name: inp.name,
        size: inp.size,
        format: typeof inp.format === 'object' ? (inp.format as any).id : inp.format,
        targetFormat: inp.targetFormat
      }));
      actualOutputFormat = outputFormat;
    } else {
      const inputPath = inputs as string;
      const inputFormat = outputFormat;
      actualOutputFormat = maybeOutputFormat as string;
      const info = await getInfoAsync(inputPath);
      const inputName = inputPath.split('/').pop() ?? 'file';
      const inputSize = info.exists ? (info as any).size ?? 0 : 0;
      actualInputs = [{ uri: inputPath, name: inputName, size: inputSize, format: inputFormat }];
    }

    if (actualOutputFormat === 'zip') {
      const startTime = Date.now();
      const isBatch = actualInputs.length > 1;
      const totalSize = actualInputs.reduce((acc, curr) => acc + curr.size, 0);
      const parentName = isBatch ? `Archive.zip` : `${actualInputs[0].name.split('.')[0]}.zip`;

      const dbId = await Repo.insertConversion(db, {
        input_name: parentName,
        input_path: actualInputs[0].uri,
        input_size: totalSize,
        input_format: 'multiple',
        output_format: 'zip',
        status: 'processing',
        engine: 'js',
      }).catch(() => 0);

      const job: ActiveJob = {
        id: dbId > 0 ? dbId.toString() : Date.now().toString(),
        inputPath: actualInputs[0].uri,
        inputName: parentName,
        inputSize: totalSize,
        inputFormat: 'multiple',
        outputFormat: 'zip',
        progress: 0,
        progressMessage: 'Creating ZIP archive offline…',
        result: null,
        error: null,
        inputs: actualInputs,
        outputs: [],
      };

      set({ status: 'converting', activeJob: job });

      try {
        const zip = new JSZip();
        
        for (let i = 0; i < actualInputs.length; i++) {
          const input = actualInputs[i];
          set(state => ({
            activeJob: state.activeJob
              ? { ...state.activeJob, progress: Math.round((i * 100) / actualInputs.length), progressMessage: `Packing ${input.name}…` }
              : null,
          }));

          const fileContent = await readAsStringAsync(input.uri, { encoding: EncodingType.Base64 });
          zip.file(input.name, fileContent, { base64: true });
        }

        set(state => ({
          activeJob: state.activeJob ? { ...state.activeJob, progress: 90, progressMessage: 'Saving ZIP archive…' } : null,
        }));

        const zipBase64 = await zip.generateAsync({ type: 'base64' });
        const safeArchiveName = parentName.replace(/\s+/g, '_').replace(/\.zip$/i, '');
        const outDir = documentDirectory + 'converted/';
        await makeDirectoryAsync(outDir, { intermediates: true }).catch(() => {});
        const outputPath = `${outDir}${safeArchiveName}.zip`;
        
        await writeAsStringAsync(outputPath, zipBase64, { encoding: EncodingType.Base64 });
        
        const info = await getInfoAsync(outputPath);
        const outputSize = info.exists ? (info as any).size ?? 0 : 0;
        
        const result: ConversionResult = {
          outputPath,
          outputSize,
          durationMs: Date.now() - startTime,
        };

        if (dbId > 0) {
          await Repo.updateConversionStatus(db, dbId, 'completed', {
            output_name: safeArchiveName + '.zip',
            output_path: outputPath,
            output_size: outputSize,
            duration_ms: Date.now() - startTime,
          }).catch(console.error);
        }

        const dbHistory = await Repo.getRecentConversions(db, 50).catch(() => []);
        set({
          status: 'done',
          activeJob: {
            ...job,
            progress: 100,
            result,
            outputs: [{
              name: safeArchiveName + '.zip',
              uri: outputPath,
              size: outputSize,
              durationMs: Date.now() - startTime,
            }],
            error: null,
          },
          history: dbHistory.map(mapDbToActiveJob),
        });
        return;
      } catch (err: any) {
        const errMsg = err?.message ?? 'Unknown error';
        if (dbId > 0) {
          await Repo.updateConversionStatus(db, dbId, 'failed', { error_message: errMsg }).catch(console.error);
        }
        const dbHistory = await Repo.getRecentConversions(db, 50).catch(() => []);
        set({
          status: 'error',
          activeJob: { ...job, error: errMsg },
          history: dbHistory.map(mapDbToActiveJob),
        });
        return;
      }
    }

    const isBatch = actualInputs.length > 1;
    const totalSize = actualInputs.reduce((acc, curr) => acc + curr.size, 0);
    const parentName = isBatch ? `Batch Conversion (${actualInputs.length} files)` : actualInputs[0].name;
    const parentFormat = typeof actualInputs[0].format === 'object'
      ? (actualInputs[0].format as any).id
      : actualInputs[0].format;

    const dbIds: number[] = [];
    for (const input of actualInputs) {
      try {
        const dbId = await Repo.insertConversion(db, {
          input_name: input.name,
          input_path: input.uri,
          input_size: input.size,
          input_format: input.format,
          output_format: input.targetFormat || actualOutputFormat,
          status: 'processing',
          engine: 'js',
        });
        dbIds.push(dbId);
      } catch (err) {
        console.error('Failed to insert conversion row:', err);
        dbIds.push(0);
      }
    }

    const job: ActiveJob = {
      id: dbIds[0] > 0 ? dbIds[0].toString() : Date.now().toString(),
      inputPath: actualInputs[0].uri,
      inputName: parentName,
      inputSize: totalSize,
      inputFormat: parentFormat,
      outputFormat: actualOutputFormat,
      progress: 0,
      progressMessage: 'Starting batch conversion…',
      result: null,
      error: null,
      inputs: actualInputs,
      outputs: [],
    };

    set({ status: 'converting', activeJob: job });

    const completedOutputs: Array<{ name: string; uri: string; size: number; durationMs: number }> = [];

    try {
      for (let i = 0; i < actualInputs.length; i++) {
        const input = actualInputs[i];
        const dbId = dbIds[i];
        const fileOutputFormat = input.targetFormat || actualOutputFormat;

        set(state => ({
          activeJob: state.activeJob
            ? { ...state.activeJob, progressMessage: `Converting [${i + 1}/${actualInputs.length}] ${input.name}…` }
            : null,
        }));

        const result = await runConversion({
          id: dbId > 0 ? dbId.toString() : `${job.id}_${i}`,
          inputPath: input.uri,
          inputFormat: input.format,
          outputFormat: fileOutputFormat,
          onProgress: (pct, message) => {
            const overallPct = Math.round((i * 100 + pct) / actualInputs.length);
            set(state => ({
              activeJob: state.activeJob
                ? {
                    ...state.activeJob,
                    progress: overallPct,
                    progressMessage: `[${i + 1}/${actualInputs.length}] ${input.name}: ${message}`,
                  }
                : null,
            }));
          },
        });

        completedOutputs.push({
          name: result.outputPath.split('/').pop() ?? 'output',
          uri: result.outputPath,
          size: result.outputSize,
          durationMs: result.durationMs,
        });

        if (dbId > 0) {
          await Repo.updateConversionStatus(db, dbId, 'completed', {
            output_name: result.outputPath.split('/').pop() ?? 'output',
            output_path: result.outputPath,
            output_size: result.outputSize,
            duration_ms: result.durationMs,
          });
        }
      }

      const totalDuration = completedOutputs.reduce((acc, curr) => acc + curr.durationMs, 0);
      const totalOutputSize = completedOutputs.reduce((acc, curr) => acc + curr.size, 0);

      const finalResult: ConversionResult = {
        outputPath: completedOutputs[0].uri,
        outputSize: totalOutputSize,
        durationMs: totalDuration,
      };

      const dbHistory = await Repo.getRecentConversions(db, 50);
      set({
        status: 'done',
        activeJob: {
          ...job,
          progress: 100,
          result: finalResult,
          outputs: completedOutputs,
          error: null,
        },
        history: dbHistory.map(mapDbToActiveJob),
      });
    } catch (err: any) {
      const errMsg = err?.message ?? 'Unknown error';

      for (let i = 0; i < actualInputs.length; i++) {
        const dbId = dbIds[i];
        if (dbId > 0 && !completedOutputs[i]) {
          await Repo.updateConversionStatus(db, dbId, 'failed', {
            error_message: errMsg,
          });
        }
      }

      const dbHistory = await Repo.getRecentConversions(db, 50);
      set({
        status: 'error',
        activeJob: { ...job, error: errMsg, outputs: completedOutputs },
        history: dbHistory.map(mapDbToActiveJob),
      });
    }
  },

  resetJob: () => set({ status: 'idle', activeJob: null }),

  clearHistory: async () => {
    await initPromise;
    try {
      await Repo.clearHistory(db);
      set({ history: [] });
    } catch (err) {
      console.error('Failed to clear conversion history:', err);
    }
  },
}));
