import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createTemplate } from '../../features/template/api'
import TemplateForm from '../../features/template/components/TemplateForm'

import type { TemplateData } from '../../features/template/types'

const EMPTY_TEMPLATE_DATA: TemplateData = {
    name: '',
    exercises: [],
}

export default function CreateTemplatePage() {
    const navigate = useNavigate()

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    async function handleSubmit(data: TemplateData) {
        setError(null)
        setIsSubmitting(true)

        try {
            await createTemplate(data)
            navigate('/app/templates')
        } catch (error) {
            setError(
                error instanceof Error
                ? error.message
                : 'Не удалось создать шаблон',
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <main className="min-h-screen bg-slate-50 p-6 text-slate-900">
            <div className="mx-auto max-w-3xl">
                <div className="mb-8">
                    <button
                        type="button"
                        onClick={() => navigate('/app/templates')}
                        className="mb-4 text-sm text-blue-600 hover:text-blue-700"
                    >
                        ← Назад к шаблонам
                    </button>

                    <h1 className="text-2xl font-bold">
                        Создание шаблона
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Создай набор упражнений для будущих тренировок
                    </p>
                </div>

                <TemplateForm
                    initialData={EMPTY_TEMPLATE_DATA}
                    submitLabel="Создать шаблон"
                    isSubmitting={isSubmitting}
                    error={error}
                    onSubmit={handleSubmit}
                    onCancel={() => navigate('/app/templates')}
                />
            </div>
        </main>
    )
}