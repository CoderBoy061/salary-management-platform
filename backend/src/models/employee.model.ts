import { z } from 'zod';

export const employeeSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  jobTitle: z.string().min(2),
  country: z.string().min(2),
  salary: z.number().positive(),
  currency: z.string().length(3),
  department: z.string().min(2),
  dateOfJoining: z.string().datetime()
});

export type EmployeeInput = z.infer<typeof employeeSchema>;
