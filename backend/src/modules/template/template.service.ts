import {
    createTemplate,
    deleteTemplate,
    findTemplateById,
    findTemplatesByUser,
    updateTemplate,
} from './template.repository'

import type {
    TemplateExercise,
    WorkoutTemplate,
} from './template.types'

type CreateTemplateExercise = Omit<TemplateExercise, 'id'>

type CreateTemplateData = {
    userId: string
    name: string
    exercises: CreateTemplateExercise[]
}

type UpdateTemplateData = {
    userId: string
    templateId: string
    name: string
    exercises: CreateTemplateExercise[]
}

type GetTemplateData = {
    userId: string
    templateId: string
}

type DeleteTemplateData = {
    userId: string
    templateId: string
}

function validateTemplateData(
    name: string,
    exercises: CreateTemplateExercise[]
) {
    if (!name.trim()) {
        throw new Error('TEMPLATE_NAME_REQUIRED')
    }

    if (!Array.isArray(exercises) || exercises.length === 0) {
        throw new Error('TEMPLATE_EXERCISES_REQUIRED')
    }

    for (const exercise of exercises) {
        if (!exercise.name.trim()) {
            throw new Error('EXERCISE_NAME_REQUIRED')
        }

        if (
            exercise.type !== 'REPS' &&
            exercise.type !== 'TIME'
        ) {
            throw new Error('INVALID_EXERCISE_TYPE')
        }

        if (
            !Number.isInteger(exercise.plannedSets) ||
            exercise.plannedSets < 1 ||
            exercise.plannedSets > 20
        ) {
            throw new Error('INVALID_PLANNED_SETS')
        }
    }
}

function createExercises(
    exercises: CreateTemplateExercise[],
): TemplateExercise[] {
    return exercises.map((exercise) => ({
        id: crypto.randomUUID(),
        name: exercise.name.trim(),
        type: exercise.type,
        plannedSets: exercise.plannedSets,
    }))
}

export function getTemplates(userId: string) {
    return findTemplatesByUser(userId)
}

export function getTemplate(data: GetTemplateData) {
    const template = findTemplateById(
        data.userId,
        data.templateId,
    )

    if (!template) {
        throw new Error('TEMPLATE_NOT_FOUND')
    }

    return template
}

export function createWorkoutTemplate(
    data: CreateTemplateData,
) {
    validateTemplateData(data.name, data.exercises)

    const now = new Date().toISOString()

    const template: WorkoutTemplate = {
        id: crypto.randomUUID(),
        userId: data.userId,
        name: data.name.trim(),
        exercises: createExercises(data.exercises),
        createdAt: now,
        updatedAt: now,
    }

    return createTemplate(template)
}

export function updateWorkoutTemplate(
    data: UpdateTemplateData,
) {
    validateTemplateData(data.name, data.exercises)

    const template = updateTemplate(
        data.userId,
        data.templateId,
        {
            name: data.name.trim(),
            exercises: createExercises(data.exercises),
        },
    )

    if (!template) {
        throw new Error('TEMPLATE_NOT_FOUND')
    }

    return template
}

export function deleteWorkoutTemplate(
    data: DeleteTemplateData,
) {
    const deleted = deleteTemplate(
        data.userId,
        data.templateId,
    )

    if (!deleted) {
        throw new Error('TEMPLATE_NOT_FOUND')
    }

    return true
}