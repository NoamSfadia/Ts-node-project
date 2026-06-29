import  configDotenv  from 'dotenv';
configDotenv.config();

import knex, {Knex} from 'knex';
const Host = process.env.DB_HOST!;
const Port = Number(process.env.DB_PORT!);
const User = process.env.DB_USER!;
const Password = process.env.DB_PASSWORD!;
const Database = process.env.DB_NAME!;
export const DevDB = knex({
  client: 'pg',
  connection: {
    host: Host,     
    port: Port,             
    user: User,
    password: Password,
    database: Database
  }
});

export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable("nodes", (table) => {
    table.unique(["name"]);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.alterTable("nodes", (table) => {
    table.dropUnique(["name"]);
  });
}
