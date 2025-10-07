import { IStory } from '@interfaces/IStory';
import { BaseRepository } from './BaseRepository';
import { TABLE_NAMES } from '@configs/db';

export class StoryRepository extends BaseRepository<IStory> {
    constructor() {
        super(TABLE_NAMES.STORY);
    }

    async incrementLikeCount(id: string): Promise<IStory | null> {
        const updatedResult = await this.db(this.tableName)
            .where({ id })
            .increment('likes', 1)
            .returning('id');
        const updatedStory = updatedResult[0] || null;
        return updatedStory;
    }

    async decrementLikeCount(id: string): Promise<IStory | null> {
        const updatedResult = await this.db(this.tableName)
            .where({ id })
            .decrement('likes', 1)
            .returning('id');
        const updatedStory = updatedResult[0] || null;
        return updatedStory;
    }

    async getStoryCountByUserId(userId: string): Promise<number> {
        const count = await this.db(this.tableName)
            .where({ authorId: userId })
            .count('id', { as: 'count' });
        return Number(count[0].count);
    }
}
