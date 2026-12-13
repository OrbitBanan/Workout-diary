import type { ExerciseType } from '../../shared/types/workout'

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

export type TemplateExerciseData = Omit<TemplateExercise, 'id'>

export type TemplateData = {
    name: string
    exercises: TemplateExerciseData[]
}