"use client";

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { UploadDropzone } from '@/components/upload-dropzone';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { getDocuments } from '@/lib/api';
import { getActiveSession } from '@/lib/auth-store';

type DocumentRow = {
  label: string;
  value: string;
  status?: 'success' | 'warning' | 'danger';
};

export default function UploadDocumentsPage() {
  const [uploadedDocuments, setUploadedDocuments] = useState<DocumentRow[]>([]);

  useEffect(() => {
    const caseId = getActiveSession()?.caseId;
    console.log('Active caseId:', caseId);
    if (!caseId) {
      setUploadedDocuments([]);
      return;
    }

    let cancelled = false;

    getDocuments(caseId)
      .then((rows) => {
        if (!cancelled) {
          setUploadedDocuments(rows);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setUploadedDocuments([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AppShell active="upload">
      <section className="hero-row">
        <div>
          <p className="eyebrow">Upload documents</p>
          <h1>Drag and drop KYC documents for automated intake and review.</h1>
        </div>
      </section>

      <section className="upload-grid">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Document dropzone</CardTitle>
          </CardHeader>
          <CardContent>
            <UploadDropzone />
          </CardContent>
        </Card>

        <Card className="glass-card uploaded-documents-card">
          <CardHeader>
            <CardTitle>Uploaded documents</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable rows={uploadedDocuments} />
          </CardContent>
        </Card>
      </section>
    </AppShell>
  );
}
