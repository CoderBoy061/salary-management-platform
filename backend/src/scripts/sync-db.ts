import { sequelize } from '../config/sequelize';
import '../models/employee.entity';

async function syncDb() {
  await sequelize.authenticate();
  await sequelize.sync();
  console.log('Database synced');
  await sequelize.close();
}

syncDb().catch(async (error) => {
  console.error(error);
  await sequelize.close();
  process.exit(1);
});
