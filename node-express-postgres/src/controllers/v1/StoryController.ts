import { StoryService } from '@services/StoryService';
import { IStory } from '@interfaces/IStory';
import httpStatus from 'http-status';
import logger from '@helpers/Logger';
import { NextFunction, Request, Response } from 'express';
import { StoryResponseDto } from '@dtos/StoryResponse.dto';
import { paginationQuerySchema } from 'src/schemas/PaginationQuerySchemas';
import { PaginationQueryDto } from '@dtos/PaginationQuery.dto';
import { InteractionResponseDto } from '@dtos/InteractionResponse.dto';
import { inject, injectable } from 'inversify';
import { TYPES } from '@configs/types';
@injectable()
export default class StoryController {
    private storyService: StoryService;

    constructor(@inject(TYPES.StoryService) storyService: StoryService) {
        this.storyService = storyService;
    }

    createStory = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const response: StoryResponseDto =
                await this.storyService.createStory(req);

            res.status(httpStatus.CREATED).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    getAllStories = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const pagintationQueryOptions: PaginationQueryDto =
                paginationQuerySchema.parse(req.query);
            const response: StoryResponseDto[] =
                await this.storyService.getAllStories(pagintationQueryOptions);

            res.status(httpStatus.OK).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    getStoryById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = req.params.id;
            const response: StoryResponseDto =
                await this.storyService.getStoryById(id);

            res.status(httpStatus.OK).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    updateStory = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const id = req.params.id;
            const updatedStoryInfo: IStory = req.body;
            const response: StoryResponseDto =
                await this.storyService.updateStoryWhere(
                    { id },
                    updatedStoryInfo
                );

            res.status(httpStatus.OK).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    deleteStoryById = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const id = req.params.id;
            const response = await this.storyService.deleteStoryById(id);

            res.status(httpStatus.OK).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    getStoriesByAuthor = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const authorUsername = req.params.authorUsername;
            const response: StoryResponseDto[] =
                await this.storyService.getStoriesByWhere({ authorUsername });

            res.status(httpStatus.OK).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    summarizeStory = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const description = req.body.description;
            const response =
                await this.storyService.summarizeStory(description);

            res.status(httpStatus.OK).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    generateStory = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { title, description } = req.body;
            const response: StoryResponseDto =
                await this.storyService.generateStory(title, description);
            res.status(httpStatus.CREATED).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    toggleStoryLike = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const response: InteractionResponseDto =
                await this.storyService.toggleStoryLike(req);
            res.status(httpStatus.OK).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };

    checkStoryLike = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const response: { liked: boolean } =
                await this.storyService.checkStoryLike(req);
            res.status(httpStatus.OK).send(response);
        } catch (error) {
            logger.error(error);
            next(error);
        }
    };
}
