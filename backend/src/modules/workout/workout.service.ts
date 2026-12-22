import {
    createWorkout,
    findWorkoutByDate,
    findWorkoutByDateRange,
    updateWorkout,
    deleteWorkout
} from './workout.repository'

import type { WorkoutStatus } from './workout.types'

type CreateWorkoutData = {
    userId: string
    date: unknown
    status: unknown
}

type GetWorkoutsData = {
    userId: string
    from: string
    to: string
}

type GetWorkoutData = {
    userId: string
    date: string
}

type UpdateWorkoutData = {
    userId: string
    workoutId: string
    status: unknown
}

type DeleteWorkoutData = {
    userId: string
    workoutId: string
}

function validateWorkoutStatus(
    status: unknown
): WorkoutStatus {
    if (status !== 'TRAINING' && status !== 'REST') {
        throw new Error('INVALID_WORKOUT_STATUS')
    }

    return status
}

function validateWorkoutDate(value: unknown): string {
    if (
        typeof value !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
        throw new Error('INVALID_WORKOUT_DATE')
    }

    const date = new Date(`${value}T00:00:00Z`)

    if (
        Number.isNaN(date.getTime()) ||
        date.toISOString().slice(0, 10) !== value
    ) {
        throw new Error('INVALID_WORKOUT_DATE')
    }

    return value
}

export function createWorkoutDay(data: CreateWorkoutData) {
    const status = validateWorkoutStatus(data.status)
    const date = validateWorkoutDate(data.date)
    
    const existingWorkout = findWorkoutByDate(
        data.userId,
        date
    )

    if (existingWorkout) {
        throw new Error('WORKOUT_ALREADY_EXISTS')
    }

    const now = new Date().toISOString()

    return createWorkout({
        id: crypto.randomUUID(),
        userId: data.userId,
        date,
        status,

        templateId: null,
        templateName: null,

        exercises: [],

        createdAt: now,
        updatedAt: now,
    })
}

export function getWorkouts(data: GetWorkoutsData) {
    const from = validateWorkoutDate(data.from)
    const to = validateWorkoutDate(data.to)

    if (from > to) {
        throw new Error('INVALID_WORKOUT_DATE_RANGE')
    }

    return findWorkoutByDateRange(
        data.userId,
        from,
        to,
    )
}

export function getWorkout(data: GetWorkoutData) {
    const date = validateWorkoutDate(data.date)

    return findWorkoutByDate(
        data.userId,
        date,
    )
}

export function updateWorkoutDay(data: UpdateWorkoutData) {
    const status = validateWorkoutStatus(data.status)
    
    const workout = updateWorkout(
        data.userId,
        data.workoutId,
        status,
    )

    if (!workout) {
        throw new Error('WORKOUT_NOT_FOUND')
    }

    return workout
}

export function deleteWorkoutDay(data: DeleteWorkoutData) {
    const isDeleted = deleteWorkout(
        data.userId,
        data.workoutId,
    )

    if (!isDeleted) {
        throw new Error('WORKOUT_NOT_FOUND')
    }

    return true
}