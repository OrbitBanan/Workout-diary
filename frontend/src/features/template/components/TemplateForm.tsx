import { useState } from 'react'
import ExerciseTypeSelect from '../../../shared/ui/ExerciseTypeSelect/ExerciseTypeSelect'

import type {
    TemplateData,
    TemplateExerciseData,
} from '../types'

type FormExercise = Omit<TemplateExerciseData, 'plannedSets'> & {
    key: string
    plannedSets: number | ''
}

type TemplateFormProps = {
    initialData: TemplateData
    submitLabel: string
    isSubmitting: boolean
    error: string | null
    onSubmit: (data: TemplateData) => Promise<void>
    onCancel: () => void
}

export default function TemplateForm({
    initialData,
    submitLabel,
    isSubmitting,
    error,
    onSubmit,
    onCancel,
}: TemplateFormProps) {
    const [name, setName] = useState(initialData.name)
    const [exercises, setExercises] = useState<FormExercise[]>(
        () =>
            initialData.exercises.map((exercise) => ({
                ...exercise,
                key: crypto.randomUUID(),
            })),
    )
    const [validationError, setValidationError] = useState<string | null>(null)

    function addExercise() {
        setExercises((current) => [
            ...current,
            {
                key: crypto.randomUUID(),
                name: '',
                type: 'REPS',
                plannedSets: 3,
            }
        ])
    }

    function removeExercise(key: string) {
        setExercises((current) =>
            current.filter((exercise) => exercise.key !== key),
        )
    }

    async function handleSubmit(
        event: React.FormEvent<HTMLFormElement>,
    ) {
        event.preventDefault()

        setValidationError(null)

        if (!name.trim()) {
            setValidationError('Введите название шаблона')
            return
        }

        if (exercises.length === 0) {
            setValidationError('Добавьте хотя бы одно упражнение')
            return
        }

        if (exercises.some((exercise) => !exercise.name.trim())) {
            setValidationError('Заполните названия всех упражнений')
            return
        }

        const hasInvalidSets = exercises.some(
            (exercise) =>
                typeof exercise.plannedSets !== 'number' ||
                !Number.isInteger(exercise.plannedSets) ||
                exercise.plannedSets < 1 ||
                exercise.plannedSets > 20,
        )

        if (hasInvalidSets) {
            setValidationError('Количество подходов должно быть от 1 до 20')
            return
        }

        await onSubmit({
            name: name.trim(),
            exercises: exercises.map(
                ({ key, ...exercise }) => ({
                    ...exercise,
                    name: exercise.name.trim(),
                    plannedSets: Number(exercise.plannedSets),
                }),
            ),
        })
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <section className="rounded-xl border border-slate-200 bg-white p-5">
                <label
                    htmlFor="template-name"
                    className="mb-2 block text-sm font-medium"
                >
                Название шаблона
                </label>

                <input
                    id="template-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Например, Грудь и трицепс"
                    maxLength={100}
                    required
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-blue-500"
                />
            </section> 

            <section className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-lg font-semibold">Упражнения</h2>

                    <span className="text-sm text-slate-500">
                        {exercises.length}
                    </span>
                </div>

                {exercises.length === 0 && (
                    <p className="mb-5 text-sm text-slate-500">
                        Пока нет упражнений. Добавь первое упражнение.
                    </p>
                )}

                <div className="space-y-4">
                    {exercises.map((exercise, index) => (
                    <div
                        key={exercise.key}
                        className="rounded-lg border border-slate-200 p-4"
                    >
                        <div className="mb-4 flex items-center justify-between">
                            <h3 className="font-medium">
                                Упражнение {index + 1}
                            </h3>

                            <button
                                type="button"
                                onClick={() => removeExercise(exercise.key)}
                                className="text-sm text-red-500 hover:text-red-600"
                            >
                                Удалить
                            </button>
                        </div>

                    <div className="space-y-4">
                        <div>
                            <label className="mb-2 block text-sm">
                                Название упражнения
                            </label>

                            <input
                                type="text"
                                value={exercise.name}
                                onChange={(event) =>
                                    setExercises((current) =>
                                        current.map((item) =>
                                            item.key === exercise.key
                                            ? { ...item, name: event.target.value }
                                            : item,
                                        ),
                                    )
                                }
                                placeholder="Например, Жим лёжа"
                                required
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-blue-500"
                            />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm">
                                    Тип измерения
                                </label>

                                <ExerciseTypeSelect
                                    value={exercise.type}
                                    onChange={(value) =>
                                        setExercises((current) =>
                                            current.map((item) =>
                                                item.key === exercise.key
                                                ? { ...item, type: value }
                                                : item,
                                            ),
                                        )
                                    }
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm">
                                    Количество подходов
                                </label>

                                <input
                                    type="number"
                                    min={1}
                                    max={20}
                                    step={1}
                                    value={exercise.plannedSets}
                                    onChange={(event) => {
                                        const value = event.target.value

                                        setExercises((current) =>
                                            current.map((item) =>
                                                item.key === exercise.key
                                                    ? {
                                                        ...item,
                                                        plannedSets:
                                                    value === '' ? '' : Number(value),
                                                }
                                            : item,
                                            ),
                                        )
                                    }}
                                    required
                                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={addExercise}
                    className="mt-5 w-full rounded-lg border border-dashed border-blue-400 px-4 py-3 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
                >
                    + Добавить упражнение
                </button>
            </section>

            {(error || validationError) && (
                <p className="text-sm text-red-500">
                    {validationError || error}
                </p>
            )}

            <div className="flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onCancel}
                    disabled={isSubmitting}
                    className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium hover:bg-slate-100 disabled:opacity-50"
                >
                    Отмена
                </button>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isSubmitting ? 'Сохранение...' : submitLabel}
                </button>
            </div>
        </form>
  )
}