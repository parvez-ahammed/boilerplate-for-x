export async function up(knex) {
    await knex.schema.alterTable('story', (table) => {
        table
            .foreign('authorId')
            .references('id')
            .inTable('users')
            .onDelete('CASCADE');
    });
}

export async function down(knex) {
    await knex.schema.alterTable('story', (table) => {
        table.dropForeign(['authorId']);
    });
}
