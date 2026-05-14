import { Department, Permission } from './type';
 
export const departments: Department[] = [
  {
    id: 'dept-001',
    name: 'Human Resources',
    description: 'Managing employee relations and organizational culture'
  },
  {
    id: 'dept-002',
    name: 'Engineering',
    description: 'Software development and technical operations'
  },
  {
    id: 'dept-003',
    name: 'Marketing',
    description: 'Brand management and customer acquisition'
  },
  {
    id: 'dept-004',
    name: 'Finance',
    description: 'Financial planning and accounting operations'
  },
  {
    id: 'dept-005',
    name: 'Operations',
    description: 'Business operations and process management'
  }
];
 
export const permissions: Permission[] = [
  // HR Permissions
  {
    id: 'perm-hr-001',
    name: 'View Employee Records',
    description: 'Access to view employee information',
    departmentId: 'dept-001'
  },
  {
    id: 'perm-hr-002',
    name: 'Edit Employee Records',
    description: 'Modify employee information and records',
    departmentId: 'dept-001'
  },
  {
    id: 'perm-hr-003',
    name: 'Manage Payroll',
    description: 'Process payroll and compensation',
    departmentId: 'dept-001'
  },
  {
    id: 'perm-hr-004',
    name: 'Conduct Interviews',
    description: 'Interview and evaluate candidates',
    departmentId: 'dept-001'
  },
 
  // Engineering Permissions
  {
    id: 'perm-eng-001',
    name: 'Code Repository Access',
    description: 'Read and write access to code repositories',
    departmentId: 'dept-002'
  },
  {
    id: 'perm-eng-002',
    name: 'Production Deployment',
    description: 'Deploy applications to production environment',
    departmentId: 'dept-002'
  },
  {
    id: 'perm-eng-003',
    name: 'Database Administration',
    description: 'Manage and maintain database systems',
    departmentId: 'dept-002'
  },
  {
    id: 'perm-eng-004',
    name: 'API Management',
    description: 'Create and manage API endpoints',
    departmentId: 'dept-002'
  },
 
  // Marketing Permissions
  {
    id: 'perm-mkt-001',
    name: 'Campaign Management',
    description: 'Create and manage marketing campaigns',
    departmentId: 'dept-003'
  },
  {
    id: 'perm-mkt-002',
    name: 'Social Media Access',
    description: 'Manage company social media accounts',
    departmentId: 'dept-003'
  },
  {
    id: 'perm-mkt-003',
    name: 'Analytics Dashboard',
    description: 'View marketing analytics and reports',
    departmentId: 'dept-003'
  },
  {
    id: 'perm-mkt-004',
    name: 'Content Publishing',
    description: 'Publish content across marketing channels',
    departmentId: 'dept-003'
  },
 
  // Finance Permissions
  {
    id: 'perm-fin-001',
    name: 'View Financial Reports',
    description: 'Access to financial statements and reports',
    departmentId: 'dept-004'
  },
  {
    id: 'perm-fin-002',
    name: 'Approve Expenses',
    description: 'Review and approve expense reports',
    departmentId: 'dept-004'
  },
  {
    id: 'perm-fin-003',
    name: 'Budget Planning',
    description: 'Create and manage departmental budgets',
    departmentId: 'dept-004'
  },
  {
    id: 'perm-fin-004',
    name: 'Invoice Management',
    description: 'Process and manage invoices',
    departmentId: 'dept-004'
  },
 
  // Operations Permissions
  {
    id: 'perm-ops-001',
    name: 'System Monitoring',
    description: 'Monitor system performance and health',
    departmentId: 'dept-005'
  },
  {
    id: 'perm-ops-002',
    name: 'Vendor Management',
    description: 'Manage relationships with vendors and suppliers',
    departmentId: 'dept-005'
  },
  {
    id: 'perm-ops-003',
    name: 'Process Documentation',
    description: 'Create and maintain process documentation',
    departmentId: 'dept-005'
  },
  {
    id: 'perm-ops-004',
    name: 'Quality Assurance',
    description: 'Oversee quality control processes',
    departmentId: 'dept-005'
  }
];