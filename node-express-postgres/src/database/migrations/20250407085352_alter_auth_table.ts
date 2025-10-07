export async function up(knex) {
    await knex.schema.alterTable('auth', (table) => {
        table.renameColumn('user_id', 'user_id_old');
    });

    await knex.schema.alterTable('auth', (table) => {
        table.uuid('user_id');
    });

    await knex.raw(`
      UPDATE auth SET user_id = user_id_old::uuid;
    `);

    await knex.schema.alterTable('auth', (table) => {
        table.dropColumn('user_id_old');
    });

    await knex.schema.alterTable('auth', (table) => {
        table
            .foreign('user_id')
            .references('id')
            .inTable('users')
            .onDelete('CASCADE');
    });
}

export async function down(knex) {
    await knex.schema.alterTable('auth', (table) => {
        table.dropForeign(['user_id']);
        table.renameColumn('user_id', 'user_id_temp');
    });

    await knex.schema.alterTable('auth', (table) => {
        table.string('user_id');
    });

    await knex.raw(`
      UPDATE auth SET user_id = user_id_temp::text;
    `);

    await knex.schema.alterTable('auth', (table) => {
        table.dropColumn('user_id_temp');
    });
}
