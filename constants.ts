import { ActivityLevel, Goal } from './types';

export const APP_NAME = "FitGenius AI";

export const ACTIVITY_LEVEL_DESCRIPTIONS = {
  [ActivityLevel.Sedentary]: "Little or no exercise",
  [ActivityLevel.LightlyActive]: "Light exercise 1-3 days/week",
  [ActivityLevel.ModeratelyActive]: "Moderate exercise 3-5 days/week",
  [ActivityLevel.VeryActive]: "Hard exercise 6-7 days/week",
  [ActivityLevel.ExtraActive]: "Very hard exercise & physical job",
};

export const GOAL_DESCRIPTIONS = {
  [Goal.LoseWeight]: "Focus on caloric deficit and cardio",
  [Goal.BuildMuscle]: "Focus on hypertrophy and protein intake",
  [Goal.Maintain]: "Balance nutrition and activity",
  [Goal.ImproveStamina]: "Focus on endurance training",
};

export const MOCK_WEIGHT_DATA = [
  { date: 'Mon', weight: 80 },
  { date: 'Tue', weight: 79.8 },
  { date: 'Wed', weight: 79.5 },
  { date: 'Thu', weight: 79.2 },
  { date: 'Fri', weight: 79.0 },
  { date: 'Sat', weight: 78.8 },
  { date: 'Sun', weight: 78.5 },
];

export const MOCK_ACTIVITY_DATA = [
  { day: 'Mon', calories: 2100, workoutDuration: 45 },
  { day: 'Tue', calories: 2300, workoutDuration: 60 },
  { day: 'Wed', calories: 1900, workoutDuration: 30 },
  { day: 'Thu', calories: 2200, workoutDuration: 50 },
  { day: 'Fri', calories: 2400, workoutDuration: 75 },
  { day: 'Sat', calories: 2000, workoutDuration: 0 },
  { day: 'Sun', calories: 1800, workoutDuration: 20 },
];
