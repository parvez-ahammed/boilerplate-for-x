import { IInteraction } from '@interfaces/IInteractions';

export interface InteractionResponseDto {
    success: boolean;
    interaction: IInteraction | null;
    actionType: string;
}
