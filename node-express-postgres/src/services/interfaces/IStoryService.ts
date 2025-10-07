import { InteractionResponseDto } from '@dtos/InteractionResponse.dto';
import { PaginationQueryDto } from '@dtos/PaginationQuery.dto';
import {
    StoryLikeStatusDto,
    StoryResponseDto,
    SummaryResponseDto,
} from '@dtos/StoryResponse.dto';

import { Request } from 'express';
export default interface IStoryService {
    createStory(req: Request): Promise<StoryResponseDto>;
    getAllStories(
        paginationQueryOptions: PaginationQueryDto
    ): Promise<StoryResponseDto[]>;
    getStoryById(id: string): Promise<StoryResponseDto>;
    getStoriesByWhere(condition: object): Promise<StoryResponseDto[]>;
    updateStoryWhere(
        condition: object,
        updateData: object
    ): Promise<StoryResponseDto>;
    deleteStoryByWhere(condition: object): Promise<StoryResponseDto>;
    deleteStoryById(id: string): Promise<StoryResponseDto>;
    summarizeStory(storyDescription: string): Promise<SummaryResponseDto>;
    generateStory(
        title: string,
        description: string
    ): Promise<StoryResponseDto>;
    toggleStoryLike(req: Request): Promise<InteractionResponseDto>;
    incrementLikeCount(storyId: string): Promise<StoryResponseDto>;
    decrementLikeCount(storyId: string): Promise<StoryResponseDto>;
    checkStoryLike(req: Request): Promise<StoryLikeStatusDto>;
}
