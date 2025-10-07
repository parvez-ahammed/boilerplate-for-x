import { TYPES } from '@configs/types';
import { PaginationQueryDto } from '@dtos/PaginationQuery.dto';
import { UserResponseDto } from '@dtos/UserResponse.dto';
import logger from '@helpers/Logger';
import { IUser } from '@interfaces/IUser';
import { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';
import { inject, injectable } from 'inversify';
import { paginationQuerySchema } from 'src/schemas/PaginationQuerySchemas';
import IUserService from 'src/services/interfaces/IUserService';

@injectable()
export default class UserController {
    private userService: IUserService;

    constructor(@inject(TYPES.UserService) userService: IUserService) {
        this.userService = userService;
    }
    createUser = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { password, ...newUser } = req.body;
            const response: UserResponseDto = await this.userService.createUser(
                newUser,
                password
            );

            res.status(httpStatus.CREATED).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const pagintationQueryOptions: PaginationQueryDto =
                paginationQuerySchema.parse(req.query);
            const response: UserResponseDto[] =
                await this.userService.getAllUsers(pagintationQueryOptions);

            res.status(httpStatus.OK).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    getUserById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = req.params.id;
            const response: UserResponseDto =
                await this.userService.getUserById(id);

            res.status(httpStatus.OK).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    updateUser = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = req.params.id;
            const updatedUserInfo: IUser = req.body;
            const response: UserResponseDto = await this.userService.updateUser(
                id,
                updatedUserInfo
            );

            res.status(httpStatus.OK).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    deleteUser = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = req.params.id;
            const response: UserResponseDto =
                await this.userService.deleteUser(id);
            res.status(httpStatus.OK).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    toggleUserFollow = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const response: UserResponseDto =
                await this.userService.toggleUserFollow(req);

            res.status(httpStatus.OK).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    checkUserFollow = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const response: { following: boolean } =
                await this.userService.checkUserFollow(req);

            res.status(httpStatus.OK).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    getUserByUsername = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const username = req.params.username;
            const response: UserResponseDto =
                await this.userService.getUserByUsername(username);

            res.status(httpStatus.OK).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    getStats = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = req.params.id;
            const likes: { likesCount: number } =
                await this.userService.getLikesCount(id);
            const followers: { followersCount: number } =
                await this.userService.getFollowersCount(id);

            const following: { followingCount: number } =
                await this.userService.getFollowingCount(id);
            const storyCount: { storyCount: number } =
                await this.userService.getStoryCount(id);

            res.status(httpStatus.OK).send({
                followers: followers.followersCount,
                following: following.followingCount,
                storyCount: storyCount.storyCount,
                likes: likes.likesCount,
            });
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };
}
