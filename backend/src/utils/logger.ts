import pino from 'pino';

const level = process.env.LOG_LEVEL || 'info';

export const logger = pino({
  level,
  base: { service: 'salary-management-backend' },
  timestamp: pino.stdTimeFunctions.isoTime
});
