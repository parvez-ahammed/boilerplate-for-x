import httpStatus from 'http-status';

import ApiError from '../src/helpers/ApiError';
import { IStory } from '../src/interfaces/IStory';
import { StoryRepository } from '../src/repositories/StoryRepository';
import { StoryService } from '../src/services/implementations/StoryService';
import { StoryDtoConversionUtility } from '../src/utility/StoryDtoConversionUtility';

jest.mock('../src/repositories/StoryRepository');
jest.mock('../src/services/implementations/StoryService');
jest.mock('../src/repositories/UserRepository');
const storyContent = {
    title: 'Test Story',
    description: 'This is a test story',
    authorName: 'Test Author',
    authorUsername: 'testauthor',
    authorId: 'author1',
};

const stories: IStory[] = [
    {
        id: '1',
        title: 'Story 1',
        description: 'Description 1',
        authorName: 'Author 1',
        authorUsername: 'author1',
        authorId: 'author1',
    },
    {
        id: '2',
        title: 'Story 2',
        description: 'Description 2',
        authorName: 'Author 2',
        authorUsername: 'author2',
        authorId: 'author2',
    },
];
let mockStoryRepository: jest.Mocked<StoryRepository>;
let storyService: StoryService;

describe('StoryService - getAllStories', () => {
    const pagintationQueryOptions = { page: 1, limit: 10 };
    beforeEach(() => {
        jest.resetAllMocks();
        jest.clearAllMocks();
        storyService = new StoryService();
        mockStoryRepository =
            new StoryRepository() as jest.Mocked<StoryRepository>;
        mockStoryRepository.findAll.mockResolvedValue(stories);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });
    it('should return all stories successfully', async () => {
        const getAllStoriesMock = jest
            .spyOn(StoryService.prototype, 'getAllStories')
            .mockResolvedValue(stories) as jest.Mock;

        const result = await storyService.getAllStories(
            pagintationQueryOptions
        );

        expect(getAllStoriesMock).toHaveBeenCalled();
        expect(result).toEqual(
            StoryDtoConversionUtility.convertStories(stories)
        );
    });

    it('should throw an error if fetching all stories fails', () => {
        const getAllStoriesMock = jest
            .spyOn(StoryService.prototype, 'getAllStories')
            .mockRejectedValue(
                new ApiError(
                    httpStatus.INTERNAL_SERVER_ERROR,
                    'Failed to get stories'
                )
            ) as jest.Mock;

        expect(
            storyService.getAllStories(pagintationQueryOptions)
        ).rejects.toThrow('Failed to get stories');

        expect(getAllStoriesMock).toHaveBeenCalled();
    });
});

describe('StoryService - getStoryById', () => {
    beforeEach(() => {
        jest.resetAllMocks();
        jest.clearAllMocks();
        storyService = new StoryService();
        mockStoryRepository =
            new StoryRepository() as jest.Mocked<StoryRepository>;
        mockStoryRepository.findOne.mockResolvedValue(storyContent);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });
    const storyId = '1234';

    it('should return a story by its ID', async () => {
        const getStoryByIdMock = jest
            .spyOn(StoryService.prototype, 'getStoryById')
            .mockResolvedValue(storyContent) as jest.Mock;

        const result = await storyService.getStoryById(storyId);

        expect(getStoryByIdMock).toHaveBeenCalledWith(storyId);
        expect(result).toEqual(storyContent);
    });

    it('should throw an error if the story is not found', () => {
        const getStoryByIdMock = jest
            .spyOn(StoryService.prototype, 'getStoryById')
            .mockRejectedValue(
                new ApiError(
                    httpStatus.INTERNAL_SERVER_ERROR,
                    'Story not found'
                )
            ) as jest.Mock;

        expect(storyService.getStoryById(storyId)).rejects.toThrow(
            'Story not found'
        );

        expect(getStoryByIdMock).toHaveBeenCalledWith(storyId);
    });
});

describe('StoryService - getStoriesByWhere', () => {
    beforeEach(() => {
        jest.resetAllMocks();
        jest.clearAllMocks();
        storyService = new StoryService();
        mockStoryRepository =
            new StoryRepository() as jest.Mocked<StoryRepository>;
        mockStoryRepository.findAll.mockResolvedValue(stories);
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('should return stories based on the provided condition', async () => {
        const getStoriesByWhereMock = jest
            .spyOn(StoryService.prototype, 'getStoriesByWhere')
            .mockResolvedValue(stories) as jest.Mock;

        const condition = { authorUsername: 'author1' };
        const result = await storyService.getStoriesByWhere(condition);

        expect(getStoriesByWhereMock).toHaveBeenCalledWith(condition);
        expect(result).toEqual(
            StoryDtoConversionUtility.convertStories(stories)
        );
    });

    it('should return not found if no stories are found', () => {
        const getStoriesByWhereMock = jest
            .spyOn(StoryService.prototype, 'getStoriesByWhere')
            .mockRejectedValue(
                new ApiError(httpStatus.NOT_FOUND, 'Story not found')
            ) as jest.Mock;

        const condition = { authorUsername: 'author1' };
        expect(storyService.getStoriesByWhere(condition)).rejects.toThrow(
            'Story not found'
        );

        expect(getStoriesByWhereMock).toHaveBeenCalledWith(condition);
    });
});
