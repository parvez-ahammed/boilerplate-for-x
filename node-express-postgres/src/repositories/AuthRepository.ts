import { IAuth } from '@interfaces/IAuth';
import { BaseRepository } from './BaseRepository';
import { TABLE_NAMES } from '@configs/db';

export class AuthRepository extends BaseRepository<IAuth> {
    constructor() {
        super(TABLE_NAMES.AUTH);
    }
}
