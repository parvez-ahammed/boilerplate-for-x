import { IInteraction } from '@interfaces/IInteractions';
import { BaseRepository } from './BaseRepository';
import { TABLE_NAMES } from '@configs/db';

export class InteractionsRepository extends BaseRepository<IInteraction> {
    constructor() {
        super(TABLE_NAMES.INTERACTIONS);
    }
}
