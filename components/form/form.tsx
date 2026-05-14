import React from "react";
import { useForm } from "@tanstack/react-form";
import {
  TextField,
  Button,
  Box,
  Chip,
  Typography,
  Paper,
  Stack,
  InputAdornment,
  FormHelperText,
  Divider,
  Autocomplete,
} from "@mui/material";
import {
  Person,
  Business,
  Security,
  Description,
  Close,
  Send,
} from "@mui/icons-material";

type FormValues = {
  name: string;
  permissions: string[];
  description: string;
};

type FormProps = {
  onClose: () => void;
};

export default function MaterialForm({ onClose }: FormProps) {
  const [departmentInput, setDepartmentInput] = React.useState("");
  const [inputValue, setInputValue] = React.useState<string>(""); // ✅ always string
  const form = useForm({
    defaultValues: {
      name: "",
      permissions: [],
      description: "",
    } as FormValues,
    onSubmit: async ({ value }: { value: FormValues }) => {
      console.log("Form submitted:", value);
      // Add success handling here
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <Stack spacing={3}>
        {/* Name Field */}
        <form.Field name="name">
          {(field) => (
            <TextField
              fullWidth
              label="Name"
              variant="outlined"
              value={field.state.value ?? ""}
              onChange={(e) => field.handleChange(e.target.value)}
              error={!!field.state.meta.errors.length}
              helperText={field.state.meta.errors.join(", ")}
              // InputProps={{
              //   startAdornment: (
              //     <InputAdornment position="start">
              //       <Person color="action" />
              //     </InputAdornment>
              //   ),
              // }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "&:hover fieldset": {
                    borderColor: "primary.main",
                  },
                },
              }}
            />
          )}
        </form.Field>

        {/* Department Field */}
        <form.Field name="permissions">
          {(field) => {
            const values = Array.isArray(field.state.value)
              ? field.state.value
              : [];

            const handleFeatureList = (_: any, newValue: string[]) => {
              const cleaned = newValue
                .map((val) => val.trim())
                .filter((val) => val !== "");
              field.handleChange(cleaned); // ✅ update Formik array
            };

            const handleKeyDown = (event: React.KeyboardEvent) => {
              if (event.key === "Enter" && inputValue.trim() !== "") {
                event.preventDefault(); // prevent form submit
                const newValues = [...values, inputValue.trim()];
                field.handleChange(newValues); // ✅ push into Formik
                setInputValue(""); // ✅ clear text
              }
            };

            return (
              <Autocomplete
                multiple
                freeSolo
                options={[]} // or dynamic list
                value={values}
                onChange={handleFeatureList}
                inputValue={inputValue}
                onInputChange={(_, newInput) => setInputValue(newInput || "")} // ✅ fallback
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Permissions"
                    onKeyDown={handleKeyDown}
                    error={!!field.state.meta.errors.length}
                    helperText={
                      field.state.meta.errors.length > 0
                        ? field.state.meta.errors.join(", ")
                        : "Type and press Enter to add departments"
                    }
                  />
                )}
              />
            );
          }}
        </form.Field>

        {/* Description Field */}
        <form.Field name="description">
          {(field) => (
            <TextField
              fullWidth
              label="Description"
              variant="outlined"
              multiline
              rows={4}
              value={field.state.value ?? ""}
              onChange={(e) => field.handleChange(e.target.value)}
              error={!!field.state.meta.errors.length}
              helperText={field.state.meta.errors.join(", ")}
              // InputProps={{
              //   startAdornment: (
              //     <InputAdornment
              //       position="start"
              //       sx={{ alignSelf: "flex-start", mt: 1 }}
              //     >
              //       <Description color="action" />
              //     </InputAdornment>
              //   ),
              // }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "&:hover fieldset": {
                    borderColor: "primary.main",
                  },
                },
              }}
            />
          )}
        </form.Field>

        <Divider sx={{ my: 2 }} />

        {/* Action Buttons */}
        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
        >
          {([canSubmit, isSubmitting]) => (
            <Stack direction="row" spacing={2} justifyContent="flex-end">
              <Button
                variant="outlined"
                onClick={onClose}
                startIcon={<Close />}
                sx={{
                  minWidth: 120,
                  "&:hover": {
                    backgroundColor: "grey.50",
                  },
                }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={!canSubmit || isSubmitting}
                startIcon={<Send />}
                sx={{
                  minWidth: 120,
                  background:
                    "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
                  "&:hover": {
                    background:
                      "linear-gradient(45deg, #1976D2 30%, #0288D1 90%)",
                  },
                  "&:disabled": {
                    background: "grey.300",
                  },
                }}
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </Button>
            </Stack>
          )}
        </form.Subscribe>
      </Stack>
    </form>
  );
}
