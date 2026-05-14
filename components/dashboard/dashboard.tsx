"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart3,
  Users,
  TrendingUp,
  DollarSign,
  Activity,
} from "lucide-react";
import { useAuth } from "../auth/auth-provider";
import { cn } from "@/lib/utils";

const stats = [
  {
    title: "Total Users",
    value: "12,483",
    change: "+12.3%",
    icon: Users,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    iconColor: "blue",
    cardColor: "success" as const,
  },
  {
    title: "Revenue",
    value: "$84,562",
    change: "+8.2%",
    icon: DollarSign,
    color: "text-green-600",
    iconColor: "green-600",
    bgColor: "bg-green-50",
    cardColor: "secondary" as const,
  },
  {
    title: "Active Sessions",
    value: "2,847",
    change: "+23.1%",
    icon: Activity,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    iconColor: "purple-600",
    cardColor: "primary" as const,
  },
  {
    title: "Growth Rate",
    value: "94.8%",
    change: "+4.3%",
    icon: TrendingUp,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    iconColor: "orange-600",
    cardColor: "warning" as const,
  },
];

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-slate-600 mt-2">
          Welcome back! Here's what's happening with your business today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card
              key={index}
              className={cn(
                "transition-all duration-200 hover:shadow-lg hover:-translate-y-1 p-4 rounded-xl",
                stat.bgColor // ✅ dynamic background color
              )}
            >
              <CardContent className="p-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-slate-900 mt-2">
                      {stat.value}
                    </p>
                    <p className="text-sm text-green-600 font-medium mt-1">
                      {stat.change}
                    </p>
                  </div>
                  <div className={`${stat.bgColor} p-3 rounded-full`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              <span>Revenue Overview</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-slate-50 rounded-lg flex items-center justify-center">
              <p className="text-slate-500">Chart Component Would Go Here</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-green-600" />
              <span>User Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-slate-50 rounded-lg flex items-center justify-center">
              <p className="text-slate-500">Activity Chart Would Go Here</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                action: "New user registered",
                time: "2 minutes ago",
                type: "user",
              },
              {
                action: "Payment received",
                time: "5 minutes ago",
                type: "payment",
              },
              {
                action: "System backup completed",
                time: "1 hour ago",
                type: "system",
              },
              {
                action: "New feature deployed",
                time: "3 hours ago",
                type: "deployment",
              },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center space-x-4 p-3 bg-slate-50 rounded-lg"
              >
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">
                    {activity.action}
                  </p>
                  <p className="text-xs text-slate-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
