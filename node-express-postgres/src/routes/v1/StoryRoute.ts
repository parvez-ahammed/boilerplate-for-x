import { Router } from 'express';
import StoryController from '@controllers/v1/StoryController';
import { authentication } from '@middlewares/Authentication';
import { authorization } from '@middlewares/Authorization';
import { validate } from '@middlewares/ValidationMiddleware';
import {
    createStorySchema,
    deleteStorySchema,
    getStoriesByAuthorSchema,
    getStoryByIdSchema,
    updateStorySchema,
    summarizeStorySchema,
    generateStorySchema,
    toggleStoryLikeSchema,
} from 'src/schemas/StorySchema';
import { container } from '@configs/inversify';
import { TYPES } from '@configs/types';
const router = Router();
export default router;

const storyController = container.get<StoryController>(TYPES.StoryController);

router
    .route('/')
    .post(
        authentication(),
        validate(createStorySchema),
        storyController.createStory
    )
    .get(storyController.getAllStories);

router
    .route('/:id/like')
    .post(
        authentication(),
        validate(toggleStoryLikeSchema),
        storyController.toggleStoryLike
    )
    .get(
        authentication(),
        validate(toggleStoryLikeSchema),
        storyController.checkStoryLike
    );

router
    .route('/:id')
    .get(validate(getStoryByIdSchema), storyController.getStoryById)
    .patch(
        authentication(),
        authorization(),
        validate(updateStorySchema),
        storyController.updateStory
    )
    .delete(
        authentication(),
        authorization(),
        validate(deleteStorySchema),
        storyController.deleteStoryById
    );

router
    .route('/author/:authorUsername')
    .get(
        validate(getStoriesByAuthorSchema),
        storyController.getStoriesByAuthor
    );
router
    .route('/summarize')
    .post(
        authentication(),
        validate(summarizeStorySchema),
        storyController.summarizeStory
    );

router.post(
    '/generate',
    authentication(),
    validate(generateStorySchema),
    storyController.generateStory
);
