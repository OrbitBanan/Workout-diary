import type { Response, Request } from 'express'
import {
    createWorkoutDay,
    getWorkouts,
    getWorkout,
    updateWorkoutDay,
    applyWorkoutTemplate,
    deleteWorkoutDay,
} from './workout.service'

function handleWorkoutDateError(
    error: unknown,
    res: Response,
): boolean {
    if (!(error instanceof Error)) {
        return false
    }

    if (error.message === 'INVALID_WORKOUT_DATE') {
        res.status(400).json({
            message: 'Некорректная дата. Используйте формат YYYY-MM-DD'
        })

        return true
    }

    if (error.message === 'INVALID_WORKOUT_DATE_RANGE') {
        res.status(400).json({
            message: 'Дата начала не может быть позже даты окончания'
        })

        return true
    }

    return false
}

export function createWorkoutController(
    req: Request,
    res: Response,
) {
    try {
        if (!req.userId) {
            res.status(401).json({
                message: 'Authorization required',
            })

            return
        }

        const { date, status, templateId } = req.body ?? {}

        const workout = createWorkoutDay({
            userId: req.userId,
            date,
            status,
            templateId,
        })

        res.status(201).json(workout)
    } catch (error) {
        if (handleWorkoutDateError(error, res)) {
            return
        }

        if (error instanceof Error) {
            if (error.message === 'INVALID_WORKOUT_STATUS') {
                res.status(400).json({
                    message: 'Недопустимый статус тренировки',
                })
                
                return
            }

            if (error.message === 'INVALID_TEMPLATE_ID') {
                res.status(400).json({
                    message: 'Некорректный идентификатор шаблона'
                })
            }

            if (error.message === 'TEMPLATE_NOT_ALLOWED_FOR_REST') {
                res.status(400).json({
                    message: 'Нельзя применить шаблон к дню отдыха'
                })
            }

            if (error.message === 'TEMPLATE_NOT_FOUND') {
                res.status(404).json({
                    message: 'Шаблон тренировки не найден'
                })
            }

            if (error.message === 'WORKOUT_ALREADY_EXISTS') {
                res.status(409).json({
                    message: 'Тренировка на эту дату уже существует'
                })

                return
            }
        }
            
        res.status(500).json({
            message: 'Internal server error',
        })
    }
}

export function getWorkoutsController(
    req: Request,
    res: Response,
) {
    try {
        if (!req.userId) {
            res.status(401).json({
                message: 'Authorization required'
            })

            return
        }

        const from = req.query.from
        const to = req.query.to

        if (typeof from !== 'string' || typeof to !== 'string') {
            res.status(400).json({
                message: 'from and to are required'
            })

            return
        }

        const workouts = getWorkouts({
            userId: req.userId,
            from,
            to
        })

        res.status(200).json(workouts)
    } catch (error) {
        if (handleWorkoutDateError(error, res)) {
            return
        }

        res.status(500).json({
            message: 'Iternal server error'
        })
    }
}

export function getWorkoutController(
    req: Request,
    res: Response
) {
    try {
        if (!req.userId) {
            res.status(401).json({
                message: 'Authorization required',
            })

            return
        }

        const { date } = req.params

        if (typeof date !== 'string') {
            res.status(400).json({
                message: 'Date is required',
            })

            return
        }

        const workout = getWorkout({
            userId: req.userId,
            date,
        })

        if (!workout) {
            res.status(404).json({
                message: 'Workout not found'
            })

            return
        }

        res.status(200).json(workout)
    } catch (error) {
        if (handleWorkoutDateError(error, res)) {
            return
        }

        res.status(500).json({
            message: 'Iternal server error'
        })
    }
}

export function updateWorkoutController(
    req: Request,
    res: Response,
) {
    try {
        if (!req.userId) {
            res.status(401).json({
                message: 'Authorization required',
            })

            return
        }

        const { id } = req.params
        const { status } = req.body ?? {}

        if (typeof id !== 'string') {
            res.status(400).json({
                message: 'Workout ID is required',
            })

            return
        }

        const workout = updateWorkoutDay({
            userId: req.userId,
            workoutId: id,
            status,
        })

        res.status(200).json(workout)
    } catch (error) {
        if (error instanceof Error) {
            if (error.message === 'INVALID_WORKOUT_STATUS') {
                res.status(400).json({
                    message: 'Недопустимый статус тренировки',
                })

                return
            }

            if (error.message === 'WORKOUT_HAS_EXERCISES') {
                res.status(409).json({
                    message: 'Нельзя изменить статус на день отдыха, пока тренировка содержит упражнения',
                })

                return
            }

            if (error.message === 'WORKOUT_NOT_FOUND') {
                res.status(404).json({
                    message: 'Workout not found',
                })

                return
            }
        }

        res.status(500).json({
            message: 'Internal server error',
        })
    }
}

export function applyWorkoutTemplateController(
    req: Request,
    res: Response,
) {
    try {
        if (!req.userId) {
            res.status(401).json({
                message: 'Authorization required'
            })

            return
        }

        const { id } = req.params
        const { templateId } = req.body ?? {}

        if (typeof id !== 'string') {
            res.status(400).json({
                message: 'Не указан идентификатор тренировки',
            })

            return
        }

        const workout = applyWorkoutTemplate({
            userId: req.userId,
            workoutId: id,
            templateId,
        })

        res.status(200).json(workout)
    } catch (error) {
        if (error instanceof Error) {
            switch (error.message) {
                case 'INVALID_TEMPLATE_ID':
                    res.status(400).json({
                        message: 'Некорректный идентификатор шаблона',
                    })
                    return

                case 'WORKOUT_NOT_FOUND':
                    res.status(404).json({
                        message: 'Тренировка не найдена',
                    })
                    return

                case 'WORKOUT_IS_REST':
                    res.status(409).json({
                        message: 'Нельзя применить шаблон к дню отдыха',
                    })
                    return

                case 'WORKOUT_HAS_EXERCISES':
                    res.status(409).json({
                        message: 'Тренировка уже содержит упражнения',
                    })
                    return

                case 'TEMPLATE_NOT_FOUND':
                    res.status(404).json({
                        message: 'Шаблон тренировки не найден',
                    })
                    return
            }
        }

        res.status(500).json({
            message: 'Internal server error',
        })
    }
}

export function deleteWorkoutController(
    req: Request,
    res: Response,
) {
    try {
        if (!req.userId) {
            res.status(401).json({
                message: 'Authorization required',
            })

            return
        }

        const { id } = req.params

        if (typeof id !== 'string') {
            res.status(400).json({
                message: 'Workout ID is required',
            })

            return
        }

        deleteWorkoutDay({
            userId: req.userId,
            workoutId: id,
        })

        res.status(204).send()
    } catch (error) {
        if (
            error instanceof Error &&
            error.message === 'WORKOUT_NOT_FOUND'
        ) {
            res.status(404).json({
                message: 'Workout not found',
            })

            return
        }

        res.status(500).json({
            message: 'Internal server Error',
        })
    }
}