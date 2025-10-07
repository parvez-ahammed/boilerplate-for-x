import { Container } from 'inversify';
import { TYPES } from './types';
import { IAIProvider } from '@interfaces/IAIProvider';
import { GeminiProvider } from '@providers/GeminiProvider';
import { AIRepository } from '@repositories/AIRepository';
import { AIService } from '@services/AIService';
import { UserRepository } from '@repositories/UserRepository';
import { InteractionsService } from '@services/InteractionsService';
import { StoryService } from '@services/StoryService';
import { UserService } from '@services/UserService';
import IUserService from 'src/services/interfaces/IUserService';
import UserController from '@controllers/v1/UserController';
import AuthController from '@controllers/v1/AuthController';
import { AuthService } from '@services/AuthService';
import { AuthRepository } from '@repositories/AuthRepository';
import StoryController from '@controllers/v1/StoryController';

const container = new Container();

// AI
container
    .bind<IAIProvider>(TYPES.IAIProvider)
    .to(GeminiProvider)
    .inSingletonScope();
container
    .bind<AIRepository>(TYPES.AIRepository)
    .to(AIRepository)
    .inSingletonScope();
container.bind<AIService>(TYPES.AIService).to(AIService).inSingletonScope();

// Users
container
    .bind<UserRepository>(TYPES.UserRepository)
    .to(UserRepository)
    .inSingletonScope();
container
    .bind<IUserService>(TYPES.UserService)
    .to(UserService)
    .inSingletonScope();

container
    .bind<UserController>(TYPES.UserController)
    .to(UserController)
    .inSingletonScope();

// Auth
container
    .bind<AuthRepository>(TYPES.AuthRepository)
    .to(AuthRepository)
    .inSingletonScope();
container
    .bind<AuthService>(TYPES.AuthService)
    .to(AuthService)
    .inSingletonScope();
container
    .bind<AuthController>(TYPES.AuthController)
    .to(AuthController)
    .inSingletonScope();

// Interactions
container
    .bind<InteractionsService>(TYPES.InteractionsService)
    .to(InteractionsService)
    .inSingletonScope();

// Stories
container
    .bind<StoryService>(TYPES.StoryService)
    .to(StoryService)
    .inSingletonScope();
container
    .bind<StoryController>(TYPES.StoryController)
    .to(StoryController)
    .inSingletonScope();

export { container };
