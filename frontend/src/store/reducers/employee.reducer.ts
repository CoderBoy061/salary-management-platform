import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CountryInsight, Employee } from '../../models/employee';
import {
  createEmployee,
  deleteEmployee,
  fetchCountryDistribution,
  fetchCountryInsight,
  fetchEmployees,
  fetchJobInsight,
  updateEmployee
} from '../actions/employee.actions';
import { EMPLOYEE_SLICE } from '../constants/employee.constants';

type EmployeeState = {
  employees: Employee[];
  total: number;
  page: number;
  pageSize: number;
  search: string;
  form: Omit<Employee, 'id'>;
  editingId: string | null;
  countryInsight: CountryInsight | null;
  jobInsight: { avgSalary: number; count: number } | null;
  distribution: Array<{ country: string; count: number; avgSalary: number }>;
  listLoading: boolean;
  submitLoading: boolean;
  error: string | null;
};

const emptyForm: Omit<Employee, 'id'> = {
  fullName: '',
  email: '',
  jobTitle: '',
  country: '',
  salary: 0,
  currency: '',
  department: '',
  dateOfJoining: new Date().toISOString()
};

const initialState: EmployeeState = {
  employees: [],
  total: 0,
  page: 1,
  pageSize: 10,
  search: '',
  form: emptyForm,
  editingId: null,
  countryInsight: null,
  jobInsight: null,
  distribution: [],
  listLoading: false,
  submitLoading: false,
  error: null
};

const employeeSlice = createSlice({
  name: EMPLOYEE_SLICE,
  initialState,
  reducers: {
    setForm(state, action: PayloadAction<Omit<Employee, 'id'>>) {
      state.form = action.payload;
    },
    startEdit(state, action: PayloadAction<Employee>) {
      state.editingId = action.payload.id;
      const { id, ...rest } = action.payload;
      state.form = rest;
    },
    resetForm(state) {
      state.editingId = null;
      state.form = { ...emptyForm, dateOfJoining: new Date().toISOString() };
    },
    setTableParams(state, action: PayloadAction<{ page: number; pageSize: number; search: string }>) {
      state.page = action.payload.page;
      state.pageSize = action.payload.pageSize;
      state.search = action.payload.search;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.listLoading = true;
        state.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.listLoading = false;
        state.employees = action.payload.data;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.pageSize = action.payload.pageSize;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.listLoading = false;
        state.error = action.error.message || 'Failed to load employees';
      })
      .addCase(createEmployee.pending, (state) => {
        state.submitLoading = true;
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.submitLoading = false;
        state.employees.unshift(action.payload);
        state.form = emptyForm;
        state.editingId = null;
      })
      .addCase(createEmployee.rejected, (state) => {
        state.submitLoading = false;
      })
      .addCase(updateEmployee.pending, (state) => {
        state.submitLoading = true;
      })
      .addCase(updateEmployee.fulfilled, (state, action) => {
        state.submitLoading = false;
        state.employees = state.employees.map((employee) => (employee.id === action.payload.id ? action.payload : employee));
        state.form = emptyForm;
        state.editingId = null;
      })
      .addCase(updateEmployee.rejected, (state) => {
        state.submitLoading = false;
      })
      .addCase(deleteEmployee.pending, (state) => {
        state.submitLoading = true;
      })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.submitLoading = false;
        state.employees = state.employees.filter((employee) => employee.id !== action.payload);
        state.total = Math.max(0, state.total - 1);
      })
      .addCase(deleteEmployee.rejected, (state) => {
        state.submitLoading = false;
      })
      .addCase(fetchCountryInsight.fulfilled, (state, action) => {
        state.countryInsight = action.payload;
      })
      .addCase(fetchJobInsight.fulfilled, (state, action) => {
        state.jobInsight = action.payload;
      })
      .addCase(fetchCountryDistribution.fulfilled, (state, action) => {
        state.distribution = action.payload;
      });
  }
});

export const { setForm, startEdit, resetForm, setTableParams } = employeeSlice.actions;
export const employeeReducer = employeeSlice.reducer;
