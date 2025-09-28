"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, DollarSign, Calendar, FileText } from "lucide-react"

interface LoanType {
  id: string
  name: string
  description: string
  rate: number
  maxAmount: number
  maxTermMonths: number
}

// Sample loan types data - matches the structure from loan-types page
const loanTypes: LoanType[] = [
  {
    id: "personal",
    name: "Personal Loan",
    description: "General purpose personal loans for members",
    rate: 12.5,
    maxAmount: 500000,
    maxTermMonths: 36,
  },
  {
    id: "emergency",
    name: "Emergency Loan",
    description: "Quick loans for emergency situations",
    rate: 10.0,
    maxAmount: 100000,
    maxTermMonths: 12,
  },
  {
    id: "business",
    name: "Business Loan",
    description: "Loans for business development and expansion",
    rate: 15.0,
    maxAmount: 2000000,
    maxTermMonths: 60,
  },
  {
    id: "asset",
    name: "Asset Financing",
    description: "Loans for purchasing assets like vehicles or equipment",
    rate: 14.0,
    maxAmount: 5000000,
    maxTermMonths: 48,
  },
  {
    id: "education",
    name: "Education Loan",
    description: "Loans for educational expenses and school fees",
    rate: 8.0,
    maxAmount: 1000000,
    maxTermMonths: 24,
  },
]

interface LoanTypeSearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelectLoanType: (loanType: LoanType) => void
  title?: string
}

export function LoanTypeSearchDialog({
  open,
  onOpenChange,
  onSelectLoanType,
  title = "Select Loan Type",
}: LoanTypeSearchDialogProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredLoanTypes = loanTypes.filter((loanType) => {
    const searchLower = searchTerm.toLowerCase()
    return (
      loanType.name.toLowerCase().includes(searchLower) ||
      loanType.description.toLowerCase().includes(searchLower) ||
      loanType.id.toLowerCase().includes(searchLower)
    )
  })

  const handleSelectLoanType = (loanType: LoanType) => {
    onSelectLoanType(loanType)
    onOpenChange(false)
    setSearchTerm("") // Reset search when closing
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[90vw] w-[800px] h-[600px] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <FileText className="mr-2 h-5 w-5" />
            {title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 flex-1 overflow-hidden flex flex-col">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by loan type name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex-1 overflow-auto h-[450px]">
            {filteredLoanTypes.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p>No loan types found matching your search criteria</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredLoanTypes.map((loanType) => (
                  <div
                    key={loanType.id}
                    className="border rounded-lg p-4 hover:bg-muted/50 cursor-pointer transition-colors"
                    onClick={() => handleSelectLoanType(loanType)}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-lg">{loanType.name}</h3>
                        <Badge variant="secondary" className="text-sm">
                          {loanType.rate}% APR
                        </Badge>
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed">{loanType.description}</p>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                            <span>Max: KES {loanType.maxAmount.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span>Up to {loanType.maxTermMonths} months</span>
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
