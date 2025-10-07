import { AuthResponseDto } from '@dtos/AuthResponse.dto';
import ApiError from '@helpers/ApiError';
import { AuthRepository } from '@repositories/AuthRepository';
import { AuthDtoConversionUtlity } from '@utility/AuthDtoConversionUtility';
import { comparePassword } from '@utility/comparePasswordUtility';
import { handleRepositoryCall } from '@utility/handleRepositoryCall';
import { hashPassword } from '@utility/hashPasswordUtility';
import httpStatus from 'http-status';
import { IAuth } from '../../interfaces/IAuth';
import IAuthService from '../interfaces/IAuthService';
import TokenService from './TokenService';
import { UserService } from './UserService';
import { TYPES } from '@configs/types';
import { inject, injectable } from 'inversify';
@injectable()
export class AuthService implements IAuthService {
    private authRepository: AuthRepository;
    private userService: UserService;
    constructor(
        @inject(TYPES.AuthRepository) authRepository: AuthRepository,
        @inject(TYPES.UserService) userService: UserService
    ) {
        this.authRepository = authRepository;
        this.userService = userService;
    }

    async saveUserCredentials(userId: string, password: string): Promise<void> {
        const hashedPassword = await hashPassword(password);
        await this.authRepository.create({
            user_id: userId,
            password: hashedPassword,
        });
    }

    loginWithEmailPassword = async (email: string, password: string) => {
        const user = await handleRepositoryCall(
            this.userService.getUserByWhere({ email }),
            httpStatus.NOT_FOUND,
            'User not found'
        );

        const result = await handleRepositoryCall(
            this.authRepository.findOne({ user_id: user.id }),
            httpStatus.NOT_FOUND,
            'User not found'
        );

        const isPasswordValid = await comparePassword(
            password,
            result.password
        );

        if (!isPasswordValid) {
            throw new ApiError(
                httpStatus.BAD_REQUEST,
                'Invalid Email or Password'
            );
        }

        const tokenService = new TokenService();
        const token = tokenService.generateToken(user);

        return AuthDtoConversionUtlity.convertLoginResponse(token, user);
    };

    async deleteUserCredentials(userId: string): Promise<AuthResponseDto> {
        const result: IAuth = await handleRepositoryCall(
            this.authRepository.delete({ user_id: userId }),
            httpStatus.NOT_FOUND,
            'User ID not found'
        );

        return AuthDtoConversionUtlity.convertAuth(result);
    }
    async updatePassword(
        userId: string,
        newPassword: string,
        currentPassword: string
    ): Promise<AuthResponseDto> {
        const getResult = await handleRepositoryCall(
            this.authRepository.findOne({ user_id: userId }),
            httpStatus.NOT_FOUND,
            'User not found'
        );

        const isPasswordValid = await comparePassword(
            currentPassword,
            getResult.password
        );

        if (!isPasswordValid) {
            throw new ApiError(
                httpStatus.BAD_REQUEST,
                'Current password is incorrect'
            );
        }

        const newHashedPassword = await hashPassword(newPassword);

        const result: IAuth = await handleRepositoryCall(
            this.authRepository.update(
                { userId },
                { password: newHashedPassword }
            ),
            httpStatus.NOT_FOUND,
            'User ID not found'
        );

        return AuthDtoConversionUtlity.convertAuth(result);
    }
}
