import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogHeader,
  DialogFooter,
} from "../ui/dialog";
import { Plus, Trash2, Building2, Shield, FileText, Edit3 } from "lucide-react";
import { Card, Paper, TextField } from "@mui/material";

type Permission = {
  id: string;
  name: string;
  status: boolean;
};

type Department = {
  name: string;
  permissions: any;
  description: string;
  status: boolean;
};

type FormProps = {
  viewDetails: boolean;
  setViewDetails: (value: boolean) => void;
  rowData: Department | null;
};

const EditDepartments = ({
  viewDetails,
  setViewDetails,
  rowData,
}: FormProps) => {
  const [departmentName, setDepartmentName] = useState("");
  const [description, setDescription] = useState("");
  const [showPermissionDialog, setShowPermissionDialog] = useState(false);
  const [newPermissionName, setNewPermissionName] = useState("");
  const [editingPermission, setEditingPermission] = useState<string | null>(
    null
  );
  const [editPermissionName, setEditPermissionName] = useState("");
  const [permissions, setPermissions] = useState<Permission[]>([
    { id: "1", name: "Read Access", status: true },
    { id: "2", name: "Write Access", status: false },
  ]);

  const addPermission = () => {
    if (newPermissionName.trim()) {
      const newPermission: Permission = {
        id: Date.now().toString(),
        name: newPermissionName.trim(),
        status: false,
      };
      setPermissions([newPermission, ...permissions]);
      setNewPermissionName("");
      setShowPermissionDialog(false);
    }
  };

  const removePermission = (id: string) => {
    if (permissions.length > 1) {
      setPermissions(permissions.filter((p) => p.id !== id));
    }
  };

  const startEditPermission = (id: string, currentName: string) => {
    setEditingPermission(id);
    setEditPermissionName(currentName);
  };

  const savePermissionEdit = () => {
    if (editingPermission && editPermissionName.trim()) {
      setPermissions(
        permissions.map((p) =>
          p.id === editingPermission
            ? { ...p, name: editPermissionName.trim() }
            : p
        )
      );
    }
    setEditingPermission(null);
    setEditPermissionName("");
  };

  const cancelPermissionEdit = () => {
    setEditingPermission(null);
    setEditPermissionName("");
  };

  const updatePermissionName = (id: string, name: string) => {
    setPermissions(permissions.map((p) => (p.id === id ? { ...p, name } : p)));
  };

  const updatePermissionStatus = (id: string, status: boolean) => {
    setPermissions(
      permissions.map((p) => (p.id === id ? { ...p, status } : p))
    );
  };

  const handleSave = () => {
    console.log("Department Data:", {
      name: departmentName,
      description,
      permissions,
    });
    setViewDetails(false);
  };

  useEffect(() => {
    if (rowData) {
      setDepartmentName(rowData.name || "");
      setPermissions(rowData.permissions || []);
      setDescription(rowData.description || "");
    }
  }, [rowData]);

  return (
    <>
      <Dialog open={viewDetails} onOpenChange={(open) => setViewDetails(open)}>
        <DialogContent className="p-0 w-full max-w-3xl bg-white rounded-xl shadow-2xl flex flex-col  overflow-hidden">
          <DialogHeader className="px-2 py-2  text-inherit border-b border-gray-300">
            <DialogTitle className="text-lg font-semibold">
              Department Details
            </DialogTitle>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto px-2 py-2 space-y-6">
            {/* Department Name Field */}
            <div className="space-y-2">
              <TextField
                label="Name"
                type="text"
                value={departmentName}
                onChange={(e) => setDepartmentName(e.target.value)}
                placeholder="Enter department name..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-400"
              />
            </div>

            {/* Description Field */}
            <div className="space-y-2">
              <TextField
                label="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter department description..."
                rows={4}
                multiline
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-400 resize-none"
              />
            </div>

            {/* Permissions Section */}
            <Paper
              className="space-y-4 p-4 "
              style={{ backgroundColor: "rgba(19 108 135 / 10%)" }}
            >
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <Shield size={16} className="text-blue-600" />
                  Permissions
                </label>
                <button
                  onClick={() => setShowPermissionDialog(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
                >
                  <Plus size={16} />
                  Add Permission
                </button>
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {permissions.map((permission, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-semibold text-sm">
                          {index + 1}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-800">
                          {permission.name}
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          startEditPermission(permission.id, permission.name)
                        }
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all duration-200"
                        title="Edit permission name"
                      >
                        <Edit3 size={14} />
                      </button>

                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            permission.status
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {permission.status ? "Active" : "Inactive"}
                        </span>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={permission.status}
                            onChange={(e) =>
                              updatePermissionStatus(
                                permission.id,
                                e.target.checked
                              )
                            }
                            className="sr-only peer"
                          />
                          <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      {permissions.length > 1 && (
                        <button
                          onClick={() => removePermission(permission.id)}
                          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-all duration-200"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Paper>
          </div>

          <DialogFooter className="px-2 py-2 bg-gray-50 border-t border-gray-200">
            <div className="flex justify-end gap-3 w-full">
              <button
                onClick={() => setViewDetails(false)}
                className="px-6 py-2 border border-gray-700 text-gray-600 font-medium rounded-lg hover:bg-gray-200 transition-all duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2  text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
                style={{ backgroundColor: "rgb(234 88 12)" }}
              >
                Save Changes
              </button>
            </div>
          </DialogFooter>
        </DialogContent>

        {/* Add Permission Dialog */}
        <Dialog
          open={showPermissionDialog}
          onOpenChange={setShowPermissionDialog}
        >
          <DialogContent className="w-full max-w-md">
            <DialogTitle className="flex items-center gap-2 ">
              Add New Permission
            </DialogTitle>
            <hr className="border-b border-gray-300" />
            <div className="py-4">
              <TextField
                label="                Permission Name
"
                type="text"
                value={newPermissionName}
                onChange={(e) => setNewPermissionName(e.target.value)}
                placeholder="Enter permission name..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    addPermission();
                  }
                }}
                autoFocus
              />
            </div>

            <DialogFooter>
              <button
                onClick={() => {
                  setShowPermissionDialog(false);
                  setNewPermissionName("");
                }}
                className="px-4 py-2 border border-gray-700 text-gray-600 font-medium rounded-lg hover:bg-gray-100 transition-all duration-200"
              >
                Cancel
              </button>
              <button
                onClick={addPermission}
                disabled={!newPermissionName?.trim()}
className="px-4 py-2 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-all duration-200"
                >
                Add Permission
              </button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Permission Dialog */}
        <Dialog
          open={!!editingPermission}
          onOpenChange={(open) => !open && cancelPermissionEdit()}
        >
          <DialogContent className="w-full max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-blue-600" />
                Edit Permission
              </DialogTitle>
            </DialogHeader>

            <div className="py-4">
              <TextField
                label="                Permission Name
"
                type="text"
                value={editPermissionName}
                onChange={(e) => setEditPermissionName(e.target.value)}
                placeholder="Enter permission name..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    savePermissionEdit();
                  }
                }}
                autoFocus
              />
            </div>

            <DialogFooter>
              <button
                onClick={cancelPermissionEdit}
                className="px-4 py-2 text-gray-600 border border-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-all duration-200"
              >
                Cancel
              </button>
              <button
                onClick={savePermissionEdit}
                disabled={!editPermissionName?.trim()}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-all duration-200"
         >
                Save
              </button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Dialog>
    </>
  );
};

export default EditDepartments;
