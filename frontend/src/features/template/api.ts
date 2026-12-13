import { apiClient } from '../../shared/api/client'
import { getAccessToken } from '../auth/authStore'

import type {
    TemplateData,
    WorkoutTemplate,
} from './types'

function getAuthHeaders() {
    const token = getAccessToken()

    return {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
    }
}

export function getTemplates(): Promise<WorkoutTemplate[]> {
    return apiClient('/templates', {
        headers: getAuthHeaders(),
    })
}

export function getTemplate(
    templateId: string,
): Promise<WorkoutTemplate> {
    return apiClient(`/templates/${templateId}`, {
        headers: getAuthHeaders(),
    })
}

export function createTemplate(
    data: TemplateData,
): Promise<WorkoutTemplate> {
    return apiClient('/templates', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
    })
}

export function updateTemplate(
    templateId: string,
    data: TemplateData,
): Promise<WorkoutTemplate> {
    return apiClient(`/templates/${templateId}`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify(data)
    })
}

export function deleteTemplate(
    templateId: string,
): Promise<void> {
    return apiClient(`/templates/${templateId}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
    })
}