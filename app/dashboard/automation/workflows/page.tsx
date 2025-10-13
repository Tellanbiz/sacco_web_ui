"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, Play, Pause, Settings, Zap, Clock, CheckCircle, AlertCircle } from "lucide-react"

const workflows = [
  {
    id: "WF001",
    name: "Loan Payment Reminder",
    description: "Send automated reminders for upcoming loan payments",
    trigger: "3 days before due date",
    status: "active",
    lastRun: "2024-01-15 09:00",
    nextRun: "2024-01-16 09:00",
    executions: 245,
    successRate: 98.8,
  },
  {
    id: "WF002",
    name: "Interest Calculation",
    description: "Calculate and apply monthly interest to savings accounts",
    trigger: "Monthly on 1st",
    status: "active",
    lastRun: "2024-01-01 00:00",
    nextRun: "2024-02-01 00:00",
    executions: 12,
    successRate: 100,
  },
  {
    id: "WF003",
    name: "Overdue Loan Alert",
    description: "Alert management about overdue loan payments",
    trigger: "Daily at 8:00 AM",
    status: "paused",
    lastRun: "2024-01-10 08:00",
    nextRun: "-",
    executions: 156,
    successRate: 95.5,
  },
  {
    id: "WF004",
    name: "Member Birthday Wishes",
    description: "Send birthday greetings to members",
    trigger: "Daily at 9:00 AM",
    status: "active",
    lastRun: "2024-01-15 09:00",
    nextRun: "2024-01-16 09:00",
    executions: 89,
    successRate: 100,
  },
  {
    id: "WF005",
    name: "Dividend Distribution",
    description: "Automatically distribute dividends to share accounts",
    trigger: "Quarterly",
    status: "inactive",
    lastRun: "2023-12-31 23:59",
    nextRun: "2024-03-31 23:59",
    executions: 4,
    successRate: 100,
  },
]

export default function AutomatedWorkflowsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredWorkflows = workflows.filter((workflow) => {
    const matchesSearch =
      workflow.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      workflow.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || workflow.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            <CheckCircle className="w-3 h-3 mr-1" />
            Active
          </Badge>
        )
      case "paused":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
            <Pause className="w-3 h-3 mr-1" />
            Paused
          </Badge>
        )
      case "inactive":
        return (
          <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">
            <AlertCircle className="w-3 h-3 mr-1" />
            Inactive
          </Badge>
        )
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="ml-64 flex-1">
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Zap className="h-6 w-6 text-gray-700" />
            <h1 className="text-xl font-semibold text-gray-900">Automated Workflows</h1>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Workflow
          </Button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Search and Filters */}
        <div className="flex items-center justify-between space-x-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search workflows..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="paused">Paused</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Workflows Table */}
        <Card>
          <CardHeader>
            <CardTitle>Workflow Management</CardTitle>
            <CardDescription>Manage and monitor your automated workflows</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Workflow</TableHead>
                  <TableHead>Trigger</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Run</TableHead>
                  <TableHead>Next Run</TableHead>
                  <TableHead>Executions</TableHead>
                  <TableHead>Success Rate</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredWorkflows.map((workflow) => (
                  <TableRow key={workflow.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium text-gray-900">{workflow.name}</div>
                        <div className="text-sm text-gray-500">{workflow.description}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="w-4 h-4 mr-1" />
                        {workflow.trigger}
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(workflow.status)}</TableCell>
                    <TableCell className="text-sm text-gray-600">{workflow.lastRun}</TableCell>
                    <TableCell className="text-sm text-gray-600">{workflow.nextRun}</TableCell>
                    <TableCell className="text-sm text-gray-600">{workflow.executions}</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <div className="text-sm font-medium text-gray-900">{workflow.successRate}%</div>
                        <div className="ml-2 w-16 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: `${workflow.successRate}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {workflow.status === "active" ? (
                          <Button variant="outline" size="sm">
                            <Pause className="h-3 w-3" />
                          </Button>
                        ) : (
                          <Button variant="outline" size="sm">
                            <Play className="h-3 w-3" />
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <Settings className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
