import {
    createWorkout,
    findWorkoutByDate,
    findWorkoutById,
    findWorkoutByDateRange,
    updateWorkout,
    applyTemplateToWorkout,
    deleteWorkout,
} from './workout.repository'

import type {
    WorkoutExercise,
    WorkoutStatus
} from './workout.types'

import type {
    TemplateExercise,
} from '../template/template.types'

import { getTemplate } from '../template/template.service'

type CreateWorkoutData = {
    userId: string
    date: unknown
    status: unknown
    templateId?: unknown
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

type ApplyWorkoutTemplateData = {
    userId: string
    workoutId: string
    templateId: unknown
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

function createWorkoutExercisesSnapshot(
    exercises: TemplateExercise[],
): WorkoutExercise[] {
    return exercises.map((exercise): WorkoutExercise => {
        const baseExercise = {
            id: crypto.randomUUID(),
            name: exercise.name,
            plannedSets: exercise.plannedSets,
        }

        if (exercise.type === 'REPS') {
            return {
                ...baseExercise,
                type: 'REPS',
                sets: [],
            }
        }

        return {
            ...baseExercise,
            type: 'TIME',
            sets: [],
        }
    })
}

function validateTemplateId(
    value: unknown,
): string | null {
    if (value === undefined || value === null) {
        return null
    }

    if (typeof value !== 'string' || !value.trim()) {
        throw new Error('INVALID_TEMPLATE_ID')
    }

    return value.trim()
}

export function createWorkoutDay(data: CreateWorkoutData) {
    const status = validateWorkoutStatus(data.status)
    const date = validateWorkoutDate(data.date)
    const templateId = validateTemplateId(data.templateId)

    if (status === 'REST' && templateId !== null) {
        throw new Error('TEMPLATE_NOT_ALLOWED_FOR_REST')
    }
    
    const existingWorkout = findWorkoutByDate(
        data.userId,
        date
    )

    if (existingWorkout) {
        throw new Error('WORKOUT_ALREADY_EXISTS')
    }

    const template = templateId !== null
        ? getTemplate({
            userId: data.userId,
            templateId,
        })
        : null

    const exercises = template
        ? createWorkoutExercisesSnapshot(template.exercises)
        : []

    const now = new Date().toISOString()

    return createWorkout({
        id: crypto.randomUUID(),
        userId: data.userId,
        date,
        status,

        templateId: template?.id ?? null,
        templateName: template?.name ?? null,

        exercises,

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
    
    const workout = findWorkoutById(
        data.userId,
        data.workoutId,
    )

    if (!workout) {
        throw new Error('WORKOUT_NOT_FOUND')
    }

    if (
        status === 'REST' &&
        workout.exercises.length > 0
    ) {
        throw new Error('WORKOUT_HAS_EXERCISES')
    }

    return updateWorkout(workout, status)
}

export function applyWorkoutTemplate(
    data: ApplyWorkoutTemplateData,
) {
    const templateId = validateTemplateId(data.templateId)

    if (templateId === null) {
        throw new Error('INVALID_TEMPLATE_ID')
    }

    const workout = findWorkoutById(
        data.userId,
        data.workoutId,
    )

    if (!workout) {
        throw new Error('WORKOUT_NOT_FOUND')
    }

    if (workout.status === 'REST') {
        throw new Error('WORKOUT_IS_REST')
    }

    if (workout.exercises.length > 0) {
        throw new Error('WORKOUT_HAS_EXERCISES')
    }

    const template = getTemplate({
        userId: data.userId,
        templateId,
    })

    const exercises = createWorkoutExercisesSnapshot(
        template.exercises,
    )

    return applyTemplateToWorkout(workout, {
        templateId: template.id,
        templateName: template.name,
        exercises,
    })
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