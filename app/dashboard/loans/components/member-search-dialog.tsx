"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getMembers } from "@/lib/services/members/get";
import { Member } from "@/lib/services/members/data";

interface MemberSearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectMember: (member: Member) => void;
  title?: string;
}

export function MemberSearchDialog({
  open,
  onOpenChange,
  onSelectMember,
  title = "Select Member",
}: MemberSearchDialogProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("name");
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch members when dialog opens or search/filter changes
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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[90vw] w-[1200px] h-[600px] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <User className="mr-2 h-5 w-5" />
            {title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 flex-1 overflow-hidden flex flex-col">
          <div className="space-y-3">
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
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex-1 overflow-auto h-[450px]">
            {!loading && (
              <>
                {members.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <User className="mx-auto h-12 w-12 mb-4 opacity-50" />
                    <p>No members found matching your search criteria</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {members.map((member) => (
                      <div
                        key={member.id}
                        className="border rounded-lg p-4 hover:bg-muted/50 cursor-pointer transition-colors"
                        onClick={() => handleSelectMember(member)}
                      >
                        <div className="flex items-center space-x-4">
                          <Avatar className="h-12 w-12 flex-shrink-0">
                            <AvatarImage
                              src={member.passport_url || "/placeholder.svg"}
                              alt={member.full_name}
                            />
                            <AvatarFallback className="text-sm">
                              {member.full_name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .toUpperCase()}
                            </AvatarFallback>
                          </Avatar>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <div className="space-y-1">
                                <h3 className="font-semibold text-lg leading-tight">
                                  {member.full_name}
                                </h3>
                                <div className="flex items-center space-x-6">
                                  <span className="text-sm text-green-600 font-medium">
                                    ID: {member.national_id}
                                  </span>
                                  <span className="text-sm text-muted-foreground">
                                    {member.phone_number}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {loading && (
              <div className="text-center py-12 text-muted-foreground">
                <User className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>Loading...</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
