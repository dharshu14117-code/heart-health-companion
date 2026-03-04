export interface MedicalHistory {
  age: number;
  gender: 'female' | 'male' | 'other';
  diabetes: boolean;
  highBP: boolean;
  highCholesterol: boolean;
  thyroid: boolean;
  pcos: boolean;
  smoking: 'never' | 'former' | 'current';
  alcohol: 'none' | 'occasional' | 'regular';
  activity: 'low' | 'moderate' | 'high';
  stress: 'low' | 'moderate' | 'high';
  familyHistory: boolean;
  earlyHeartAttack: boolean;
}

export interface Symptoms {
  chestPain: boolean;
  tightness: boolean;
  leftArm: boolean;
  rightArm: boolean;
  jaw: boolean;
  upperBack: boolean;
  shoulder: boolean;
  shortBreath: boolean;
  coldSweat: boolean;
  dizziness: boolean;
  fainting: boolean;
  nausea: boolean;
  indigestion: boolean;
  abdominal: boolean;
  fatigue: boolean;
  anxiety: boolean;
  sudden: boolean;
  restOrActivity: 'rest' | 'activity';
  duration: number;
}

export function calculateMedicalScore(history: MedicalHistory): number {
  let score = 0;
  if (history.diabetes) score += 10;
  if (history.highBP) score += 10;
  if (history.smoking === 'current') score += 10;
  else if (history.smoking === 'former') score += 5;
  if (history.familyHistory) score += 10;
  if (history.earlyHeartAttack) score += 5;
  const ageThreshold = history.gender === 'female' ? 45 : 40;
  if (history.age > ageThreshold) score += 10;
  if (history.highCholesterol) score += 5;
  if (history.thyroid) score += 3;
  if (history.pcos && history.gender === 'female') score += 5;
  if (history.stress === 'high') score += 5;
  else if (history.stress === 'moderate') score += 2;
  if (history.activity === 'low') score += 3;
  if (history.alcohol === 'regular') score += 3;
  return Math.min(score, 50);
}

export function calculateSymptomScore(symptoms: Symptoms): number {
  let score = 0;
  if (symptoms.chestPain) score += 15;
  if (symptoms.shortBreath) score += 10;
  if (symptoms.leftArm || symptoms.jaw) score += 10;
  if (symptoms.coldSweat || symptoms.dizziness) score += 10;
  if (symptoms.fatigue || symptoms.nausea) score += 5;
  if (symptoms.tightness) score += 5;
  if (symptoms.fainting) score += 5;
  if (symptoms.anxiety) score += 3;
  if (symptoms.sudden) score += 5;
  if (symptoms.upperBack || symptoms.shoulder) score += 3;
  if (symptoms.rightArm) score += 2;
  if (symptoms.indigestion || symptoms.abdominal) score += 2;
  return Math.min(score, 50);
}

export function getRiskLevel(totalScore: number): 'low' | 'moderate' | 'high' | 'critical' {
  if (totalScore <= 20) return 'low';
  if (totalScore <= 50) return 'moderate';
  if (totalScore <= 75) return 'high';
  return 'critical';
}

export const defaultMedicalHistory: MedicalHistory = {
  age: 30,
  gender: 'female',
  diabetes: false,
  highBP: false,
  highCholesterol: false,
  thyroid: false,
  pcos: false,
  smoking: 'never',
  alcohol: 'none',
  activity: 'moderate',
  stress: 'low',
  familyHistory: false,
  earlyHeartAttack: false,
};

export const defaultSymptoms: Symptoms = {
  chestPain: false,
  tightness: false,
  leftArm: false,
  rightArm: false,
  jaw: false,
  upperBack: false,
  shoulder: false,
  shortBreath: false,
  coldSweat: false,
  dizziness: false,
  fainting: false,
  nausea: false,
  indigestion: false,
  abdominal: false,
  fatigue: false,
  anxiety: false,
  sudden: false,
  restOrActivity: 'rest',
  duration: 0,
};
