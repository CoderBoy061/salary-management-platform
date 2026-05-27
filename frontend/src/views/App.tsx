import { Button, Card, Col, Form, Input, InputNumber, Modal, Row, Select, Space, Table, Typography, message } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  createEmployee,
  deleteEmployee,
  fetchCountryDistribution,
  fetchCountryInsight,
  fetchEmployees,
  fetchJobInsight,
  updateEmployee
} from '../store/actions/employee.actions';
import { resetForm, setForm, setTableParams, startEdit } from '../store/reducers/employee.reducer';

const { Title, Text } = Typography;

export const App = () => {
  const dispatch = useAppDispatch();
  const { employees, form, editingId, countryInsight, jobInsight, distribution, listLoading, submitLoading, page, pageSize, total, search } =
    useAppSelector((state) => state.employee);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedTitle, setSelectedTitle] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(search);
  const departmentOptions = ['Engineering', 'Product', 'HR', 'Quality', 'Analytics', 'Finance', 'Operations'];
  const currencyOptions = ['INR', 'USD', 'EUR', 'GBP', 'CAD'];

  useEffect(() => {
    void dispatch(fetchEmployees({ page, pageSize, search }));
    void dispatch(fetchCountryDistribution());
  }, [dispatch, page, pageSize, search]);

  useEffect(() => {
    if (!selectedCountry) return;
    void dispatch(fetchCountryInsight(selectedCountry));
  }, [dispatch, selectedCountry]);

  useEffect(() => {
    if (!selectedCountry || !selectedTitle) return;
    void dispatch(fetchJobInsight({ country: selectedCountry, jobTitle: selectedTitle }));
  }, [dispatch, selectedCountry, selectedTitle]);

  useEffect(() => {
    const handle = setTimeout(() => {
      if (searchInput === search) return;
      dispatch(setTableParams({ page: 1, pageSize, search: searchInput.trim() }));
    }, 400);

    return () => clearTimeout(handle);
  }, [dispatch, pageSize, search, searchInput]);

  const countries = useMemo(() => Array.from(new Set(employees.map((x) => x.country))).sort(), [employees]);
  const titles = useMemo(() => Array.from(new Set(employees.map((x) => x.jobTitle))).sort(), [employees]);
  const topCountry = distribution[0];
  const isFormValid =
    form.fullName.trim().length > 1 &&
    form.email.trim().length > 3 &&
    form.jobTitle.trim().length > 1 &&
    form.department.trim().length > 1 &&
    form.country.trim().length > 1 &&
    form.currency.trim().length === 3 &&
    Number(form.salary) > 0;

  const openAddModal = () => {
    dispatch(resetForm());
    setIsModalOpen(true);
  };

  const openEditModal = (record: (typeof employees)[number]) => {
    dispatch(startEdit(record));
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    dispatch(resetForm());
  };

  const onSave = async () => {
    if (!isFormValid) {
      message.error('Please fill all required fields with valid values.');
      return;
    }
    if (editingId) {
      await dispatch(updateEmployee({ id: editingId, payload: form }));
      setIsModalOpen(false);
      void dispatch(fetchEmployees({ page, pageSize, search }));
      return;
    }
    await dispatch(createEmployee(form));
    setIsModalOpen(false);
    void dispatch(fetchEmployees({ page: 1, pageSize, search }));
  };

  return (
    <div style={{ maxWidth: 1240, margin: '24px auto', padding: '0 16px' }}>
      <Card
        style={{ borderRadius: 14, marginBottom: 16 }}
        styles={{ body: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 } }}
      >
        <div>
          <Title level={3} style={{ margin: 0 }}>
            Salary Management
          </Title>
          <Text type='secondary'>Manage employees and track compensation insights</Text>
        </div>
        <Button type='primary' size='large' onClick={openAddModal}>
          Add New Employee
        </Button>
      </Card>

      <Card title='Employees' style={{ borderRadius: 14 }}>
        <Space style={{ marginBottom: 12, width: '100%', justifyContent: 'space-between' }}>
          <Input.Search
            placeholder='Search by name, email, title, country, department'
            allowClear
            style={{ maxWidth: 460 }}
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </Space>
        <Table
          rowKey='id'
          dataSource={employees}
          pagination={{
            current: page,
            pageSize,
            total,
            showSizeChanger: true,
            pageSizeOptions: [10, 20, 50],
            showTotal: (count) => `${count} employees`
          }}
          onChange={(pagination) =>
            dispatch(
              setTableParams({
                page: pagination.current || 1,
                pageSize: pagination.pageSize || 10,
                search
              })
            )
          }
          loading={listLoading}
          columns={[
            { title: 'Name', dataIndex: 'fullName' },
            { title: 'Email', dataIndex: 'email' },
            { title: 'Title', dataIndex: 'jobTitle' },
            { title: 'Country', dataIndex: 'country' },
            { title: 'Salary', dataIndex: 'salary' },
            { title: 'Currency', dataIndex: 'currency' },
            { title: 'Department', dataIndex: 'department' },
            {
              title: 'Action',
              render: (_, record) => (
                <Space>
                  <Button onClick={() => openEditModal(record)}>Edit</Button>
                  <Button
                    danger
                    loading={submitLoading}
                    onClick={async () => {
                      await dispatch(deleteEmployee(record.id));
                      void dispatch(fetchEmployees({ page, pageSize, search }));
                    }}
                  >
                    Delete
                  </Button>
                </Space>
              )
            }
          ]}
        />
      </Card>

      <Card title='Salary Insights' style={{ marginTop: 16, borderRadius: 14 }}>
        <Row gutter={16}>
          <Col xs={24} md={8}>
            <Select
              style={{ width: '100%' }}
              placeholder='Select Country'
              options={countries.map((x) => ({ label: x, value: x }))}
              onChange={setSelectedCountry}
            />
          </Col>
          <Col xs={24} md={8}>
            <Select
              style={{ width: '100%' }}
              placeholder='Select Job Title'
              options={titles.map((x) => ({ label: x, value: x }))}
              onChange={setSelectedTitle}
            />
          </Col>
        </Row>

        <Space direction='vertical' style={{ marginTop: 14 }}>
          {countryInsight && (
            <Text>
              Country Avg: {countryInsight.avgSalary} | Min: {countryInsight.minSalary} | Max: {countryInsight.maxSalary} | Median:{' '}
              {countryInsight.medianSalary} | Employees: {countryInsight.employeeCount}
            </Text>
          )}
          {jobInsight && (
            <Text>
              Job Avg Salary: {jobInsight.avgSalary} ({jobInsight.count} employees)
            </Text>
          )}
          {topCountry && (
            <Text>
              Largest Workforce Country: {topCountry.country} ({topCountry.count} employees, avg salary {topCountry.avgSalary})
            </Text>
          )}
        </Space>
      </Card>

      <Modal
        title={editingId ? 'Edit Employee' : 'Add New Employee'}
        open={isModalOpen}
        onCancel={closeModal}
        footer={null}
        width={720}
        destroyOnHidden
      >
        <Form layout='vertical' onFinish={() => void onSave()} style={{ marginTop: 12 }}>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label='Full Name' required rules={[{ required: true, message: 'Full name is required' }]}>
                <Input value={form.fullName} onChange={(e) => dispatch(setForm({ ...form, fullName: e.target.value }))} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label='Email'
                required
                rules={[
                  { required: true, message: 'Email is required' },
                  { type: 'email', message: 'Enter a valid email' }
                ]}
              >
                <Input value={form.email} onChange={(e) => dispatch(setForm({ ...form, email: e.target.value }))} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label='Job Title' required rules={[{ required: true, message: 'Job title is required' }]}>
                <Input value={form.jobTitle} onChange={(e) => dispatch(setForm({ ...form, jobTitle: e.target.value }))} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label='Department' required rules={[{ required: true, message: 'Department is required' }]}>
                <Select
                  placeholder='Select department'
                  showSearch
                  optionFilterProp='label'
                  options={departmentOptions.map((x) => ({ label: x, value: x }))}
                  value={form.department || undefined}
                  onChange={(value) => dispatch(setForm({ ...form, department: value }))}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={12}>
            <Col span={8}>
              <Form.Item label='Country' required rules={[{ required: true, message: 'Country is required' }]}>
                <Input value={form.country} onChange={(e) => dispatch(setForm({ ...form, country: e.target.value }))} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label='Salary' required rules={[{ required: true, message: 'Salary is required' }]}>
                <InputNumber
                  style={{ width: '100%' }}
                  min={1}
                  value={form.salary}
                  onChange={(v) => dispatch(setForm({ ...form, salary: Number(v || 0) }))}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label='Currency' required rules={[{ required: true, message: 'Currency is required' }]}>
                <Select
                  placeholder='Select currency'
                  options={currencyOptions.map((x) => ({ label: x, value: x }))}
                  value={form.currency || undefined}
                  onChange={(value) => dispatch(setForm({ ...form, currency: value }))}
                />
              </Form.Item>
            </Col>
          </Row>

          <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
            <Button onClick={closeModal}>Cancel</Button>
            <Button type='primary' htmlType='submit' loading={submitLoading} disabled={!isFormValid}>
              {editingId ? 'Update Employee' : 'Create Employee'}
            </Button>
          </Space>
        </Form>
      </Modal>
    </div>
  );
};
