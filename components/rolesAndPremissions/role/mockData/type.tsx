export interface Department {
  id: string;
  name: string;
  description?: string;
}
 
export interface Permission {
  id: string;
  name: string;
  description?: string;
  departmentId: string;
}
 
export interface RoleFormData {
  roleName: string;
  departmentId: string;
  permissionId: string;
}
 
export interface FormErrors {
  roleName?: string;
  departmentId?: string;
  permissionId?: string;
}