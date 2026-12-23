import type {
    Workout,
    WorkoutExercise,
    WorkoutStatus,
} from './workout.types'

const workouts: Workout[] = []

export function findWorkoutByDate(
    userId: string,
    date: string,
) {
    return workouts.find(
        (workout) =>
            workout.userId === userId &&
            workout.date === date,
    )
}

export function findWorkoutById(
    userId: string,
    workoutId: string,
) {
    return workouts.find(
        (workout) =>
            workout.id === workoutId &&
            workout.userId === userId,
    )
}

export function createWorkout(workout: Workout) {
    workouts.push(workout)

    return workout
}

export function findWorkoutByDateRange(
    userId: string,
    from: string,
    to: string,
) {
    return workouts.filter(
        (workout) =>
            workout.userId === userId &&
        workout.date >= from &&
        workout.date <= to,
    )
}

export function updateWorkout(
    workout: Workout,
    status: WorkoutStatus,
) {
    workout.status = status
    workout.updatedAt = new Date().toISOString()

    return workout
}

export function applyTemplateToWorkout(
    workout: Workout,
    data: {
        templateId: string
        templateName: string
        exercises: WorkoutExercise[]
    },
) {
    workout.templateId = data.templateId
    workout.templateName = data.templateName
    workout.exercises = data.exercises
    workout.updatedAt = new Date().toISOString()

    return workout
}

export function deleteWorkout(
    userId: string,
    workoutId: string
) {
    const workoutIndex = workouts.findIndex(
        (workout) =>
            workout.id === workoutId &&
            workout.userId === userId,
    )

    if (workoutIndex === -1) {
        return false
    }

    workouts.splice(workoutIndex, 1)

    return true
}