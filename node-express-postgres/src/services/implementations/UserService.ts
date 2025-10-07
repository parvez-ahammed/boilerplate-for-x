import { PaginationQueryDto } from '@dtos/PaginationQuery.dto';
import {
    FollowersCountDto,
    FollowingCountDto,
    LikesCountDto,
    StoryCountDto,
    UserFollowStatusDto,
    UserResponseDto,
} from '@dtos/UserResponse.dto';
import ApiError from '@helpers/ApiError';
import { IUser } from '@interfaces/IUser';
import { UserRepository } from '@repositories/UserRepository';
import { UserDtoConversionUtlity } from '@utility/UserDtoConversionUtility';
import { handleRepositoryCall } from '@utility/handleRepositoryCall';
import { getUserInfoFromRequest } from '@utility/utils';
import { Request } from 'express';
import httpStatus from 'http-status';
import IUserService from '../interfaces/IUserService';
import { AuthService } from './AuthService';
import { InteractionsService } from './InteractionsService';
import { StoryService } from './StoryService';
import { IStory } from '@interfaces/IStory';
import { inject, injectable } from 'inversify';
import { TYPES } from '@configs/types';
import { container } from '@configs/inversify';

@injectable()
export class UserService implements IUserService {
    private userRepository: UserRepository;
    private interactionsService: InteractionsService;
    private storyService: StoryService;
    constructor(
        @inject(TYPES.UserRepository) userRepository: UserRepository,
        @inject(TYPES.InteractionsService)
        interactionsService: InteractionsService,
        @inject(TYPES.StoryService) storyService: StoryService
    ) {
        this.userRepository = userRepository;
        this.interactionsService = interactionsService;
        this.storyService = storyService;
    }

    async createUser(
        newUser: IUser,
        password: string
    ): Promise<UserResponseDto> {
        const emailExists = await this.userRepository.exists({
            email: newUser.email,
        });

        const usernameExists = await this.userRepository.exists({
            username: newUser.username,
        });

        if (usernameExists || emailExists) {
            throw new ApiError(
                httpStatus.BAD_REQUEST,
                'Username or email already exists'
            );
        }

        const user = await handleRepositoryCall(
            this.userRepository.create(newUser),
            httpStatus.INTERNAL_SERVER_ERROR,
            'An error occurred while creating the user'
        );
        const authService = container.get<AuthService>(TYPES.AuthService);
        await authService.saveUserCredentials(user.id, password);
        return UserDtoConversionUtlity.convertUser(user);
    }

    async getAllUsers(
        paginationOptions: PaginationQueryDto
    ): Promise<UserResponseDto[]> {
        const users = await handleRepositoryCall(
            this.userRepository.findAll(paginationOptions),
            httpStatus.INTERNAL_SERVER_ERROR,
            'An error occurred while fetching all users'
        );
        return UserDtoConversionUtlity.convertUsers(users);
    }

    async getUserById(id: string): Promise<UserResponseDto> {
        const user = await handleRepositoryCall(
            this.userRepository.findOne({ id }),
            httpStatus.INTERNAL_SERVER_ERROR,
            'An error occurred while fetching the user'
        );
        return UserDtoConversionUtlity.convertUser(user);
    }

    async getUserByUsername(username: string): Promise<UserResponseDto> {
        const user = await handleRepositoryCall(
            this.userRepository.findOne({ username }),
            httpStatus.INTERNAL_SERVER_ERROR,
            'An error occurred while fetching the user'
        );
        return UserDtoConversionUtlity.convertUser(user);
    }

    async getUserByWhere(condition: object): Promise<UserResponseDto> {
        const user = await handleRepositoryCall(
            this.userRepository.findOne(condition),
            httpStatus.INTERNAL_SERVER_ERROR,
            'An error occurred while fetching the user'
        );
        return UserDtoConversionUtlity.convertUser(user);
    }

    async updateUser(
        id: string,
        updatedUserInfo: IUser
    ): Promise<UserResponseDto> {
        if (updatedUserInfo.name || updatedUserInfo.username) {
            const updateData: IStory = {};

            if (updatedUserInfo.name) {
                updateData.authorName = updatedUserInfo.name;
            }
            if (updatedUserInfo.username) {
                updateData.authorUsername = updatedUserInfo.username;
            }

            await this.storyService.updateStoryWhere(
                { authorId: id },
                updateData
            );
        }
        const updatedUser = await handleRepositoryCall(
            this.userRepository.update({ id }, updatedUserInfo),
            httpStatus.INTERNAL_SERVER_ERROR,
            'An error occurred while updating the user'
        );
        return UserDtoConversionUtlity.convertUser({ id: updatedUser.id });
    }

    async deleteUser(id: string): Promise<UserResponseDto> {
        const deletedUser = await handleRepositoryCall(
            this.userRepository.delete({ id }),
            httpStatus.INTERNAL_SERVER_ERROR,
            'An error occurred while deleting the user'
        );

        return UserDtoConversionUtlity.convertUser(deletedUser);
    }

    async toggleUserFollow(req: Request): Promise<UserResponseDto> {
        const { userId } = getUserInfoFromRequest(req) || {};
        const { id: followedUserId } = req.params;

        const interaction = {
            parentId: followedUserId,
            childId: userId,
        };

        const interactionResponse =
            await this.interactionsService.toggleFollow(interaction);

        if (interactionResponse.success) {
            if (interactionResponse.actionType === 'unfollow') {
                await this.decrementFollowerCount(followedUserId);
            } else {
                await this.incrementFollowerCount(followedUserId);
            }
        }

        return UserDtoConversionUtlity.convertUser(
            interactionResponse.interaction
        );
    }

    async incrementFollowerCount(userId: string): Promise<UserResponseDto> {
        const user = await handleRepositoryCall(
            this.userRepository.incrementFollowerCount(userId),
            httpStatus.INTERNAL_SERVER_ERROR,
            'Failed to increment follower count'
        );

        return UserDtoConversionUtlity.convertUser(user);
    }

    async decrementFollowerCount(userId: string): Promise<UserResponseDto> {
        const user = await handleRepositoryCall(
            this.userRepository.decrementFollowerCount(userId),
            httpStatus.INTERNAL_SERVER_ERROR,
            'Failed to decrement follower count'
        );

        return UserDtoConversionUtlity.convertUser(user);
    }

    async checkUserFollow(req: Request): Promise<UserFollowStatusDto> {
        const { userId } = getUserInfoFromRequest(req) || {};
        const { id: followedUserId } = req.params;
        const interaction = {
            parentId: followedUserId,
            childId: userId,
            parentType: 'user',
            childType: 'user',
        };

        const existingInteraction =
            await this.interactionsService.findInteraction(interaction);
        const following = !!existingInteraction;

        return { following };
    }

    async getFollowersCount(userId: string): Promise<FollowersCountDto> {
        const followersCount = await this.interactionsService.countInteractions(
            {
                parentId: userId,
                parentType: 'user',
                childType: 'user',
            }
        );

        return { followersCount };
    }

    async getFollowingCount(userId: string): Promise<FollowingCountDto> {
        const followingCount = await this.interactionsService.countInteractions(
            {
                childId: userId,
                parentType: 'user',
                childType: 'user',
            }
        );

        return { followingCount };
    }

    async getStoryCount(userId: string): Promise<StoryCountDto> {
        const count = await this.storyService.getStoryCount(userId);
        return { storyCount: count };
    }

    async getLikesCount(userId: string): Promise<LikesCountDto> {
        const likesCount =
            await this.userRepository.getTotalLikesByAuthor(userId);

        return { likesCount };
    }
}
