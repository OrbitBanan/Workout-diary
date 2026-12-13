export type ExerciseType = 'REPS' | 'TIME'

export type TemplateExercise = {
    id: string
    name: string
    type: ExerciseType
    plannedSets: number
}

export type WorkoutTemplate = {
    id: string
    userId: string
    name: string
    exercises: TemplateExercise[]
    createdAt: string
    updatedAt: string
}