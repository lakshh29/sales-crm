import React, { useState, useEffect } from "react";
import { ChevronDown, Save, X, AlertCircle } from "lucide-react";
import { Department, Permission, RoleFormData, FormErrors } from "./mockData/type";
import { departments, permissions } from "./mockData/mock";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { TextField } from "@mui/material";

interface RoleCreationFormProps {
  onSubmit?: (
    formData: RoleFormData,
    selectedDepartment: Department,
    selectedPermission: Permission
  ) => void;
  onCancel?: () => void;
  roleForm: boolean;
  onClose: () => void;
}

const CreateRole: React.FC<RoleCreationFormProps> = ({
  onSubmit,
  roleForm,
  onCancel,
  onClose,
}) => {
  const [formData, setFormData] = useState<RoleFormData>({
    roleName: "",
    departmentId: "",
    permissionId: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [departmentDropdownOpen, setDepartmentDropdownOpen] = useState(false);
  const [permissionDropdownOpen, setPermissionDropdownOpen] = useState(false);

  // Get available permissions for selected department
  const availablePermissions = formData.departmentId
    ? permissions.filter(
        (permission) => permission.departmentId === formData.departmentId
      )
    : [];

  // Reset permission when department changes
  useEffect(() => {
    if (formData.departmentId && formData.permissionId) {
      const isValidPermission = availablePermissions.some(
        (permission) => permission.id === formData.permissionId
      );
      if (!isValidPermission) {
        setFormData((prev) => ({ ...prev, permissionId: "" }));
      }
    }
  }, [formData.departmentId, formData.permissionId, availablePermissions]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.roleName.trim()) {
      newErrors.roleName = "Role name is required";
    } else if (formData.roleName.trim().length < 2) {
      newErrors.roleName = "Role name must be at least 2 characters";
    }

    if (!formData.departmentId) {
      newErrors.departmentId = "Department selection is required";
    }

    if (!formData.permissionId) {
      newErrors.permissionId = "Permission selection is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const selectedDepartment = departments.find(
        (dept) => dept.id === formData.departmentId
      );
      const selectedPermission = permissions.find(
        (perm) => perm.id === formData.permissionId
      );

      if (selectedDepartment && selectedPermission) {
        // Log the full department object and selected permission
        console.log("Form Submission:");
        console.log("Role Name:", formData.roleName);
        console.log("Full Department Object:", selectedDepartment);
        console.log("Selected Permission:", selectedPermission);
        console.log("Form Data:", formData);

        onSubmit?.(formData, selectedDepartment, selectedPermission);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setFormData({ roleName: "", departmentId: "", permissionId: "" });
    setErrors({});
    onCancel?.();
  };

  const handleInputChange = (field: keyof RoleFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const selectedDepartment = departments.find(
    (dept) => dept.id === formData.departmentId
  );
  const selectedPermission = permissions.find(
    (perm) => perm.id === formData.permissionId
  );

  return (
    <Dialog open={roleForm} onOpenChange={onClose}>
      <DialogContent className="p-2 w-full max-w-2xl bg-white rounded-md flex flex-col max-h-[90vh]">
        <DialogTitle className="text-lg font-semibold">Create Role</DialogTitle>
        <hr className="border-t border-gray-300" />
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Name Input */}
            <div>
             
              <TextField
              label='Role Name'
                type="text"
                id="roleName"
                value={formData.roleName}
                onChange={(e) => handleInputChange("roleName", e.target.value)}
                className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.roleName ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter role name"
                aria-describedby={
                  errors.roleName ? "roleName-error" : undefined
                }
              />
              {errors.roleName && (
                <p
                  id="roleName-error"
                  className="mt-1 text-sm text-red-600 flex items-center"
                >
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.roleName}
                </p>
              )}
            </div>

            {/* Department Selection */}
            <div>
              
              <div className="relative">
                <button
                
                  type="button"
                  id="department"
                  onClick={() =>
                    setDepartmentDropdownOpen(!departmentDropdownOpen)
                  }
                  className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-left flex items-center justify-between ${
                    errors.departmentId ? "border-red-500" : "border-gray-300"
                  }`}
                  aria-haspopup="listbox"
                  aria-expanded={departmentDropdownOpen}
                  aria-describedby={
                    errors.departmentId ? "department-error" : undefined
                  }
                >
                  <span
                    className={
                      selectedDepartment ? "text-gray-900" : "text-gray-500"
                    }
                  >
                    {selectedDepartment
                      ? selectedDepartment.name
                      : "Select a department"}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      departmentDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {departmentDropdownOpen && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {departments.map((department) => (
                      <button
                        key={department.id}
                        type="button"
                        onClick={() => {
                          handleInputChange("departmentId", department.id);
                          setDepartmentDropdownOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-left hover:bg-blue-50 focus:bg-blue-50 focus:outline-none ${
                          formData.departmentId === department.id
                            ? "bg-blue-100 text-blue-900"
                            : "text-gray-900"
                        }`}
                        role="option"
                        aria-selected={formData.departmentId === department.id}
                      >
                        <div>
                          <div className="font-medium">{department.name}</div>
                          {department.description && (
                            <div className="text-sm text-gray-500">
                              {department.description}
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {errors.departmentId && (
                <p
                  id="department-error"
                  className="mt-1 text-sm text-red-600 flex items-center"
                >
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.departmentId}
                </p>
              )}
            </div>

            {/* Permission Selection */}
            <div>
              <label
                htmlFor="permission"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Permission <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <button
                  type="button"
                  id="permission"
                  disabled={!formData.departmentId}
                  onClick={() =>
                    setPermissionDropdownOpen(!permissionDropdownOpen)
                  }
                  className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-left flex items-center justify-between ${
                    errors.permissionId ? "border-red-500" : "border-gray-300"
                  } ${
                    !formData.departmentId
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : ""
                  }`}
                  aria-haspopup="listbox"
                  aria-expanded={permissionDropdownOpen}
                  aria-describedby={
                    errors.permissionId ? "permission-error" : undefined
                  }
                >
                  <span
                    className={
                      selectedPermission ? "text-gray-900" : "text-gray-500"
                    }
                  >
                    {selectedPermission
                      ? selectedPermission.name
                      : !formData.departmentId
                      ? "Select a department first"
                      : "Select a permission"}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      permissionDropdownOpen ? "rotate-180" : ""
                    } ${!formData.departmentId ? "text-gray-400" : ""}`}
                  />
                </button>

                {permissionDropdownOpen && formData.departmentId && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {availablePermissions.map((permission) => (
                      <button
                        key={permission.id}
                        type="button"
                        onClick={() => {
                          handleInputChange("permissionId", permission.id);
                          setPermissionDropdownOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-left hover:bg-blue-50 focus:bg-blue-50 focus:outline-none ${
                          formData.permissionId === permission.id
                            ? "bg-blue-100 text-blue-900"
                            : "text-gray-900"
                        }`}
                        role="option"
                        aria-selected={formData.permissionId === permission.id}
                      >
                        <div>
                          <div className="font-medium">{permission.name}</div>
                          {permission.description && (
                            <div className="text-sm text-gray-500">
                              {permission.description}
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {errors.permissionId && (
                <p
                  id="permission-error"
                  className="mt-1 text-sm text-red-600 flex items-center"
                >
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.permissionId}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={handleCancel}
  className="text-gray-600  p-2 font-semibold rounded-xl bg-white
                                hover:bg-gray-100 transition-all duration-300
                                border border-gray-300 hover:border-gray-400
                              "              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                 className="bg-orange-600 p-2 hover:bg-orange-700 hover:to-indigo-800
                                text-white font-semibold rounded-xl
                                shadow-lg hover:shadow-xl
                                transition-all duration-300 transform 
                                hover:scale-105 active:scale-95
                              "
          >
                {isSubmitting ? "Saving..." : "Save Role"}
              </button>
            </div>
          </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateRole;
