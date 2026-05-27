import { Sequelize } from "sequelize";

const databaseUrl = process.env.DATABASE_URL;

export const sequelize =
  databaseUrl &&
  (databaseUrl.startsWith("postgres://") ||
    databaseUrl.startsWith("postgresql://"))
    ? new Sequelize(databaseUrl, {
        dialect: "postgres",
        dialectOptions: {
          ssl: { require: true, rejectUnauthorized: false },
        },
        logging: true,
      })
    : new Sequelize({
        dialect: "sqlite",
        storage: databaseUrl?.replace("file:", "") || "./dev.db",
        logging: true,
      });
