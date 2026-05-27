import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from '../src/views/App';

const dispatchMock = vi.fn();

vi.mock('../src/store/hooks', () => ({
  useAppDispatch: () => dispatchMock,
  useAppSelector: () => ({
    employees: [],
    total: 0,
    page: 1,
    pageSize: 10,
    search: '',
    form: {
      fullName: '',
      email: '',
      jobTitle: '',
      country: '',
      salary: 0,
      currency: '',
      department: '',
      dateOfJoining: new Date().toISOString()
    },
    editingId: null,
    countryInsight: null,
    jobInsight: null,
    distribution: [{ country: 'India', count: 7000, avgSalary: 800 }],
    listLoading: false,
    submitLoading: false,
    error: null
  })
}));

vi.mock('../src/store/actions/employee.actions', () => ({
  fetchEmployees: vi.fn(() => ({ type: 'employee/fetchEmployees' })),
  fetchCountryDistribution: vi.fn(() => ({ type: 'employee/fetchCountryDistribution' })),
  fetchCountryInsight: vi.fn(() => ({ type: 'employee/fetchCountryInsight' })),
  fetchJobInsight: vi.fn(() => ({ type: 'employee/fetchJobInsight' })),
  createEmployee: vi.fn(() => ({ type: 'employee/createEmployee' })),
  updateEmployee: vi.fn(() => ({ type: 'employee/updateEmployee' })),
  deleteEmployee: vi.fn(() => ({ type: 'employee/deleteEmployee' }))
}));

vi.mock('../src/store/reducers/employee.reducer', () => ({
  setForm: vi.fn((payload) => ({ type: 'employee/setForm', payload })),
  startEdit: vi.fn((payload) => ({ type: 'employee/startEdit', payload })),
  resetForm: vi.fn(() => ({ type: 'employee/resetForm' })),
  setTableParams: vi.fn((payload) => ({ type: 'employee/setTableParams', payload }))
}));

describe('App', () => {
  it('renders heading and base sections', async () => {
    render(<App />);
    expect(screen.getByText('Salary Management')).toBeInTheDocument();
    expect(screen.getByText('Salary Insights')).toBeInTheDocument();
    expect(await screen.findByText(/Largest Workforce Country:/)).toBeInTheDocument();
  });

  it('shows add new employee button by default', async () => {
    render(<App />);
    expect(screen.getByRole('button', { name: 'Add New Employee' })).toBeInTheDocument();
  });
});
