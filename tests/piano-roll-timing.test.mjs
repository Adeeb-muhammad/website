import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  MIN_NOTE_STEPS,
  validateProject,
} from '../music-studio-src/src/utils/projectValidation.ts';
import {
  noteDurationSeconds,
  noteStartsInStep,
  notesStartingInStep,
  stepSeconds,
} from '../music-studio-src/src/audio/timing.ts';

const synthParams = {
  osc1Waveform: 'triangle', osc1Octave: 0, osc1Level: 0.9,
  osc2Waveform: 'sine', osc2Octave: 1, osc2Detune: 3, osc2Level: 0.2,
  filterType: 'lowpass', filterCutoff: 4500, filterQ: 0.6, filterEnvAmount: 0.12,
  attack: 0.002, decay: 1.8, sustain: 0, release: 1.4, volume: 0.8,
};

function projectWithNotes(notes) {
  return {
    bpm: 120,
    currentPatternId: 'pattern-1',
    channels: [{
      id: 'ch-synth', name: 'Lead', kind: 'synth', color: '#FF3DBE',
      mixerTrackId: 'track-synth', synthParams,
    }],
    mixerTracks: [
      { id: 'track-synth', name: 'Lead', volume: 0.8, pan: 0, mute: false, solo: false, effects: [] },
      { id: 'track-master', name: 'Master', volume: 0.85, pan: 0, mute: false, solo: false, effects: [] },
    ],
    patterns: [{
      id: 'pattern-1', name: 'Pattern 1', bars: 1,
      steps: { 'ch-synth': Array.from({ length: 16 }, () => ({ on: false, velocity: 100 })) },
      notes,
    }],
    song: { tracks: [{ id: 'song-track-1', clips: [] }] },
  };
}

const note = (id, startStep, lengthSteps) => ({
  id, channelId: 'ch-synth', pitch: 60, startStep, lengthSteps, velocity: 100,
});

/* 1/32 = 0.5 步；1/8T = 4/3 步；末格 1/32 正好贴住 Pattern 结尾 */
const fractionalNotes = [
  note('n-32', 0.5, 0.5),
  note('n-trip', 4 / 3, 4 / 3),
  note('n-last', 15.5, 0.5),
];

test('1/32 and 1/8T notes survive export and re-import with exact timing', () => {
  const exported = JSON.parse(JSON.stringify(projectWithNotes(fractionalNotes)));
  const parsed = validateProject(exported);
  assert.deepEqual(parsed.patterns[0].notes, fractionalNotes);
  assert.equal(MIN_NOTE_STEPS, 0.5);
});

test('fractional notes that leave the pattern are still rejected', () => {
  assert.throws(
    () => validateProject(projectWithNotes([note('n-over', 15.5, 1)])),
    /extends past/,
  );
  assert.throws(
    () => validateProject(projectWithNotes([note('n-short', 0, 0.25)])),
    /lengthSteps/,
  );
  assert.throws(
    () => validateProject(projectWithNotes([note('n-neg', -0.5, 0.5)])),
    /startStep/,
  );
});

test('a 1/32 note triggers at the half-step offset inside its 16th window', () => {
  const secPerStep = stepSeconds(120);
  const events = notesStartingInStep(fractionalNotes, 0, 10, secPerStep);
  assert.equal(events.length, 1);
  assert.equal(events[0].note.id, 'n-32');
  assert.equal(events[0].time, 10 + 0.5 * secPerStep);
  assert.equal(events[0].durationSeconds, 0.5 * secPerStep);
});

test('a 1/8T note triggers in the window that contains it, at the triplet offset', () => {
  const secPerStep = stepSeconds(120);
  const events = notesStartingInStep(fractionalNotes, 1, 20, secPerStep);
  assert.equal(events.length, 1);
  assert.equal(events[0].note.id, 'n-trip');
  assert.ok(Math.abs(events[0].time - (20 + (4 / 3 - 1) * secPerStep)) < 1e-12);
  assert.ok(Math.abs(events[0].durationSeconds - (4 / 3) * secPerStep) < 1e-12);
});

test('integer notes still trigger exactly on their own step, once', () => {
  const secPerStep = stepSeconds(120);
  const integerNotes = [note('n-4', 4, 1)];
  assert.equal(notesStartingInStep(integerNotes, 3, 0, secPerStep).length, 0);
  const at4 = notesStartingInStep(integerNotes, 4, 1, secPerStep);
  assert.equal(at4.length, 1);
  assert.equal(at4[0].time, 1);
  assert.equal(at4[0].durationSeconds, secPerStep);
});

test('every note lands in exactly one window across a full pattern', () => {
  const secPerStep = stepSeconds(120);
  const all = [...fractionalNotes, note('n-0', 0, 1), note('n-8', 8, 2)];
  const hits = new Map();
  for (let step = 0; step < 16; step++) {
    for (const event of notesStartingInStep(all, step, 0, secPerStep)) {
      hits.set(event.note.id, (hits.get(event.note.id) ?? 0) + 1);
    }
  }
  assert.deepEqual([...hits.keys()].sort(), all.map((n) => n.id).sort());
  assert.ok([...hits.values()].every((count) => count === 1));
});

test('the window boundary does not leak into the next step', () => {
  assert.equal(noteStartsInStep(1, 0), false);
  assert.equal(noteStartsInStep(1 - 1e-9, 0), false);
  assert.equal(noteStartsInStep(0.9999, 0), true);
  assert.equal(noteStartsInStep(0.5, 0), true);
  assert.equal(noteStartsInStep(4 / 3, 1), true);
  assert.equal(noteStartsInStep(4 / 3, 2), false);
});

test('note duration keeps a 1/32 note half a step long', () => {
  assert.equal(noteDurationSeconds(0.5, 0.125), 0.0625);
  assert.equal(noteDurationSeconds(1, 0.125), 0.125);
  assert.equal(noteDurationSeconds(0, 0.125), 0.00125);
});

test('live playback and WAV export both use the shared fractional scheduler', () => {
  const engine = readFileSync('music-studio-src/src/audio/engine.ts', 'utf8');
  const offline = readFileSync('music-studio-src/src/audio/offlineRender.ts', 'utf8');
  for (const source of [engine, offline]) {
    assert.match(source, /notesStartingInStep\(/);
    assert.doesNotMatch(source, /startStep === /);
    assert.doesNotMatch(source, /startStep !== /);
  }
});
