import UserController from '@controllers/v1/UserController';
import { authentication } from '@middlewares/Authentication';
import { authorization } from '@middlewares/Authorization';
import { Router } from 'express';
import { validate } from '@middlewares/ValidationMiddleware';
import {
    createUserSchema,
    deleteUserSchema,
    getUserByIdSchema,
    toggleUserFollowSchema,
    updateUserSchema,
} from 'src/schemas/UserSchemas';
import { TYPES } from '@configs/types';
import { container } from '@configs/inversify';
const router = Router();

export default router;
const userController = container.get<UserController>(TYPES.UserController);
router
    .route('/')
    .post(validate(createUserSchema), userController.createUser)
    .get(userController.getAllUsers);

router.route('/:id/stats').get(userController.getStats);
router
    .route('/:id/follow')
    .post(
        authentication(),
        validate(toggleUserFollowSchema),
        userController.toggleUserFollow
    )
    .get(
        authentication(),
        validate(toggleUserFollowSchema),
        userController.checkUserFollow
    );

router.route('/username/:username').get(userController.getUserByUsername);

router
    .route('/:id')
    .get(validate(getUserByIdSchema), userController.getUserById)
    .patch(
        authentication(),
        authorization(),
        validate(updateUserSchema),
        userController.updateUser
    )
    .delete(
        authentication(),
        authorization(),
        validate(deleteUserSchema),
        userController.deleteUser
    );
