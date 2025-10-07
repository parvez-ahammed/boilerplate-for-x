import {
    StoryLikeStatusDto,
    StoryResponseDto,
    SummaryResponseDto,
} from '@dtos/StoryResponse.dto';
import { IStory } from '@interfaces/IStory';
import { StoryRepository } from '@repositories/StoryRepository';
import { Request } from 'express';
import { getUserInfoFromRequest } from '@utility/utils';
import httpStatus from 'http-status';
import { handleRepositoryCall } from '@utility/handleRepositoryCall';
import { StoryDtoConversionUtility } from '@utility/StoryDtoConversionUtility';
import IStoryService from '../interfaces/IStoryService';
import { PaginationQueryDto } from '@dtos/PaginationQuery.dto';
import { AIService } from './AIService';
import { InteractionResponseDto } from '@dtos/InteractionResponse.dto';
import { InteractionsService } from './InteractionsService';
import { inject, injectable } from 'inversify';
import { TYPES } from '@configs/types';
@injectable()
export class StoryService implements IStoryService {
    private storyRepository: StoryRepository;
    private interactionsService: InteractionsService;
    private aiService: AIService;

    constructor(@inject(TYPES.AIService) aiService: AIService) {
        this.storyRepository = new StoryRepository();
        this.interactionsService = new InteractionsService();
        this.aiService = aiService;
    }

    async createStory(req: Request): Promise<StoryResponseDto> {
        const newStory: Partial<IStory> = req.body;
        const { name, username, userId } = getUserInfoFromRequest(req) || {};

        newStory.authorName = name;
        newStory.authorUsername = username;
        newStory.authorId = userId;
        const summarizedStory = await this.summarizeStory(newStory.description);
        newStory.summary = summarizedStory.summary;
        const story = await handleRepositoryCall(
            this.storyRepository.create(newStory),
            httpStatus.INTERNAL_SERVER_ERROR,
            'Failed to create story'
        );
        return StoryDtoConversionUtility.convertStory(story);
    }

    async getAllStories(
        paginationOptions: PaginationQueryDto
    ): Promise<StoryResponseDto[]> {
        const stories = await handleRepositoryCall(
            this.storyRepository.findAll(paginationOptions),
            httpStatus.INTERNAL_SERVER_ERROR,
            'Failed to get stories'
        );
        return StoryDtoConversionUtility.convertStories(stories);
    }

    async getStoryById(id: string): Promise<StoryResponseDto> {
        const story = await handleRepositoryCall(
            this.storyRepository.findOne({ id }),
            httpStatus.NOT_FOUND,
            'Story not found'
        );
        return StoryDtoConversionUtility.convertStory(story);
    }

    async getStoriesByWhere(condition: object): Promise<StoryResponseDto[]> {
        const story = await handleRepositoryCall(
            this.storyRepository.findByWhere(condition),
            httpStatus.NOT_FOUND,
            'Story not found'
        );

        return StoryDtoConversionUtility.convertStories(story);
    }

    async updateStoryWhere(
        condition: object,
        updateData: IStory
    ): Promise<StoryResponseDto> {
        if (updateData.description) {
            const summarizedStory = await this.summarizeStory(
                updateData.description
            );
            updateData.summary = summarizedStory.summary;
        }

        const updatedStory = await handleRepositoryCall(
            this.storyRepository.update(condition, updateData),
            httpStatus.NOT_FOUND,
            'Story not found'
        );

        return StoryDtoConversionUtility.convertStory(updatedStory);
    }

    async deleteStoryByWhere(condition: object): Promise<StoryResponseDto> {
        const deletedStory = await handleRepositoryCall(
            this.storyRepository.delete(condition),
            httpStatus.NOT_FOUND,
            'Story not found'
        );
        return StoryDtoConversionUtility.convertStory(deletedStory);
    }

    async deleteStoryById(id: string): Promise<StoryResponseDto> {
        const deletedStory = await handleRepositoryCall(
            this.storyRepository.delete({
                id,
            }),
            httpStatus.NOT_FOUND,
            'Story not found'
        );
        return StoryDtoConversionUtility.convertStory(deletedStory);
    }

    async summarizeStory(
        storyDescription: string
    ): Promise<SummaryResponseDto> {
        const summarizedStory =
            await this.aiService.summarizeStory(storyDescription);
        console.log('summarizedStory', summarizedStory);
        const description = summarizedStory || '';

        console.log('summarizedStory', summarizedStory);

        if (!description) {
            throw new Error('Failed to summarize story');
        }
        return StoryDtoConversionUtility.convertSummary(description);
    }

    async generateStory(
        title: string,
        description: string
    ): Promise<StoryResponseDto> {
        const generatedStory = await this.aiService.generateStory(
            title,
            description
        );

        return StoryDtoConversionUtility.convertStory({
            title,
            description: generatedStory,
        });
    }

    async toggleStoryLike(req: Request): Promise<InteractionResponseDto> {
        const { userId } = getUserInfoFromRequest(req) || {};
        const { id: storyId } = req.params;

        const interaction = {
            parentId: storyId,
            childId: userId,
        };

        const result = await this.interactionsService.toggleLike(interaction);
        if (result.success) {
            if (result.actionType === 'unlike') {
                await this.decrementLikeCount(storyId);
            } else {
                await this.incrementLikeCount(storyId);
            }
        }
        return result;
    }

    async incrementLikeCount(storyId: string): Promise<StoryResponseDto> {
        const story = await handleRepositoryCall(
            this.storyRepository.incrementLikeCount(storyId),
            httpStatus.INTERNAL_SERVER_ERROR,
            'Failed to increment like count'
        );

        return StoryDtoConversionUtility.convertStory(story);
    }

    async decrementLikeCount(storyId: string): Promise<StoryResponseDto> {
        const story = await handleRepositoryCall(
            this.storyRepository.decrementLikeCount(storyId),
            httpStatus.INTERNAL_SERVER_ERROR,
            'Failed to decrement like count'
        );

        return StoryDtoConversionUtility.convertStory(story);
    }

    async checkStoryLike(req: Request): Promise<StoryLikeStatusDto> {
        const { userId } = getUserInfoFromRequest(req) || {};
        const { id: storyId } = req.params;

        const interaction = {
            parentId: storyId,
            childId: userId,
            parentType: 'story',
            childType: 'user',
        };

        const existingInteraction =
            await this.interactionsService.findInteraction(interaction);
        const liked = !!existingInteraction;

        return { liked };
    }

    async getStoryCount(userId: string): Promise<number> {
        return this.storyRepository.getStoryCountByUserId(userId);
    }
}
