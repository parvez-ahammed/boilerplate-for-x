import redis from '@configs/redis';
import logger from '@helpers/Logger';

const FILTER_NAME = 'devjots_bloom_filter';

export const BloomRepository = {
    async reserve(errorRate: number, capacity: number): Promise<void> {
        try {
            await redis.bf.reserve(FILTER_NAME, errorRate, capacity);
            logger.info('[Bloom] Filter reserved');
        } catch (err) {
            if (!err.message.includes('exists')) {
                throw err;
            }
            logger.error('[Bloom] Filter already reserved');
        }
    },

    async add(item: string): Promise<boolean> {
        return await redis.bf.add(FILTER_NAME, item);
    },

    async exists(item: string): Promise<boolean> {
        return await redis.bf.exists(FILTER_NAME, item);
    },
};
