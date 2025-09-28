"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Search, User } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Sample member data - in a real app, this would come from an API
const members = [
  {
    id: "M001",
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "+254 712 345 678",
    idNumber: "12345678",
    membershipDate: "2023-01-15",
    status: "Active",
    picture: "/profile-photo-john-doe.jpg",
  },
  {
    id: "M002",
    name: "Jane Smith",
    email: "jane.smith@email.com",
    phone: "+254 723 456 789",
    idNumber: "23456789",
    membershipDate: "2023-02-20",
    status: "Active",
    picture: "/profile-photo-jane-smith.jpg",
  },
  {
    id: "M003",
    name: "Michael Johnson",
    email: "michael.j@email.com",
    phone: "+254 734 567 890",
    idNumber: "34567890",
    membershipDate: "2022-11-10",
    status: "Active",
    picture: "/profile-photo-michael-johnson.jpg",
  },
  {
    id: "M004",
    name: "Sarah Wilson",
    email: "sarah.wilson@email.com",
    phone: "+254 745 678 901",
    idNumber: "45678901",
    membershipDate: "2023-03-05",
    status: "Active",
    picture: "/profile-photo-sarah-wilson.jpg",
  },
  {
    id: "M005",
    name: "David Brown",
    email: "david.brown@email.com",
    phone: "+254 756 789 012",
    idNumber: "56789012",
    membershipDate: "2023-04-12",
    status: "Active",
    picture: "/profile-photo-david-brown.jpg",
  },
]

interface Member {
  id: string
  name: string
  email: string
  phone: string
  idNumber: string
  membershipDate: string
  status: string
  picture?: string
}

interface MemberSearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelectMember: (member: Member) => void
  title?: string
}

export function MemberSearchDialog({
  open,
  onOpenChange,
  onSelectMember,
  title = "Select Member",
}: MemberSearchDialogProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredMembers = members.filter((member) => {
    const searchLower = searchTerm.toLowerCase()
    return (
      member.name.toLowerCase().includes(searchLower) ||
      member.email.toLowerCase().includes(searchLower) ||
      member.phone.toLowerCase().includes(searchLower) ||
      member.idNumber.toLowerCase().includes(searchLower) ||
      member.id.toLowerCase().includes(searchLower)
    )
  })

  const handleSelectMember = (member: Member) => {
    onSelectMember(member)
    onOpenChange(false)
    setSearchTerm("") // Reset search when closing
  }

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
            {filteredMembers.length === 0 ? (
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
                        <AvatarImage src={member.picture || "/placeholder.svg"} alt={member.name} />
                        <AvatarFallback className="text-sm">
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <div className="space-y-1">
                            <h3 className="font-semibold text-lg leading-tight">{member.name}</h3>
                            <div className="flex items-center space-x-6">
                              <span className="text-sm text-green-600 font-medium">ID: {member.idNumber}</span>
                              <span className="text-sm text-muted-foreground">{member.phone}</span>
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
  )
}
