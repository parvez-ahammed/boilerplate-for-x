import { InteractionResponseDto } from '@dtos/InteractionResponse.dto';
import { IInteraction } from '@interfaces/IInteractions';

export default interface IInteractionsService {
    toggleLike(
        interaction: Partial<IInteraction>
    ): Promise<InteractionResponseDto>;
    toggleFollow(
        interaction: Partial<IInteraction>
    ): Promise<InteractionResponseDto>;

    findInteraction(condition: object): Promise<IInteraction | null>;
    countInteractions(condition: object): Promise<number>;
    deleteInteractionByWhere(condition: object): Promise<IInteraction | null>;
}
