import { PaginationQueryDto } from '@dtos/PaginationQuery.dto';
import { PaginationQueryBuilder } from '@utility/PaginationQueryBuilder';
import { Knex } from 'knex';
import { db } from 'knexfile';

export class BaseRepository<T> {
    protected tableName: string;
    protected db: Knex;

    constructor(tableName: string) {
        this.tableName = tableName;
        this.db = db;
    }

    async create(data: Partial<T>): Promise<T | null> {
        const result = await this.db(this.tableName)
            .insert(data)
            .returning('*');
        return result[0] || null;
    }

    async exists(condition: object): Promise<boolean> {
        const result = await this.db(this.tableName).where(condition).first();
        return !!result;
    }

    async findOne(condition: object): Promise<T | null> {
        const result = await this.db(this.tableName).where(condition).first();
        return result || null;
    }

    async findAll(paginationOptions: PaginationQueryDto): Promise<T[]> {
        const { page, per_page, order, filter, fields, filter_operator } =
            paginationOptions;
        const paginationQueryBuilder = new PaginationQueryBuilder<T>(
            this.db,
            this.tableName
        )
            .selectFields(fields)
            .applyFilters(filter, filter_operator)
            .applyPagination(page, per_page)
            .applyOrder(order);
        const result = await paginationQueryBuilder.execute();
        return result;
    }

    async findByWhere(where: Partial<T>): Promise<T[]> {
        return this.db(this.tableName).where(where).select();
    }

    async update(condition: object, updateData: object): Promise<T | null> {
        const result = await this.db(this.tableName)
            .where(condition)
            .update(updateData)
            .returning('*');
        return result[0] || null;
    }

    async delete(condition: object): Promise<T | null> {
        const result = await this.db(this.tableName)
            .where(condition)
            .delete()
            .returning('*');
        return result[0] || null;
    }

    async count(condition: object = {}): Promise<number> {
        const result = await this.db(this.tableName)
            .where(condition)
            .count('* as count');
        return Number(result[0]?.count || 0);
    }
}
