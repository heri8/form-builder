"use client";

import React, { useEffect, useState } from "react";
import { Plus, FileText, Layout, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { authService } from "@/services/auth";
import { api } from "@/lib/api";
import { FormTemplate, Document } from "@/types/form";
import Link from "next/link";

export default function DashboardPage() {
  const [templates, setTemplates] = useState<FormTemplate[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [templatesRes, docsRes] = await Promise.all([
          api.get("/api/templates"),
          api.get("/api/documents"),
        ]);
        setTemplates(templatesRes.data);
        setDocuments(docsRes.data);
      } catch (err) {
        console.error("Failed to fetch data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layout className="text-primary" />
            <span className="text-xl font-bold">FormBuilder</span>
          </div>
          <Button variant="ghost" onClick={() => authService.logout()}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <Link href="/builder/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" /> New Template
            </Button>
          </Link>
        </div>

        <Tabs defaultValue="templates" className="space-y-6">
          <TabsList>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="documents">Filled Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="templates">
            {loading ? (
              <p>Loading...</p>
            ) : templates.length === 0 ? (
              <Card className="p-12 text-center text-muted-foreground border-dashed border-2">
                No templates created yet.
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {templates.map((template) => (
                  <Card key={template.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle>{template.title}</CardTitle>
                      <CardDescription>Created on {new Date(template.created_at).toLocaleDateString()}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex justify-end gap-2">
                      <Link href={`/form/${template.id}`}>
                        <Button variant="outline" size="sm">
                          <FileText className="mr-2 h-4 w-4" /> Fill
                        </Button>
                      </Link>
                      <Link href={`/builder/${template.id}`}>
                        <Button variant="ghost" size="sm">
                          <Settings className="h-4 w-4" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="documents">
            {loading ? (
              <p>Loading...</p>
            ) : documents.length === 0 ? (
              <Card className="p-12 text-center text-muted-foreground border-dashed border-2">
                No documents submitted yet.
              </Card>
            ) : (
              <div className="space-y-4">
                {documents.map((doc) => (
                  <Card key={doc.id}>
                    <CardHeader className="py-4">
                      <CardTitle className="text-sm">Document Submission - {doc.id.substring(0, 8)}</CardTitle>
                      <CardDescription>Submitted on {new Date(doc.created_at).toLocaleString()}</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <pre className="bg-slate-100 p-2 rounded text-xs overflow-auto max-h-32">
                         {JSON.stringify(doc.content, null, 2)}
                       </pre>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
