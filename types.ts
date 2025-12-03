export enum Gender {
  Male = 'Male',
  Female = 'Female',
  Other = 'Other',
}

export enum ActivityLevel {
  Sedentary = 'Sedentary',
  LightlyActive = 'Lightly Active',
  ModeratelyActive = 'Moderately Active',
  VeryActive = 'Very Active',
  ExtraActive = 'Extra Active',
}

export enum Goal {
  LoseWeight = 'Lose Weight',
  BuildMuscle = 'Build Muscle',
  Maintain = 'Maintain Weight',
  ImproveStamina = 'Improve Stamina',
}

export interface UserProfile {
  name: string;
  age: number;
  height: number; // in cm
  weight: number; // in kg
  gender: Gender;
  activityLevel: ActivityLevel;
  goal: Goal;
  limitations?: string;
  onboardingComplete: boolean;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface DailyStat {
  day: string;
  calories: number;
  workoutDuration: number; // minutes
}

export interface WeightEntry {
  date: string;
  weight: number;
}
