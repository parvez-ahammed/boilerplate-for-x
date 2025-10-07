import { injectable } from 'inversify';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { aiConfig } from '@configs/ai';
import { appConfig } from '@configs/config';
import { IAIProvider } from '@interfaces/IAIProvider';

@injectable()
export class GeminiProvider implements IAIProvider {
    private readonly model;

    constructor() {
        const genAI = new GoogleGenerativeAI(appConfig.geminiApiKey);
        this.model = genAI.getGenerativeModel({ model: aiConfig.geminiModel });
    }

    async generateResponse(prompt: string): Promise<string> {
        const result = await this.model.generateContent(prompt);
        return result.response.text();
    }
}
