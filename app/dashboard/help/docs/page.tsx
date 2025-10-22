import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TopNavigation } from "@/components/top-navigation";
import { BookOpen } from "lucide-react";

const docs = [
  { title: 'Dashboard Overview', description: 'Comprehensive guide to the dashboard', slug: 'dashboard' },
  { title: 'Getting Started', description: 'How to get started with the system', slug: 'getting-started' },
  { title: 'Member Portal', description: 'Guide for members', slug: 'member-portal' },
  { title: 'Member Accounts', description: 'Account management for members', slug: 'accounts/member-accounts' },
  { title: 'Member Loans', description: 'Loan information for members', slug: 'loans/member-loans' },
  { title: 'README', description: 'Project readme', slug: 'README' },
];

export default function DocsPage() {
  return (
    <div>
      <TopNavigation breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Help & Support", href: "/dashboard/help" },
        { label: "Documentation" }
      ]} />

      <div className="px-8 pt-16">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold">Help Documentation</h1>
          </div>
          <p className="text-muted-foreground">
            Access comprehensive guides and documentation for using the SACCO Management System.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {docs.map((doc) => (
            <Link key={doc.slug} href={`/dashboard/help/docs/${doc.slug}`}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-lg">{doc.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{doc.description}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
