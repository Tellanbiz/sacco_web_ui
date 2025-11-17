"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Search, User, X } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getMembers } from "@/lib/services/members/get";
import { Member } from "@/lib/services/members/data";

interface MemberSearchSidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectMember: (member: Member) => void;
  title?: string;
}

export function MemberSearchSidebar({
  open,
  onOpenChange,
  onSelectMember,
  title = "Select Member",
}: MemberSearchSidebarProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("name");
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch members when sidebar opens or search/filter changes
  useEffect(() => {
    if (open) {
      setLoading(true);
      const fetchMembers = async () => {
        try {
          if (!searchTerm) {
            const data = await getMembers({});
            setMembers(data);
            return;
          }

          // Search based on selected filter type
          let params: any = {};
          switch (filterType) {
            case "name":
              params = { full_name: searchTerm };
              break;
            case "email":
              params = { email: searchTerm };
              break;
            case "phone":
              params = { phone_number: searchTerm };
              break;
            case "national_id":
              params = { national_id: searchTerm };
              break;
            case "account_id":
              params = { account_id: searchTerm };
              break;
            default:
              params = { full_name: searchTerm };
          }

          const data = await getMembers(params);
          setMembers(data);
        } catch (error) {
          console.error("Failed to fetch members:", error);
          setMembers([]);
        } finally {
          setLoading(false);
        }
      };

      fetchMembers();
    }
  }, [open, searchTerm, filterType]);

  // No client-side filtering needed - search is server-side

  const handleSelectMember = (member: Member) => {
    onSelectMember(member);
    onOpenChange(false);
    setSearchTerm(""); // Reset search when closing
    setFilterType("name"); // Reset filter type
  };

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={() => onOpenChange(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full md:w-[500px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {!loading && (
            <>
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <h2 className="text-base font-medium">{title}</h2>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onOpenChange(false)}
                  className="h-8 w-8 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </>
          )}

          {/* Search */}
          <div className="px-6 py-4 border-b space-y-3">
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select search field" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="email">Email</SelectItem>
                <SelectItem value="phone">Phone Number</SelectItem>
                <SelectItem value="national_id">National ID</SelectItem>
                <SelectItem value="account_id">Account ID</SelectItem>
              </SelectContent>
            </Select>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={`Search by ${filterType.replace('_', ' ')}...`}
                value={searchTerm}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                className="pl-10 h-9 text-sm"
              />
            </div>
          </div>

          {/* Members List */}
          {!loading && (
            <div className="flex-1 overflow-auto px-6 py-4">
              {members.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <User className="mx-auto h-10 w-10 mb-3 opacity-50" />
                  <p className="text-sm">No members found</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {members.map((member) => (
                    <div
                      key={member.id}
                      className="border rounded-lg p-3 hover:bg-muted/50 cursor-pointer transition-colors"
                      onClick={() => handleSelectMember(member)}
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 flex-shrink-0">
                          <AvatarImage
                            src={member.passport_url || "/placeholder.svg"}
                            alt={member.full_name}
                          />
                          <AvatarFallback className="text-xs">
                            {member.full_name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")
                              .toUpperCase()}
                          </AvatarFallback>
                        </Avatar>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-sm leading-tight truncate">
                            {member.full_name}
                          </h3>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-xs text-green-600">
                              ID: {member.national_id}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {member.phone_number}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {loading && (
            <div className="flex-1 overflow-auto px-6 py-4">
              <div className="text-center py-12 text-muted-foreground">
                <User className="mx-auto h-10 w-10 mb-3 opacity-50" />
                <p className="text-sm">Loading...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
