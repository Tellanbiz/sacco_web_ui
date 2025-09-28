"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Search, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getMembersAction } from "@/lib/services/members/actions";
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
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch members when dialog opens
  useEffect(() => {
    if (open && members.length === 0) {
      setLoading(true);
      getMembersAction()
        .then((data) => {
          setMembers(data);
        })
        .catch((error) => {
          console.error("Failed to fetch members:", error);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [open, members.length]);

  const filteredMembers = members.filter((member) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      member.full_name.toLowerCase().includes(searchLower) ||
      member.email.toLowerCase().includes(searchLower) ||
      member.phone_number.toLowerCase().includes(searchLower) ||
      member.national_id.toLowerCase().includes(searchLower) ||
      member.id.toString().includes(searchLower)
    );
  });

  const handleSelectMember = (member: Member) => {
    onSelectMember(member);
    onOpenChange(false);
    setSearchTerm(""); // Reset search when closing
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
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, phone, or ID number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex-1 overflow-auto h-[450px]">
            {loading ? (
              <div className="text-center py-12 text-muted-foreground">
                <User className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>Loading members...</p>
              </div>
            ) : filteredMembers.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <User className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>No members found matching your search criteria</p>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredMembers.map((member) => (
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
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
