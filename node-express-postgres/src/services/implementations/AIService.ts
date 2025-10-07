import { basicPrompt } from '@configs/ai';
import { AIRepository } from '@repositories/AIRepository';
import { handleRepositoryCall } from '@utility/handleRepositoryCall';
import httpStatus from 'http-status';
import IAIService from '../interfaces/IAiService';
import { injectable, inject } from 'inversify';
import { TYPES } from '@configs/types';

@injectable()
export class AIService implements IAIService {
    constructor(
        @inject(TYPES.AIRepository)
        private readonly aiRepository: AIRepository
    ) {}

    async summarizeStory(storyDescription: string) {
        const summarizedStory = await handleRepositoryCall(
            this.aiRepository.generateResponse(
                basicPrompt.SUMMARY + storyDescription
            ),
            httpStatus.INTERNAL_SERVER_ERROR,
            'Failed to summarize story'
        );
        return summarizedStory;
    }

    async generateStory(
        storyTitle: string,
        storyDescription: string
    ): Promise<string> {
        const generatedStory = await handleRepositoryCall(
            this.aiRepository.generateResponse(
                basicPrompt.GENERATE + storyTitle + '\n\n' + storyDescription
            ),
            httpStatus.INTERNAL_SERVER_ERROR,
            'Failed to generate story'
        );
        return generatedStory;
    }
}
