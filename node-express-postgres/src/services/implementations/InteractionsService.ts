import { InteractionResponseDto } from '@dtos/InteractionResponse.dto';
import { IInteraction } from '@interfaces/IInteractions';
import { InteractionsRepository } from '@repositories/InteractionsRepository';
import httpStatus from 'http-status';
import { handleRepositoryCall } from '@utility/handleRepositoryCall';
import IInteractionsService from '../interfaces/IInteractionsService';

export class InteractionsService implements IInteractionsService {
    private interactionsRepository: InteractionsRepository;

    constructor() {
        this.interactionsRepository = new InteractionsRepository();
    }

    async toggleLike(
        interaction: Partial<IInteraction>
    ): Promise<InteractionResponseDto> {
        const { parentId, childId } = interaction;

        const condition = {
            parentId,
            parentType: 'story',
            childId,
            childType: 'user',
        };

        const existingInteraction =
            await this.interactionsRepository.findOne(condition);

        const id = existingInteraction ? existingInteraction.id : null;

        let result: IInteraction | null;
        const actionType = id ? 'unlike' : 'like';

        if (id) {
            result = await handleRepositoryCall(
                this.interactionsRepository.delete(condition),
                httpStatus.INTERNAL_SERVER_ERROR,
                'Failed to unlike'
            );
        } else {
            result = await handleRepositoryCall(
                this.interactionsRepository.create(condition),
                httpStatus.INTERNAL_SERVER_ERROR,
                'Failed to like'
            );
        }

        return { success: true, interaction: result, actionType };
    }

    async toggleFollow(
        interaction: Partial<IInteraction>
    ): Promise<InteractionResponseDto> {
        const { parentId, childId } = interaction;

        const condition = {
            parentId,
            parentType: 'user',
            childId,
            childType: 'user',
        };

        let result: IInteraction | null;

        const existingInteraction =
            await this.interactionsRepository.findOne(condition);

        const id = existingInteraction ? existingInteraction.id : null;

        const actionType = id ? 'unfollow' : 'follow';

        if (id) {
            result = await handleRepositoryCall(
                this.interactionsRepository.delete(condition),
                httpStatus.INTERNAL_SERVER_ERROR,
                'Failed to unfollow'
            );
        } else {
            result = await handleRepositoryCall(
                this.interactionsRepository.create(condition),
                httpStatus.INTERNAL_SERVER_ERROR,
                'Failed to follow'
            );
        }

        return { success: true, interaction: result, actionType };
    }

    async findInteraction(condition: object): Promise<IInteraction | null> {
        return await this.interactionsRepository.findOne(condition);
    }

    async countInteractions(condition: object): Promise<number> {
        return await this.interactionsRepository.count(condition);
    }

    async deleteInteractionByWhere(
        condition: object
    ): Promise<IInteraction | null> {
        return await this.interactionsRepository.delete(condition);
    }
}
