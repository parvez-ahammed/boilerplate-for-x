import z from 'zod';
import { IZodValidationSchema } from '@interfaces/IZodValidationSchema.';

const createStoryBody = z
    .object({
        title: z.string().trim().min(1),
        description: z.string().trim().min(1),
        tags: z.array(z.string().trim().min(1)),
    })
    .strict();

const getStoryByIdParams = z
    .object({
        id: z.string().uuid(),
    })
    .strict();

const updateStoryBody = z
    .object({
        title: z.string().trim().min(1).optional(),
        description: z.string().trim().min(1).optional(),
        tags: z.array(z.string().trim().min(1)).optional(),
    })
    .strict();

const deleteStoryParams = z
    .object({
        id: z.string().uuid(),
    })
    .strict();

const getStoriesByAuthorParams = z
    .object({
        authorUsername: z.string().trim().min(1),
    })
    .strict();

const summarizeStoryBody = z
    .object({
        description: z.string().trim().min(1),
    })
    .strict();

const generateStoryBody = z
    .object({
        title: z.string().trim().min(1),
        description: z.string().trim().min(1),
    })
    .strict();

const toggleStoryLikeParams = z
    .object({
        id: z.string().uuid(),
    })
    .strict();

const createStorySchema: IZodValidationSchema = {
    body: createStoryBody,
};

const getStoryByIdSchema: IZodValidationSchema = {
    params: getStoryByIdParams,
};

const updateStorySchema: IZodValidationSchema = {
    body: updateStoryBody,
    params: getStoryByIdParams,
};

const deleteStorySchema: IZodValidationSchema = {
    params: deleteStoryParams,
};

const getStoriesByAuthorSchema: IZodValidationSchema = {
    params: getStoriesByAuthorParams,
};

const summarizeStorySchema: IZodValidationSchema = {
    body: summarizeStoryBody,
};

const generateStorySchema: IZodValidationSchema = {
    body: generateStoryBody,
};

const toggleStoryLikeSchema: IZodValidationSchema = {
    params: toggleStoryLikeParams,
};

export {
    createStorySchema,
    getStoryByIdSchema,
    updateStorySchema,
    deleteStorySchema,
    getStoriesByAuthorSchema,
    summarizeStorySchema,
    generateStorySchema,
    toggleStoryLikeSchema,
};
