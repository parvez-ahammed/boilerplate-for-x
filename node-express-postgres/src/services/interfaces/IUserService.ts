import { PaginationQueryDto } from '@dtos/PaginationQuery.dto';
import {
    FollowersCountDto,
    FollowingCountDto,
    LikesCountDto,
    StoryCountDto,
    UserFollowStatusDto,
    UserResponseDto,
} from '@dtos/UserResponse.dto';
import { IUser } from '@interfaces/IUser';
import { Request } from 'express';
export default interface IUserService {
    createUser(newUser: IUser, password: string): Promise<UserResponseDto>;
    getAllUsers(
        paginationOptions: PaginationQueryDto
    ): Promise<UserResponseDto[]>;
    getUserById(id: string): Promise<UserResponseDto>;
    getUserByUsername(username: string): Promise<UserResponseDto>;
    getUserByWhere(condition: object): Promise<UserResponseDto>;
    updateUser(id: string, updatedUserInfo: IUser): Promise<UserResponseDto>;
    deleteUser(id: string): Promise<UserResponseDto>;
    toggleUserFollow(req: Request): Promise<UserResponseDto>;
    incrementFollowerCount(userId: string): Promise<UserResponseDto>;
    decrementFollowerCount(userId: string): Promise<UserResponseDto>;
    checkUserFollow(req: Request): Promise<UserFollowStatusDto>;
    getFollowersCount(userId: string): Promise<FollowersCountDto>;
    getFollowingCount(userId: string): Promise<FollowingCountDto>;
    getStoryCount(userId: string): Promise<StoryCountDto>;
    getLikesCount(userId: string): Promise<LikesCountDto>;
}
