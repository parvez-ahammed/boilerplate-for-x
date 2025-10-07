import { IUser } from '@interfaces/IUser';
import { BaseRepository } from './BaseRepository';
import { TABLE_NAMES } from '@configs/db';

export class UserRepository extends BaseRepository<IUser> {
    constructor() {
        super(TABLE_NAMES.USERS);
    }

    async incrementFollowerCount(id: string): Promise<IUser | null> {
        const updatedResult = await this.db(this.tableName)
            .where({ id })
            .increment('followers', 1)
            .returning('id');
        const updatedUser = updatedResult[0] || null;
        return updatedUser;
    }

    async decrementFollowerCount(id: string): Promise<IUser | null> {
        const updatedResult = await this.db(this.tableName)
            .where({ id })
            .decrement('followers', 1)
            .returning('id');
        const updatedUser = updatedResult[0] || null;
        return updatedUser;
    }

    async getTotalLikesByAuthor(authorId: string): Promise<number> {
        const result = await this.db('users as u')
            .join('story as s', 'u.id', 's.authorId')
            .join('interactions as i', 's.id', 'i.parentId')
            .where({ 'u.id': authorId })
            .count('i.childId as total_likes')
            .first();

        return Number(result?.total_likes) || 0;
    }
}
