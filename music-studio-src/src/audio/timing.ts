/**
 * 16 分音符步进的时间换算（在线引擎与离线渲染共用）。
 *
 * Piano Roll 的吸附档位包含 1/32（0.5 步）与 1/8T（4/3 步），所以音符的
 * startStep / lengthSteps 可以是小数。调度器仍按整数 16 分步推进，但每个
 * 窗口 [step, step + 1) 内起音的音符会按小数偏移落到精确的音频时间。
 *
 * 在线播放与 WAV 导出都调用这里，避免两条路径对小数步做出不同判断。
 */
import type { Note } from '../types/project';

/** 浮点步位置比较容差（吸附值按 1e-6 取整，误差远小于此） */
const EPS = 1e-6;

/** 一个 16 分步的秒数 */
export const stepSeconds = (bpm: number): number => 60 / bpm / 4;

/** 音符起点是否落在 [windowStep, windowStep + 1) 这个 16 分窗口内 */
export const noteStartsInStep = (
  startStep: number,
  windowStep: number,
): boolean =>
  startStep >= windowStep - EPS && startStep < windowStep + 1 - EPS;

/** 音符时值（秒）；最短 0.01 步，避免零长度包络 */
export const noteDurationSeconds = (
  lengthSteps: number,
  secPerStep: number,
): number => Math.max(0.01, lengthSteps) * secPerStep;

export interface StepNoteEvent {
  note: Note;
  /** 精确起音时间（秒，与窗口起点同一时间基准） */
  time: number;
  /** 精确时值（秒） */
  durationSeconds: number;
}

/**
 * 取出在某个整数 16 分窗口内起音的所有音符，并算出精确时间。
 * 1/32 音符偏移 0.5 步，1/8T 音符偏移 1/3 步。
 */
export function notesStartingInStep(
  notes: readonly Note[],
  windowStep: number,
  windowTime: number,
  secPerStep: number,
): StepNoteEvent[] {
  const events: StepNoteEvent[] = [];
  for (const note of notes) {
    if (!noteStartsInStep(note.startStep, windowStep)) continue;
    events.push({
      note,
      time: windowTime + Math.max(0, note.startStep - windowStep) * secPerStep,
      durationSeconds: noteDurationSeconds(note.lengthSteps, secPerStep),
    });
  }
  return events;
}
