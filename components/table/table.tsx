"use client";
import React, { use, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Divide, Plus, Search } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import Form from "../form/form";
import { usePathname } from "next/navigation";

type Props = {
  HeaderData: Record<string, string>[];
  fetchData: Record<string, string>[];
  otherNames?: Record<string, string>[];
};

export default function MyTable({ HeaderData, fetchData, otherNames }: Props) {
  const headers = HeaderData.length > 0 ? Object.values(HeaderData[0]) : [];
  const [searchQuery, setSearchQuery] = useState("");

  const tableTitle = otherNames?.[0]?.title || "Table";
  const buttonTooltip = otherNames?.[0]?.tooltip || "Create New";
  const [formData, setFormData] = useState<boolean>(false);
  const handleSubmit = () => {
    // Handle form submission logic here
    setFormData(true);
    console.log("Form submitted");
  };
  type RoleBaseFormFields = "Admin" | "Sales" | "Marketing";
  const [roleBaseFormFields, setRoleBaseFormFields] =
    useState<RoleBaseFormFields>("Admin");

    const route= usePathname();
console.log("Current route:", route);

  return (
    <Card className="h-[calc(100vh-112px)] border border-slate-200 shadow-md rounded-2xl overflow-hidden">
      {/* Top bar with search + button */}
      <CardHeader className="flex flex-row items-center justify-between from-slate-50 to-white border-b p-2">
        <CardTitle className="text-lg font-semibold">{tableTitle}</CardTitle>

        <div className="flex items-center gap-3">
          {/* Search bar */}
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-3 py-2 rounded-full bg-slate-100 border border-slate-300 focus:bg-white focus:border-blue-500 transition"
            />
          </div>

          {/* Button */}
          <Button
            onClick={handleSubmit}
            className="flex bg-blue-600 hover:bg-blue-700 text-white shadow"
          >
            <Plus className="w-4 h-4 mr-2 fontSize-10" />
            {buttonTooltip}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-0 overflow-auto">
        <Table className="min-w-full text-md text-slate-700">
          <TableHeader>
            <TableRow className="bg-slate-100 text-black-700">
              {headers.map((header, index) => (
                <TableHead
                  key={index}
                  className="px-4 py-3 font-bold text-center"
                >
                  {header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {fetchData.map((row, rowIndex) => {
              const values = Object.values(row);
              return (
                <TableRow
                  key={rowIndex}
                  className={`transition-colors ${
                    rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50"
                  } hover:bg-blue-50`}
                >
                  {values.map((value, colIndex) => (
                    <TableCell
                      key={colIndex}
                      className="px-4 py-3 text-center text-slate-700"
                    >
                      {value}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>

      <Dialog
        open={formData}
        onOpenChange={(open) => setFormData(open)} // <-- update state when dialog closes
      >
        <DialogContent className="p-4 w-full max-w-md bg-white rounded-md">
          <DialogTitle className="text-lg font-semibold ">
            {buttonTooltip}
          </DialogTitle>
          <hr className="border-t border-gray-300 " />
          {route === "/rolesAndPermissions" ? (
            <Form onClose={() => setFormData(false)} />
          ) : route === "/account" ? (
            <div>ssdfskdjfhsjdfh</div>
          ) : (
            <div>skjdjffhsjd</div>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
}
