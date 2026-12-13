import type { WorkoutTemplate } from './template.types'

const templates: WorkoutTemplate[] = []

export function findTemplatesByUser(userId: string) {
    return templates.filter(
        (template) => template.userId === userId,
    )
}

export function findTemplateById(
    userId: string,
    templateId: string,
) {
    return templates.find(
        (template) =>
            template.userId === userId &&
            template.id === templateId, 
    )
}

export function createTemplate(template: WorkoutTemplate) {
    templates.push(template)

    return template
}

export function updateTemplate(
    userId: string,
    templateId: string,
    data: Pick<WorkoutTemplate, 'name' | 'exercises'>,
) {
    const template = findTemplateById(userId, templateId)

    if (!template) {
        return undefined
    }

    template.name = data.name
    template.exercises = data.exercises
    template.updatedAt = new Date().toISOString()

    return template
}

export function deleteTemplate(
    userId: string,
    templateId: string,
) {
    const index = templates.findIndex(
        (template) =>
            template.userId === userId &&
            template.id === templateId,
    )

    if (index === -1) {
        return false
    }

    templates.splice(index, 1)

    return true
}