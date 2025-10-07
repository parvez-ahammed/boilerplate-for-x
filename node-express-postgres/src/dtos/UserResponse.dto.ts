export interface UserResponseDto {
    id?: string;
    username?: string;
    name?: string;
    joinDate?: Date;
    role?: number;
    email?: string;
    bio?: string;
    location?: string;
}

export interface UserFollowStatusDto {
    following: boolean;
}

export interface FollowersCountDto {
    followersCount: number;
}

export interface FollowingCountDto {
    followingCount: number;
}

export interface StoryCountDto {
    storyCount: number;
}

export interface LikesCountDto {
    likesCount: number;
}
