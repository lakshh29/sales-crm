"use client";

import * as React from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Switch } from "@/components/ui/switch";
import { Edit } from "lucide-react";
import { Card, CardContent } from "../../ui/card";
import Pagenation from "../pagenation";
import { Avatar, Tooltip } from "@mui/material";

type roles = {
  roleName: string;
  permissions: string[];
  description: string;
  status: boolean;
  deptName:string
};

const RoleTable = () => {
   const columns: ColumnDef<roles>[] = [
      {
        accessorKey: "roleName",
        header: "Role Name",
        cell: ({ row }) => (
          <span className="text-slate-700">{row.original.roleName}</span>
        ),
      }, {
        accessorKey: "deptName",
        header: "Department Name",
        cell: ({ row }) => (
          <span className="text-slate-700">{row.original.deptName}</span>
        ),
      },
      {
    accessorKey: "permissions",
    header: "Permissions",
    cell: ({ row }) => {
      const permissions: string[] = row.original.permissions || [];
      const maxVisible = 3;
  
      // color palette
      const colors = [
        "#F44336", // red
        "#E91E63", // pink
        "#9C27B0", // purple
        "#3F51B5", // indigo
        "#2196F3", // blue
        "#009688", // teal
        "#4CAF50", // green
        "#FF9800", // orange
        "#795548", // brown
      ];
  
      const getColor = (text: string) => {
        const hash = text.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
        return colors[hash % colors.length];
      };
  
      const getInitials = (text: string) =>
        text
          .split(" ")
          .map((word) => word[0])
          .join("")
          .substring(0, 2)
          .toUpperCase();
  
      return (
        <div className="flex flex-wrap justify-center">
          {permissions.slice(0, maxVisible).map((perm, idx) => (
            <Tooltip placement="top" key={idx} title={perm} arrow>
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  fontSize: 14,
                  bgcolor: getColor(perm),
                }}
              >
                {getInitials(perm)}
              </Avatar>
            </Tooltip>
          ))}
  
          {permissions.length > maxVisible && (
            // <Tooltip
            //   placement="top"
            //   arrow
            //   title={permissions.slice(maxVisible).join(", ")} // show rest in tooltip
            // >
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  fontSize: 14,
                  bgcolor: "#9e9e9e",
                }}
              >
                +{permissions.length - maxVisible}
              </Avatar>
            // </Tooltip>
          )}
        </div>
      );
    },
  }
  ,
    
      // {
      //   accessorKey: "description",
      //   header: "Description",
      //   cell: ({ row }) => (
      //     <span className="text-slate-700">{row.original.description}</span>
      //   ),
      // },
     
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <div className="flex justify-center">
            <button
              // onClick={() => handleDetails(row)}
              className="p-2 rounded-md hover:bg-slate-200"
            >
              <Edit className="w-5 h-5 text-blue-600" />
            </button>
          </div>
        ),
      },
    ];
  
    const [data, setData] = React.useState<roles[]>([
      {
        roleName: "John",
        permissions: ["Manages system","Manages system", "Can write posts", "Can edit posts","Read-only access"],
        description: "Manages system",
        status: true,
        deptName:'Admin'
      },
      {
        roleName: "Rahul",
        permissions: ["Read-only access"],
        description: "Read-only access",
        status: false,
        deptName:'Sales'
      },
      {
        roleName: "Manish",
        permissions: ["Manages system"],
        description: "Manages system",
        status: false,deptName:'Marketing'
      },
      {
        roleName: "Aman",
        permissions: ["Read-only access", "Controls settings"],
        description: "Read-only access",
        status: true, deptName:'Finance'
      },
      {
        roleName: "Deepak",
        permissions: ["Can edit posts"],
        description: "Can edit posts",deptName:'Delivery',
        status: false,
      },
      {
        roleName: "John",
        permissions: ["Can write posts"],
        description: "Can write posts",deptName:'Delivery',
        status: true,
      },
      {
        roleName: "Alice",
        permissions: ["Editor"],
        description: "Can edit posts",deptName:'Delivery',
        status: false,
      },
      {
        roleName: "Bob",
        permissions: ["Viewer"],
        description: "Read-only access",deptName:'Delivery',
        status: true,
      },
      {
        roleName: "Emma",
        permissions: ["Controls settings"],
        description: "Controls settings",deptName:'Delivery',
        status: false,
      },
      {
        roleName: "Liam",
        permissions: ["Editor"],
        description: "Writes content",deptName:'Delivery',
        status: true,
      },
    ]);

      const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: {
          pagination: {
            pageSize: 7, // 👈 default set to 7
          },
        },
      });

  return (
   <Card className="h-[calc(100vh-208px)] border border-slate-200 shadow-md rounded-2xl overflow-hidden">
      <CardContent className="p-0 overflow-auto h-[calc(100vh-257px)]">
        <table className="min-w-full text-md text-slate-700 border rounded-xl overflow-hidden">
          <thead className="bg-slate-100">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-4 py-3 font-bold text-center"
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row, rowIndex) => (
              <tr
                key={row.id}
                className={`transition-colors ${
                  rowIndex % 2 === 0 ? "bg-white" : "bg-slate-50"
                } hover:bg-blue-50`}
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-3 text-center">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>

      {/* ✅ Pagination Controls */}
      <div className="flex items-center justify-end border-t bg-white">
        <Pagenation table={table} />
      </div>

 
    </Card>
  )
}

export default RoleTable