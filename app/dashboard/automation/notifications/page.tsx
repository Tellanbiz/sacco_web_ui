"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, Bell, Mail, MessageSquare, Settings, Eye, Send } from "lucide-react"

const notifications = [
  {
    id: "N001",
    title: "Loan Payment Due Reminder",
    type: "email",
    recipients: "loan_holders",
    template: "payment_reminder",
    status: "active",
    lastSent: "2024-01-15 09:00",
    sentCount: 156,
    openRate: 85.2,
    clickRate: 12.5,
  },
  {
    id: "N002",
    title: "Welcome New Member",
    type: "sms",
    recipients: "new_members",
    template: "welcome_message",
    status: "active",
    lastSent: "2024-01-14 16:30",
    sentCount: 23,
    openRate: 98.5,
    clickRate: 0,
  },
  {
    id: "N003",
    title: "Monthly Statement Ready",
    type: "email",
    recipients: "all_members",
    template: "statement_notification",
    status: "paused",
    lastSent: "2024-01-01 08:00",
    sentCount: 1247,
    openRate: 72.8,
    clickRate: 45.2,
  },
  {
    id: "N004",
    title: "Dividend Payment Alert",
    type: "push",
    recipients: "shareholders",
    template: "dividend_alert",
    status: "active",
    lastSent: "2024-01-10 10:00",
    sentCount: 89,
    openRate: 92.1,
    clickRate: 8.9,
  },
]

const templates = [
  {
    id: "T001",
    name: "Payment Reminder",
    type: "email",
    subject: "Your loan payment is due soon",
    lastModified: "2024-01-10",
    usage: 156,
  },
  {
    id: "T002",
    name: "Welcome Message",
    type: "sms",
    subject: "Welcome to our SACCO!",
    lastModified: "2024-01-05",
    usage: 23,
  },
  {
    id: "T003",
    name: "Statement Notification",
    type: "email",
    subject: "Your monthly statement is ready",
    lastModified: "2023-12-28",
    usage: 1247,
  },
]

export default function NotificationsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredNotifications = notifications.filter((notification) => {
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "all" || notification.type === typeFilter
    const matchesStatus = statusFilter === "all" || notification.status === statusFilter
    return matchesSearch && matchesType && matchesStatus
  })

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "email":
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
            <Mail className="w-3 h-3 mr-1" />
            Email
          </Badge>
        )
      case "sms":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            <MessageSquare className="w-3 h-3 mr-1" />
            SMS
          </Badge>
        )
      case "push":
        return (
          <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">
            <Bell className="w-3 h-3 mr-1" />
            Push
          </Badge>
        )
      default:
        return <Badge variant="secondary">{type}</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
      case "paused":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Paused</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="ml-64 flex-1">
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Bell className="h-6 w-6 text-gray-700" />
            <h1 className="text-xl font-semibold text-gray-900">Notifications</h1>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Notification
          </Button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <Tabs defaultValue="notifications" className="space-y-6">
          <TabsList>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
          </TabsList>

          <TabsContent value="notifications" className="space-y-6">
            {/* Search and Filters */}
            <div className="flex items-center justify-between space-x-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search notifications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="sms">SMS</SelectItem>
                    <SelectItem value="push">Push</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="paused">Paused</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Notifications Table */}
            <Card>
              <CardHeader>
                <CardTitle>Notification Campaigns</CardTitle>
                <CardDescription>Manage your automated notification campaigns</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Notification</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Recipients</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Sent</TableHead>
                      <TableHead>Sent Count</TableHead>
                      <TableHead>Open Rate</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredNotifications.map((notification) => (
                      <TableRow key={notification.id}>
                        <TableCell>
                          <div className="font-medium text-gray-900">{notification.title}</div>
                        </TableCell>
                        <TableCell>{getTypeBadge(notification.type)}</TableCell>
                        <TableCell className="text-sm text-gray-600 capitalize">
                          {notification.recipients.replace("_", " ")}
                        </TableCell>
                        <TableCell>{getStatusBadge(notification.status)}</TableCell>
                        <TableCell className="text-sm text-gray-600">{notification.lastSent}</TableCell>
                        <TableCell className="text-sm text-gray-600">{notification.sentCount}</TableCell>
                        <TableCell>
                          <div className="text-sm font-medium text-gray-900">{notification.openRate}%</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Send className="h-3 w-3" />
                            </Button>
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
          </TabsContent>

          <TabsContent value="templates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Templates</CardTitle>
                <CardDescription>Manage your notification templates</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Template Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Subject/Content</TableHead>
                      <TableHead>Last Modified</TableHead>
                      <TableHead>Usage</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {templates.map((template) => (
                      <TableRow key={template.id}>
                        <TableCell className="font-medium text-gray-900">{template.name}</TableCell>
                        <TableCell>{getTypeBadge(template.type)}</TableCell>
                        <TableCell className="text-sm text-gray-600">{template.subject}</TableCell>
                        <TableCell className="text-sm text-gray-600">{template.lastModified}</TableCell>
                        <TableCell className="text-sm text-gray-600">{template.usage}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-3 w-3" />
                            </Button>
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
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
