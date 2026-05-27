import { app } from './app';
import { sequelize } from './config/sequelize';
import './models/employee.entity';
import { logger } from './utils/logger';

const port = Number(process.env.PORT || 4000);

async function start() {
  await sequelize.authenticate();
  await sequelize.sync();
  app.listen(port, () => {
    logger.info({ port }, 'Server started');
  });
}

start().catch((error) => {
  logger.fatal({ err: error }, 'Failed to start server');
  process.exit(1);
});
