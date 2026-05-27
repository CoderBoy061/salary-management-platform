import { createAsyncThunk } from '@reduxjs/toolkit';
import { Employee } from '../../models/employee';
import { employeeApi } from '../../services/employeeApi';

export const fetchEmployees = createAsyncThunk(
  'employee/fetchEmployees',
  async (params: { page: number; pageSize: number; search: string }) => employeeApi.list(params)
);

export const createEmployee = createAsyncThunk('employee/createEmployee', async (payload: Omit<Employee, 'id'>) =>
  employeeApi.create(payload)
);

export const updateEmployee = createAsyncThunk(
  'employee/updateEmployee',
  async ({ id, payload }: { id: string; payload: Omit<Employee, 'id'> }) => employeeApi.update(id, payload)
);

export const deleteEmployee = createAsyncThunk('employee/deleteEmployee', async (id: string) => {
  await employeeApi.remove(id);
  return id;
});

export const fetchCountryInsight = createAsyncThunk('employee/fetchCountryInsight', async (country: string) =>
  employeeApi.countryInsight(country)
);

export const fetchJobInsight = createAsyncThunk(
  'employee/fetchJobInsight',
  async ({ country, jobTitle }: { country: string; jobTitle: string }) => employeeApi.avgByJobTitle(country, jobTitle)
);

export const fetchCountryDistribution = createAsyncThunk('employee/fetchCountryDistribution', async () =>
  employeeApi.countryDistribution()
);
