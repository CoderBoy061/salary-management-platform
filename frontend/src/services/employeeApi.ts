import axios from 'axios';
import { Employee, CountryInsight, EmployeeListResponse } from '../models/employee';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';
const api = axios.create({ baseURL });

export const employeeApi = {
  list: async (params: { page: number; pageSize: number; search: string }) =>
    (
      await api.get<EmployeeListResponse>('/employees', {
        params
      })
    ).data,
  create: async (payload: Omit<Employee, 'id'>) => (await api.post<Employee>('/employees', payload)).data,
  update: async (id: string, payload: Omit<Employee, 'id'>) => (await api.put<Employee>(`/employees/${id}`, payload)).data,
  remove: async (id: string) => api.delete(`/employees/${id}`),
  countryInsight: async (country: string) =>
    (await api.get<CountryInsight>(`/employees/insights/country/${encodeURIComponent(country)}`)).data,
  avgByJobTitle: async (country: string, jobTitle: string) =>
    (await api.get<{ avgSalary: number; count: number }>(`/employees/insights/job-title?country=${encodeURIComponent(country)}&jobTitle=${encodeURIComponent(jobTitle)}`)).data,
  countryDistribution: async () =>
    (await api.get<Array<{ country: string; count: number; avgSalary: number }>>('/employees/insights/country-distribution')).data
};
