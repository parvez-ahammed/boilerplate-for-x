import logger from '@helpers/Logger';
import { createClient } from 'redis';

const redis = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379',
});

redis.on('error', () => {
    logger.error('Redis Client Error');
});

export const connectRedis = async () => {
    try {
        await redis.connect();
        logger.info('Redis connection established');
    } catch (error) {
        logger.error(error);
        logger.error('Redis connection error: ');
        process.exit(1);
    }
};

export default redis;
