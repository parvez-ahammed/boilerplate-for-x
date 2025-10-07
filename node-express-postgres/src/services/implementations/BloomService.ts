import { BloomRepository } from '@repositories/BloomRepository';

export class BloomService {
    async initializeFilter(): Promise<void> {
        await BloomRepository.reserve(0.01, 1000);
    }

    async markAsSeen(value: string): Promise<boolean> {
        return await BloomRepository.add(value);
    }

    async hasBeenSeen(value: string): Promise<boolean> {
        return await BloomRepository.exists(value);
    }
}
