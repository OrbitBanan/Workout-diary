import type { Request, Response } from 'express'

import {
    createWorkoutTemplate,
    deleteWorkoutTemplate,
    getTemplate,
    getTemplates,
    updateWorkoutTemplate,
} from './template.service'

function handleTemplateError(
    error: unknown,
    res: Response,
) {
    if (!(error instanceof Error)) {
        return res.status(500).json({
            message: 'Internal server error',
        })
    }

    switch (error.message) {
        case 'TEMPLATE_NOT_FOUND':
            return res.status(404).json({
                message: 'Template not found',
            })

        case 'TEMPLATE_NAME_REQUIRED':
            return res.status(400).json({
                message: 'Template name is required',
            })
        
        case 'TEMPLATE_EXERCISES_REQUIRED':
            return res.status(400).json({
                message: 'At least one exercise is required',
            })

        case 'EXERCISE_NAME_REQUIRED':
            return res.status(400).json({
                message: 'Exercise name is required',
            })

        case 'INVALID_EXERCISE_TYPE':
            return res.status(400).json({
                message: 'Invalid exercise type',
            })

        case 'INVALID_PLANNED_SETS':
            return res.status(400).json({
                message: 'Planned sets must be an integer from 1 to 20',
            })

        default:
            return res.status(500).json({
                message: 'Internal server error',
            })

    }
}

export function getTemplatesController(
    req: Request,
    res: Response,
) {
    if (!req.userId) {
        return res.status(401).json({
            message: 'Authorization required',
        })
    }

    try {
        const templates = getTemplates(req.userId)

        return res.status(200).json(templates)
    } catch (error) {
        return handleTemplateError(error, res)
    }
}

export function getTemplateController(
    req: Request,
    res: Response,
) {
    if (!req.userId) {
        return res.status(401).json({
            message: 'Authorization required',
        })
    }

    if (typeof req.params.id !== 'string') {
        return res.status(400).json({
            message: 'Invalid template id',
        })
    }

    try {
        const template = getTemplate({
            userId: req.userId,
            templateId: req.params.id,
        })

        return res.status(200).json(template)
    } catch (error) {
        return handleTemplateError(error, res)
    }
}

export function createTemplateController(
    req: Request,
    res: Response,
) {
    if (!req.userId) {
        return res.status(401).json({
            message: 'Authorization required',
        })
    }

    const { name, exercises } = req.body

    if (
        typeof name !== 'string' ||
        !Array.isArray(exercises)
    ) {
        return res.status(400).json({
            message: 'Invalid template data',
        })
    }

    try {
        const template = createWorkoutTemplate({
            userId: req.userId,
            name,
            exercises,
        })

        return res.status(201).json(template)
    } catch (error) {
        return handleTemplateError(error, res)
    }
}

export function updateTemplateController(
    req: Request,
    res: Response,
) {
    if (!req.userId) {
        return res.status(401).json({
            message: 'Authorization required',
        })
    }

    if (typeof req.params.id !== 'string') {
        return res.status(400).json({
            message: 'Invalid template id',
        })
    }

    const { name, exercises } = req.body

    if (
        typeof name !== 'string' ||
        !Array.isArray(exercises)
    ) {
        return res.status(400).json({
            message: 'Invalid template data',
        })
    }

    try {
        const template = updateWorkoutTemplate({
            userId: req.userId,
            templateId: req.params.id,
            name,
            exercises,
        })

        return res.status(200).json(template)
    } catch (error) {
        return handleTemplateError(error, res)
    }
}

export function deleteTemplateController(
    req: Request,
    res: Response,
) {
    if (!req.userId) {
        return res.status(401).json({
            message: 'Authorization required',
        })
    }

    if (typeof req.params.id !== 'string') {
        return res.status(400).json({
            message: 'Invalid template id',
        })
    }
    
    try {
        deleteWorkoutTemplate({
            userId: req.userId,
            templateId: req.params.id,
        })

        return res.status(204).send()
    } catch (error) {
        return handleTemplateError(error, res)
    }
}