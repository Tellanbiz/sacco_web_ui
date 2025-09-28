"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Settings, Download, Plus, CalendarIcon, Filter, Play } from "lucide-react"
import { format } from "date-fns"

const reportTemplates = [
  { id: 1, name: "Monthly Financial Summary", category: "Financial", lastRun: "2024-01-15", status: "Active" },
  { id: 2, name: "Member Growth Analysis", category: "Members", lastRun: "2024-01-14", status: "Active" },
  { id: 3, name: "Loan Performance Report", category: "Loans", lastRun: "2024-01-13", status: "Draft" },
  { id: 4, name: "Transaction Audit Trail", category: "Transactions", lastRun: "2024-01-12", status: "Active" },
  { id: 5, name: "Risk Assessment Report", category: "Risk", lastRun: "2024-01-10", status: "Inactive" },
]

const availableFields = [
  { id: "member_name", label: "Member Name", category: "Members" },
  { id: "member_id", label: "Member ID", category: "Members" },
  { id: "account_balance", label: "Account Balance", category: "Accounts" },
  { id: "loan_amount", label: "Loan Amount", category: "Loans" },
  { id: "transaction_date", label: "Transaction Date", category: "Transactions" },
  { id: "transaction_amount", label: "Transaction Amount", category: "Transactions" },
  { id: "interest_rate", label: "Interest Rate", category: "Loans" },
  { id: "payment_status", label: "Payment Status", category: "Loans" },
]

export default function CustomReportsPage() {
  const [selectedTemplate, setSelectedTemplate] = useState("")
  const [reportName, setReportName] = useState("")
  const [selectedFields, setSelectedFields] = useState<string[]>([])
  const [dateFrom, setDateFrom] = useState<Date>()
  const [dateTo, setDateTo] = useState<Date>()
  const [filterCategory, setFilterCategory] = useState("all")

  const handleFieldToggle = (fieldId: string) => {
    setSelectedFields((prev) => (prev.includes(fieldId) ? prev.filter((id) => id !== fieldId) : [...prev, fieldId]))
  }

  return (
    <div className="ml-64 flex-1 min-h-screen bg-gray-50">
      {/* Fixed Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Settings className="h-6 w-6 text-gray-600" />
              <h1 className="text-xl font-semibold text-gray-900">Custom Reports</h1>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Template
              </Button>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                New Report
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Report Builder */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Report Builder</CardTitle>
                <CardDescription>Create custom reports with specific data fields and filters</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="reportName">Report Name</Label>
                    <Input
                      id="reportName"
                      placeholder="Enter report name"
                      value={reportName}
                      onChange={(e) => setReportName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="template">Use Template (Optional)</Label>
                    <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a template" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="financial">Financial Summary</SelectItem>
                        <SelectItem value="members">Member Analysis</SelectItem>
                        <SelectItem value="loans">Loan Portfolio</SelectItem>
                        <SelectItem value="transactions">Transaction Report</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Date Range */}
                <div className="space-y-4">
                  <Label>Date Range</Label>
                  <div className="flex items-center space-x-4">
                    <div className="space-y-2">
                      <Label>From</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-40 justify-start text-left font-normal bg-transparent">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dateFrom ? format(dateFrom, "PPP") : "Pick a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" selected={dateFrom} onSelect={setDateFrom} initialFocus />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="space-y-2">
                      <Label>To</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-40 justify-start text-left font-normal bg-transparent">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dateTo ? format(dateTo, "PPP") : "Pick a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar mode="single" selected={dateTo} onSelect={setDateTo} initialFocus />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                </div>

                {/* Field Selection */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Select Fields</Label>
                    <Select value={filterCategory} onValueChange={setFilterCategory}>
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="Members">Members</SelectItem>
                        <SelectItem value="Accounts">Accounts</SelectItem>
                        <SelectItem value="Loans">Loans</SelectItem>
                        <SelectItem value="Transactions">Transactions</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-4 max-h-60 overflow-y-auto">
                    {availableFields
                      .filter((field) => filterCategory === "all" || field.category === filterCategory)
                      .map((field) => (
                        <div key={field.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={field.id}
                            checked={selectedFields.includes(field.id)}
                            onCheckedChange={() => handleFieldToggle(field.id)}
                          />
                          <Label htmlFor={field.id} className="text-sm">
                            {field.label}
                          </Label>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-3 pt-4 border-t">
                  <Button>
                    <Play className="h-4 w-4 mr-2" />
                    Generate Report
                  </Button>
                  <Button variant="outline">Save Template</Button>
                  <Button variant="outline">Preview</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Saved Reports */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Saved Reports</CardTitle>
                <CardDescription>Your custom report templates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {reportTemplates.map((template) => (
                    <div key={template.id} className="p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">{template.name}</h4>
                        <Badge variant={template.status === "Active" ? "default" : "secondary"}>
                          {template.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{template.category}</p>
                      <p className="text-xs text-gray-500">Last run: {template.lastRun}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <Button size="sm" variant="outline" className="h-6 text-xs bg-transparent">
                          Run
                        </Button>
                        <Button size="sm" variant="outline" className="h-6 text-xs bg-transparent">
                          Edit
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced Filters
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Export Options
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Settings className="h-4 w-4 mr-2" />
                  Report Settings
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
