import { StoryResponseDto } from '@dtos/StoryResponse.dto';
import { SummaryResponseDto } from '@dtos/StoryResponse.dto';

export class StoryDtoConversionUtility {
    static convertStory(story): StoryResponseDto | null {
        if (!story) {
            return null;
        }
        return {
            id: story.id,
            title: story.title,
            description: story.description,
            authorName: story.authorName,
            authorUsername: story.authorUsername,
            tags: story.tags,
            likes: story.likes,
            authorId: story.authorId,
            summary: story.summary,
            createdAt: story.createdAt,
        };
    }
    static convertStories(stories): StoryResponseDto[] {
        const storyResponseDtos = [];
        for (const story of stories) {
            storyResponseDtos.push(this.convertStory(story));
        }
        return storyResponseDtos;
    }

    static convertSummary(summary): SummaryResponseDto {
        return {
            summary: summary,
        };
    }
}
