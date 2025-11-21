export enum Time {
  Past = 'Past',
  Present = 'Present',
  Future = 'Future'
}

export enum Aspect {
  Simple = 'Simple',
  Continuous = 'Continuous',
  Perfect = 'Perfect',
  PerfectContinuous = 'Perfect Continuous'
}

export enum Voice {
  Active = 'Active',
  Passive = 'Passive'
}

export interface TenseConfig {
  time: Time;
  aspect: Aspect;
  voice: Voice;
}

export interface MathRow {
  label: string;
  color: string;
  cells: string[]; // e.g., ["Time", "Have", "PII"]
}

export interface IntersectionExplanation {
  title: string;
  formula: string;
  description: string;
}

export interface TenseResult {
  name: string;
  matrix: MathRow[]; // The vertical addition table rows
  resultRow: string[]; // The final calculated row
  intersections: IntersectionExplanation[]; // Explanations for "Giao thoa"
  finalFormula: string;
  example: string;
  conceptNotes: { // Specific notes requested by user (E definition, D interaction)
    eDefinition: string;
    dInteraction?: string;
  }
}