import { injectable, inject } from 'inversify';
import { IAIProvider } from '@interfaces/IAIProvider';
import { TYPES } from '@configs/types';

@injectable()
export class AIRepository {
    constructor(
        @inject(TYPES.IAIProvider) private readonly aiProvider: IAIProvider
    ) {}

    async generateResponse(prompt: string): Promise<string> {
        return this.aiProvider.generateResponse(prompt);
    }
}
