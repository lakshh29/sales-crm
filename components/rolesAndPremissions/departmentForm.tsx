"use client";
import React from "react";
import {
  Autocomplete,
  Stack,
  TextField,
  Collapse,
  Paper,
  IconButton,
  Chip,
  DialogActions,
} from "@mui/material";
import { ChevronDown, ChevronUp, Plus, Trash2, Building2 } from "lucide-react";
import { useForm } from "@tanstack/react-form";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";

// Define Department type with expanded state
type Department = {
  name: string;
  permission: string[];
  description: string;
  status: boolean;
  expanded: boolean;
};

type FormProps = {
  onClose: () => void;
  formData: boolean;
};

export default function DepartmentForm({ onClose, formData }: FormProps) {
  const [inputValue, setInputValue] = React.useState<string>("");

  const form = useForm({
    defaultValues: {
      departments: [
        {
          name: "",
          permission: [],
          description: "",
          status: true,
          expanded: true, // First form starts expanded
        },
      ] as Department[],
    },
    onSubmit: async ({ value }) => {
      console.log("Form Submitted ✅", value);
      handleClose()
    },
  });

  const toggleExpanded = (index: number) => {
    form.setFieldValue("departments", (prev: Department[]) =>
      prev.map((dept, i) => ({
        ...dept,
        expanded: i === index ? !dept.expanded : dept.expanded,
      }))
    );
  };

  const addNewDepartment = () => {
    form.setFieldValue("departments", (prev: Department[]) => [
      // Collapse all previous departments
      ...prev.map((dept) => ({ ...dept, expanded: false })),
      // Add new expanded department
      {
        name: "",
        permission: [],
        description: "",
        status: false,
        expanded: true,
      },
    ]);
  };

  const removeDepartment = (index: number, totalCount: number) => {
    if (totalCount <= 1) return; // Prevent removing the last department

    form.setFieldValue("departments", (prev: Department[]) => {
      const newDepts = prev.filter((_, i) => i !== index);
      // If we removed the expanded one, expand the first one
      const hasExpanded = newDepts.some((dept) => dept.expanded);
      if (!hasExpanded && newDepts.length > 0) {
        newDepts[0].expanded = true;
      }
      return newDepts;
    });
  };

  const handleClose=()=>{
    form.reset()
    onClose()
  }

  return (
    <Dialog open={formData} onOpenChange={handleClose}>
      <DialogContent className="p-2 w-full max-w-2xl bg-white rounded-md flex flex-col max-h-[90vh]">
        <DialogTitle className="text-lg font-semibold">
          Create Department
        </DialogTitle>
        <hr className="border-t border-gray-300" />

        <div className="flex-1 overflow-y-auto pr-2 ">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
            className="space-y-6"
          >
            <form.Field name="departments">
              {(field) => (
                <>
                  <div className="space-y-4">
                    {field.state.value.map((department, index) => (
                      <Paper
                        key={index}
                        elevation={department.expanded ? 8 : 2}
                        className={`
                      transition-all duration-500 ease-in-out transform
                      ${
                        department.expanded
                          ? "ring-2 ring-blue-400 ring-opacity-50 shadow-xl scale-[1.02]"
                          : "hover:shadow-lg hover:scale-[1.01]"
                      }
                      rounded-2xl overflow-hidden border border-gray-200/50
                    `}
                        style={{
                          background: department.expanded
                            ? "linear-gradient(135deg, #ffffff 0%, #f8faff 100%)"
                            : "#ffffff",
                        }}
                      >
                        {/* Header */}
                        <div
                          className={`
                        px-1 py-1 cursor-pointer transition-all duration-300
                        ${
                          department.expanded
                            ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white"
                            : "bg-gray-50 hover:bg-gray-100 text-gray-800"
                        }
                      `}
                          onClick={() => toggleExpanded(index)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div
                                className={`
                            w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300
                            ${
                              department.expanded
                                ? "bg-white/20"
                                : "bg-blue-100"
                            }
                          `}
                              >
                                <span
                                  className={`
                              font-bold text-lg
                              ${
                                department.expanded
                                  ? "text-white"
                                  : "text-blue-600"
                              }
                            `}
                                >
                                  {index + 1}
                                </span>
                              </div>
                              <div>
                                <h3 className="font-semibold text-lg">
                                  {department.name ||
                                    `Department ${index + 1}`}
                                </h3>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              {field.state.value.length > 1 && (
                                <IconButton
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    removeDepartment(
                                      index,
                                      field.state.value.length
                                    );
                                  }}
                                  className={`
                                transition-all duration-300 hover:scale-110
                                ${
                                  department.expanded
                                    ? "text-white hover:bg-white/20"
                                    : "text-red-500 hover:bg-red-50"
                                }
                              `}
                                  size="small"
                                >
                                  <Trash2 size={18}  />
                                </IconButton>
                              )}

                              <IconButton
                                className={`
                              transition-all duration-300 hover:scale-110
                              ${
                                department.expanded
                                  ? "text-white hover:bg-white/20"
                                  : "text-gray-600 hover:bg-gray-200"
                              }
                            `}
                                size="small"
                              >
                                {department.expanded ? (
                                  <ChevronUp size={20} />
                                ) : (
                                  <ChevronDown size={20} />
                                )}
                              </IconButton>
                            </div>
                          </div>
                        </div>

                        {/* Collapsible Content */}
                        <Collapse
                          in={department.expanded}
                          timeout={500}
                          easing={{
                            enter: "cubic-bezier(0.4, 0, 0.2, 1)",
                            exit: "cubic-bezier(0.4, 0, 0.6, 1)",
                          }}
                        >
                          <div className="p-3 space-y-3">
                            {/* Department Name */}
                            <form.Field
                              name={`departments[${index}].name`}
                            >
                              {(f) => (
                                <div className="space-y-2">
                                  <TextField
                                    fullWidth
                                    label="Name"
                                    value={f.state.value}
                                    onChange={(e) =>
                                      f.handleChange(e.target.value)
                                    }
                                    onBlur={f.handleBlur}
                                    placeholder="Enter name..."
                                    variant="outlined"
                                    className="transition-all duration-300 hover:shadow-md focus-within:shadow-lg"
                                    sx={{
                                      "& .MuiOutlinedInput-root": {
                                        borderRadius: "12px",
                                        "&:hover fieldset": {
                                          borderColor: "#3B82F6",
                                        },
                                        "&.Mui-focused fieldset": {
                                          borderColor: "#3B82F6",
                                          borderWidth: "2px",
                                        },
                                      },
                                    }}
                                  />
                                </div>
                              )}
                            </form.Field>

                            {/* Permissions */}
                            <form.Field
                              name={`departments[${index}].permission`}
                            >
                              {(permissionField) => {
                                const values = Array.isArray(
                                  permissionField.state.value
                                )
                                  ? permissionField.state.value
                                  : [];

                                const handleFeatureList = (
                                  _: any,
                                  newValue: string[]
                                ) => {
                                  const cleaned = newValue
                                    .map((val) => val.trim())
                                    .filter((val) => val !== "");
                                  permissionField.handleChange(cleaned);
                                };

                                const handleKeyDown = (
                                  event: React.KeyboardEvent
                                ) => {
                                  if (
                                    event.key === "Enter" &&
                                    inputValue.trim() !== ""
                                  ) {
                                    event.preventDefault();
                                    const newValues = [
                                      ...values,
                                      inputValue.trim(),
                                    ];
                                    permissionField.handleChange(newValues);
                                    setInputValue("");
                                  }
                                };

                                return (
                                  <div className="space-y-2">
                                    <Autocomplete
                                      multiple
                                      freeSolo
                                      fullWidth
                                      options={[]}
                                      value={values}
                                      onChange={handleFeatureList}
                                      inputValue={inputValue}
                                      onInputChange={(_, newInput) =>
                                        setInputValue(newInput || "")
                                      }
                                      renderInput={(params) => (
                                        <TextField
                                          label="Permissions"
                                          {...params}
                                          placeholder="Type and press Enter to add permissions..."
                                          onKeyDown={handleKeyDown}
                                          variant="outlined"
                                          sx={{
                                            "& .MuiOutlinedInput-root": {
                                              borderRadius: "12px",
                                              "&:hover fieldset": {
                                                borderColor: "#3B82F6",
                                              },
                                              "&.Mui-focused fieldset": {
                                                borderColor: "#3B82F6",
                                                borderWidth: "2px",
                                              },
                                            },
                                          }}
                                        />
                                      )}
                                      renderTags={(value, getTagProps) =>
                                        value.map((option, index) => (
                                          <Chip
                                            variant="outlined"
                                            label={option}
                                            {...getTagProps({ index })}
                                            key={index}
                                            className="bg-blue-50 text-blue-700 border-blue-200"
                                          />
                                        ))
                                      }
                                    />
                                  </div>
                                );
                              }}
                            </form.Field>

                            {/* Description */}
                            <form.Field
                              name={`departments[${index}].description`}
                            >
                              {(f) => (
                                <div className="space-y-2">
                                  <TextField
                                    label="Description"
                                    fullWidth
                                    value={f.state.value}
                                    onChange={(e) =>
                                      f.handleChange(e.target.value)
                                    }
                                    onBlur={f.handleBlur}
                                    multiline
                                    rows={4}
                                    placeholder="Enter department description..."
                                    variant="outlined"
                                    sx={{
                                      "& .MuiOutlinedInput-root": {
                                        borderRadius: "12px",
                                        "&:hover fieldset": {
                                          borderColor: "#3B82F6",
                                        },
                                        "&.Mui-focused fieldset": {
                                          borderColor: "#3B82F6",
                                          borderWidth: "2px",
                                        },
                                      },
                                    }}
                                  />
                                </div>
                              )}
                            </form.Field>
                          </div>
                        </Collapse>
                      </Paper>
                    ))}
                  </div>
                  {/* Add New Department Button */}
                  <div className="flex">
                    <Button
                      type="button"
                      onClick={addNewDepartment}
                      className="fixed bottom-3 left-2  px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600  
                hover:from-green-600 hover:to-emerald-700
                text-white font-semibold rounded-xl
                shadow-sm hover:shadow-sm
                transition-all duration-300 transform 
                hover:scale-105 active:scale-95"
                    >
                      <Plus
                        size={20}
                        className="group-hover:rotate-90 transition-transform duration-300"
                      />
                      Add
                    </Button>
                  </div>
                </>
              )}
            </form.Field>
          </form>
        </div>
          <hr className="border-t border-gray-300" />
        <div className=" bg-white  flex justify-end gap-4">
          <Button
            type="button"
            onClick={handleClose}
            className="text-gray-600 font-semibold rounded-xl bg-white
                                hover:bg-gray-100 transition-all duration-300
                                border border-gray-300 hover:border-gray-400
                              "
          >
            Cancel
          </Button>
          <Button
            type="submit"
              onClick={() => form.handleSubmit()}

            className="bg-orange-600 hover:bg-orange-700 hover:to-indigo-800
                                text-white font-semibold rounded-xl
                                shadow-lg hover:shadow-xl
                                transition-all duration-300 transform 
                                hover:scale-105 active:scale-95
                              "
          >
            Save
          </Button>
        </div>
        {/* Submit Button */}
      </DialogContent>
    </Dialog>
  );
}
