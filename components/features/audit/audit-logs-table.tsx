"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AuditLog } from "@/lib/services/config/models";

interface AuditLogsTableProps {
  logs: AuditLog[];
  isLoading: boolean;
}

export function AuditLogsTable({ logs, isLoading }: AuditLogsTableProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getActionColor = (action: string) => {
    const lowerAction = action.toLowerCase();
    if (lowerAction.includes("create") || lowerAction.includes("add")) {
      return "default";
    }
    if (lowerAction.includes("update") || lowerAction.includes("edit")) {
      return "secondary";
    }
    if (lowerAction.includes("delete") || lowerAction.includes("remove")) {
      return "destructive";
    }
    return "outline";
  };

  const getEntityTypeColor = (type: string) => {
    return type === "user" ? "default" : "secondary";
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg border-1 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Entity Type</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>IP Address</TableHead>
              <TableHead>User Agent</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell colSpan={6} className="text-center py-8">
                Loading audit logs...
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="bg-white rounded-lg border-1 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Entity Type</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>IP Address</TableHead>
              <TableHead>User Agent</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell colSpan={6} className="text-center py-8">
                No audit logs found
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border-1 overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Action</TableHead>
            <TableHead>Entity Type</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>IP Address</TableHead>
            <TableHead>User Agent</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {logs.map((log) => (
            <TableRow key={log.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={log.entity.picture} alt={log.entity.full_name} />
                    <AvatarFallback>{getInitials(log.entity.full_name)}</AvatarFallback>
                  </Avatar>
                  <div className="font-semibold">{log.entity.full_name}</div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={getActionColor(log.action) as any}>
                  {log.action}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant={getEntityTypeColor(log.entity_type) as any}>
                  {log.entity_type}
                </Badge>
              </TableCell>
              <TableCell className="max-w-md">
                <div className="line-clamp-2">{log.description}</div>
              </TableCell>
              <TableCell>
                <div className="text-sm font-mono">{log.ip_address}</div>
              </TableCell>
              <TableCell className="max-w-xs">
                <div className="text-xs text-muted-foreground truncate">
                  {log.user_agent}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
