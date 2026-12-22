export type WorkoutStatus = 'TRAINING' | 'REST'

export type RepsSet = {
    reps: number
}

export type TimeSet = {
    durationSeconds: number
}

type WorkoutExerciseBase = {
    id: string
    name: string
    plannedSets: number
}

export type WorkoutExercise =
    | (WorkoutExerciseBase & {
        type: 'REPS'
        sets: RepsSet[]
    })
    | (WorkoutExerciseBase & {
        type: 'TIME'
        sets: TimeSet[]
    })

export type Workout = {
    id: string
    userId: string
    date: string
    status: WorkoutStatus

    templateId: string | null
    templateName: string | null

    exercises: WorkoutExercise[]

    createdAt: string
    updatedAt: string
}