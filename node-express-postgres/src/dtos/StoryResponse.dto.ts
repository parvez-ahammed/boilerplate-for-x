export interface StoryResponseDto {
    id?: string;
    title?: string;
    description?: string;
    authorName?: string;
    authorUsername?: string;
    tags?: string[];
    likes?: number;
    authorId?: string;
    summary?: string;
    createdAt?: Date;
}
export interface SummaryResponseDto {
    summary?: string;
}
export interface StoryLikeStatusDto {
    liked: boolean;
}
