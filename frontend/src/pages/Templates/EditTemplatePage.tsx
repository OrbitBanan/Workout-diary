import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
    getTemplate,
    updateTemplate,
} from '../../features/template/api'
import TemplateForm from '../../features/template/components/TemplateForm'

import type {
    TemplateData,
    WorkoutTemplate,
} from '../../features/template/types'

export default function EditTemplatePage() {
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()
    
    const [ template, setTemplate ] = useState<WorkoutTemplate | null>(null)
    const [ isLoading, setIsLoading ] = useState(true)
    const [ isSubmitting, setIsSubmitting ] = useState(false)
    const [ error, setError ] = useState<string | null>(null)

    useEffect(() => {
        async function loadTemplate() {
            if (!id) {
                setError('Не указан идентификатор шаблона')
                setIsLoading(false)
                return
            }

            try {
                const data = await getTemplate(id)
                setTemplate(data)
            } catch {
                setError('Не удалось загрузить шаблон')
            } finally {
                setIsLoading(false)
            }
        }

        loadTemplate()
    }, [id])

    async function handleSubmit(data: TemplateData) {
        if (!id) return

        setError(null)
        setIsSubmitting(true)

        try {
            await updateTemplate(id, data)
            navigate('/app/templates')
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : 'Не удалось обновить шаблон',
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    if (isLoading) {
        return (
            <main className='min-h-screen bg-slate-50 p-6 text-slate-900'>
                <div className='mx-auto max-w-3xl'>
                    Загрузка шаблона...
                </div>
            </main>
        )
    }

    if(!template) {
        return (
            <main className='min-h-screen bg-slate-50 p-6 text-slate-900'>
                <div className='mx-auto max-w-3xl'>
                    <p className='mb-4 text-red-500'>
                        {error || 'Шаблон не найден'}
                    </p>
                    
                    <button
                        type='button'
                        onClick={() => navigate('/app/templates')}
                        className='text-sm text-blue-600 hover:text-blue-700'
                    >
                        ← Назад к шаблонам
                    </button>
                </div>
            </main>
        )
    }

    const initialData: TemplateData = {
        name: template.name,
        exercises: template.exercises.map(
            ({ name, type, plannedSets }) => ({
                name,
                type,
                plannedSets,
            }),
        ),
    }

    return (
        <main className='min-h-screen bg-slate-50 p-6 text-slate-900'>
            <div className='mx-auto max-w-3xl'>
                <div className='mb-8'>
                    <button
                        type='button'
                        onClick={() => navigate('/app/templates')}
                        className='mb-4 text-sm text-blue-600 hover:text-blue-700'
                    >
                        ← Назад к шаблонам
                    </button>

                    <h1 className='text-2xl font-bold'>
                        Редактирование шаблона
                    </h1>

                    <p className='mt-2 text-sm text-slate-500'>
                        Измени название или состав упражнений
                    </p>
                </div>

                <TemplateForm
                    initialData={initialData}
                    submitLabel='Сохранить изменения'
                    isSubmitting={isSubmitting}
                    error={error}
                    onSubmit={handleSubmit}
                    onCancel={() => navigate('/app/templates')}
                />
            </div>
        </main>
    )
}