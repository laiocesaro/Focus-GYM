export interface WorkoutLog {
  date: string; // YYYY-MM-DD
  muscleGroups: string[]; // ['Peito', 'Triceps', etc.]
  weightKg?: number;
  durationMinutes?: number;
  notes?: string;
  completed: boolean;
}

export interface ProgressPhoto {
  id: string;
  date: string; // YYYY-MM-DD
  imageUri: string; // Base64 data url or standard image placeholder
  weightKg?: number;
  notes?: string;
  muscleGroups?: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  avatarUrl: string;
  points: number;
  streakDays: number;
  lastActive: string; // YYYY-MM-DD or time ago
  isCurrentUser: boolean;
  statusMessage?: string;
}

export interface ActiveWorkout {
  id: string;
  name: string;
  exercises: {
    id: string;
    name: string;
    sets: { reps: number; weight: number; completed: boolean }[];
  }[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
  icon: string; // Lucide icon name
  points: number;
}
