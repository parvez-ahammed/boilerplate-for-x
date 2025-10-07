import http from 'http';
import { app, checkDbConnection } from './app';
import { appConfig } from '@configs/config';
import logger from '@helpers/Logger';
import { connectRedis } from '@configs/redis';
logger.info('Hello from Dev Jots API!');
import 'reflect-metadata';

const server: http.Server = http.createServer(app);

async function startServer() {
    await checkDbConnection();
    await connectRedis();
    server.listen(appConfig.port, '0.0.0.0', () =>
        logger.info(`Server is running on http://localhost:${appConfig.port}`)
    );
}

startServer();
