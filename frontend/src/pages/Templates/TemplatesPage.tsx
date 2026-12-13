import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { deleteTemplate, getTemplates } from '../../features/template/api'
import Modal from '../../shared/ui/Modal/Modal'

import type { WorkoutTemplate } from '../../features/template/types'

export default function TemplatesPage() {
const navigate = useNavigate()

    const [templates, setTemplates] = useState<WorkoutTemplate[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [selectedTemplate, setSelectedTemplate] = useState<WorkoutTemplate | null>(null)
    const [isDeleting, setIsDeleting] = useState(false)
    const [deleteError, setDeleteError] = useState<string | null>(null)

    useEffect(() => {
        async function loadTemplates() {
            try {
                const data = await getTemplates()
                setTemplates(data)
            } catch {
                setError('Не удалось загрузить шаблоны')
            } finally {
                setIsLoading(false)
            }
        }

        loadTemplates()
    }, [])

    function openDeleteDialog(template: WorkoutTemplate) {
        setSelectedTemplate(template)
        setDeleteError(null)
    }

    function closeDeleteDialog() {
        if (isDeleting) return

        setSelectedTemplate(null)
        setDeleteError(null)
    }

    async function handleDeleteTemplate() {
        if (!selectedTemplate) return

        setIsDeleting(true)
        setDeleteError(null)

        try {
            await deleteTemplate(selectedTemplate.id)

            setTemplates((current) =>
                current.filter(
                    (template) => template.id !== selectedTemplate.id,
                ),
            )

            setSelectedTemplate(null)
        } catch (error) {
            setDeleteError(
                error instanceof Error
                    ? error.message
                    : 'Не удалось удалить шаблон',
            )
        } finally {
            setIsDeleting(false)
        }
    }

    if (isLoading) {
        return <div className='p-6'>Загрузка шаблонов...</div>
    }

    if (error) {
        return <div className='p-6 text-red-500'>{error}</div>
    }

    return (
        <main className='min-h-screen bg-slate-50 p-6 text-slate-900'>
            <div className='mx-auto max-w-5xl'>
                <div className='mb-8 flex items-center justify-between'>
                    <h1 className='text-2xl font-bold'>
                        Мои шаблоны
                    </h1>

                    <button
                        onClick={() => navigate('/app/templates/new')}
                        className='rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700'
                    >
                        Создать шаблон
                    </button>
                </div>

                {templates.length === 0 ? (
                    <div className='rounded-xl border border-slate-200 bg-white p-8 text-center'>
                        <p className='mb-4 text-slate-500 dark:text-slate-400'>
                            У тебя пока нет шаблонов тренировок
                        </p>

                        <button
                            onClick={() => navigate('/app/templates/new')}
                            className='rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700'
                        >
                            Создать первый шаблон
                        </button>
                    </div>
                ): (
                    <div className='grid gap-4 sm:grid-cols-2'>
                        {templates.map((template) => (
                            <article
                                key={template.id}
                                className='rounded-xl border border-slate-200 bg-white p-5'
                            >
                                <h2 className='mb-3 text-lg font-semibold'>
                                    {template.name}
                                </h2>

                                <p className='mb-3 text-sm text-slate-500'>
                                    Упражнений: {template.exercises.length}
                                </p>

                                <ul className='space-y-2'>
                                    {template.exercises.map((exercise) => (
                                        <li
                                            key={exercise.id}
                                            className='flex justify-between gap-4 text-sm'
                                        >
                                            <span>{exercise.name}</span>

                                            <span className='shrink-0 text-slate-500'>
                                                {exercise.plannedSets} подходов
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                                <button
                                    type='button'
                                    onClick={() =>
                                        navigate(`/app/templates/${template.id}/edit`)
                                    }
                                    className='mt-5 w-full rounded-lg border border-blue-200 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50'
                                >
                                    Редактировать
                                </button>
                                <button
                                    type='button'
                                    onClick={() => openDeleteDialog(template)}
                                    className='mt-2 w-full rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50'
                                >
                                    Удалить
                                </button>
                            </article>
                        ))}
                    </div>
                )}
            </div>
            <Modal
                isOpen={Boolean(selectedTemplate)}
                title='Удалить шаблон?'
                onClose={closeDeleteDialog}
                closeDisabled={isDeleting}
            >
                <div className='space-y-5'>
                    <p className='text-sm text-slate-600'>
                        Ты действительно хочешь удалить шаблон
                        {' '}
                        <span className='font-semibold text-slate-900'>
                            «{selectedTemplate?.name}»
                        </span>
                        ?
                    </p>

                    <p className='text-sm text-slate-500'>
                        Это действие нельзя отменить.
                    </p>

                    {deleteError && (
                        <p className='text-sm text-slate-500'>
                            {deleteError}
                        </p>
                    )}

                    <div className='flex justify-end gap-3'>
                        <button
                            type='button'
                            onClick={closeDeleteDialog}
                            disabled={isDeleting}
                            className='rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-100 disabled:opacity-50'
                        >
                            Отмена
                        </button>

                        <button
                            type='button'
                            onClick={handleDeleteTemplate}
                            disabled={isDeleting}
                            className='rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50'
                        >
                            {isDeleting ? 'Удаление...' : 'Удалить'}
                        </button>
                    </div>
                </div>
            </Modal>
        </main>
    )
}