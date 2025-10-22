import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';
import { TopNavigation } from "@/components/top-navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from 'next/link';

interface PageProps {
  params: {
    slug: string[];
  };
}

export default function DocPage({ params }: PageProps) {
  const slug = params.slug;
  const filePath = path.join(process.cwd(), 'app/dashboard/help/docs', ...slug) + '.md';

  let content: string;
  try {
    content = fs.readFileSync(filePath, 'utf-8');
  } catch {
    notFound();
  }

  // Extract title from first line if it's a heading
  const lines = content.split('\n');
  const title = lines[0].startsWith('# ') ? lines[0].substring(2) : 'Documentation';

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Help & Support", href: "/dashboard/help" },
    { label: "Documentation", href: "/dashboard/help/docs" },
    { label: title }
  ];

  return (
    <div>
      <TopNavigation breadcrumbs={breadcrumbs} />

      <div className="px-8 pt-16">
        <div className="mb-6">
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/dashboard/help/docs">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Documentation
            </Link>
          </Button>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {content}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
}
