import bcrypt from 'bcryptjs';
import { hashPassword } from '../src/utility/hashPasswordUtility';

describe('Utility - hashPasswordUtility', () => {
    const rawPassword = 'mySecret123';

    it('should call bcrypt.hash with correct parameters', async () => {
        const bcryptHashMock = jest.spyOn(bcrypt, 'hash') as jest.Mock;

        bcryptHashMock.mockResolvedValue('mockHashedPassword');

        const result = await hashPassword(rawPassword);

        expect(bcryptHashMock).toHaveBeenCalledWith(rawPassword, 10);
        expect(result).toBe('mockHashedPassword');

        bcryptHashMock.mockRestore();
    });

    it('should return a bcrypt hash and validate with bcrypt.compare', async () => {
        const hashedPassword = await hashPassword(rawPassword);

        const isMatch = await bcrypt.compare(rawPassword, hashedPassword);

        expect(typeof hashedPassword).toBe('string');
        expect(hashedPassword).not.toBe(rawPassword);
        expect(isMatch).toBe(true);
    });
});
