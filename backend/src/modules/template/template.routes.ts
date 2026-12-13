import { Router } from 'express'

import { authMiddleware } from '../auth/auth.middleware'

import {
    createTemplateController,
    deleteTemplateController,
    getTemplateController,
    getTemplatesController,
    updateTemplateController,
} from './template.controller'

const router = Router()

router.get('/', authMiddleware, getTemplatesController)
router.get('/:id', authMiddleware, getTemplateController)
router.post('/', authMiddleware, createTemplateController)
router.patch('/:id', authMiddleware, updateTemplateController)
router.delete('/:id', authMiddleware, deleteTemplateController)

export default router