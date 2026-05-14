"use client";

import React from "react";
import { motion } from "framer-motion";
import { Home, Plus, Search, User } from "lucide-react";
import Department from "./Department"; // ✅ apna UI yaha se aa jayega
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import DepartmentForm from "./departmentForm";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import RoleTable from "./role/roleTable";
import CreateRole from "./role/CreateRole";

export default function RolesAndPermissions() {
  const [active, setActive] = React.useState("department");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [formData, setFormData] = React.useState<boolean>(false);
  const [roleForm, setRoleForm] = React.useState<boolean>(false);
  const handleSubmit = () => {
    // Handle form submission logic here
    if (active === "department") {
      setFormData(true);
    }
    if (active === "role") {
      setRoleForm(true);
    }
  };

  const tabs = [
    { id: "department", label: "Department", icon: <Home size={20} /> },
    { id: "role", label: "Role", icon: <User size={20} /> },
  ];

  return (
    <div className="flex flex-col justify-center space-y-6">
      {/* ==== TAB NAVIGATION ==== */}
      <div className="flex justify-between bg-white rounded-2xl px-4 py-2 relative shadow-lg">
        <div className="flex items-center ">
          {tabs.map((tab) => {
            const isActive = active === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className="relative flex flex-col items-center justify-center w-28 py-2"
              >
                {/* Active Bubble */}
                {isActive && (
                  <motion.div
                    layoutId="bubble"
                    className="absolute  inset-0 bg-blue-100 rounded-xl"
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 30,
                    }}
                  />
                )}
                <div className="flex gap-2 items-center justify-center">
                  <motion.div
                    animate={{ y: isActive ? -5 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                    className={`flex items-center justify-center pt-2 gap-2 font-bold z-10
      ${isActive ? "text-blue-600" : "text-gray-500"}
    `}
                  >
                    {tab.icon}
                  </motion.div>

                  <span
                    className={`mt-1 z-10 text-sm font-bold
      ${isActive ? "text-blue-600 font-semibold" : "text-gray-500"}
    `}
                  >
                    {tab.label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
        <div className="flex justify-end items-center gap-3">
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
            {active === "department" ? "Create Departments" : "Create Role"}
          </Button>
        </div>
      </div>

      {/* ==== TAB CONTENT ==== */}
      <div className="w-full bg-white rounded-xl shadow-md mt-2 min-h-[300px]">
        {active === "department" ? (
          <Department /> // ✅ Apna Department UI render hoga
        ) : (
          <div className="text-center text-gray-600 text-lg font-medium">
            {/* Role Content Coming Soon... */}
            <RoleTable/>
          </div>
        )}
      </div>

 {/* create role  */}
<CreateRole roleForm={roleForm} onClose={()=>setRoleForm(false)}/>

      {/* department form */}
      <DepartmentForm formData={formData} onClose={() => setFormData(false)} />
    </div>
  );
}
