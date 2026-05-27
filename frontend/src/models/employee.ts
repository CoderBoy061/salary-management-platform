export type Employee = {
  id: string;
  fullName: string;
  email: string;
  jobTitle: string;
  country: string;
  salary: number;
  currency: string;
  department: string;
  dateOfJoining: string;
};

export type CountryInsight = {
  minSalary: number;
  maxSalary: number;
  avgSalary: number;
  medianSalary: number;
  employeeCount: number;
};

export type EmployeeListResponse = {
  data: Employee[];
  total: number;
  page: number;
  pageSize: number;
};
