"use client";

import { useCallback, useMemo, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getActiveSession } from '@/lib/auth-store';

type UploadedFile = {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  documentType: DocumentType;
  status: 'queued' | 'uploading' | 'uploaded' | 'failed';
};

type DocumentType =
  | 'EMIRATES_ID'
  | 'PASSPORT'
  | 'DRIVING_LICENSE'
  | 'BANK_STATEMENT'
  | 'PROOF_OF_ADDRESS'
  | 'SALARY_CERTIFICATE'
  | 'EMPLOYMENT_LETTER'
  | 'TRADE_LICENSE'
  | 'TAX_RESIDENCY_CERTIFICATE'
  | 'UNKNOWN';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8080/api/v1';

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[_\-\s.]/g, ' ');
}

function inferDocumentType(file: File): DocumentType {
  const name = normalize(file.name);
  const mime = file.type.toLowerCase();

  if (name.includes('emirates') || mime.includes('emirates')) return 'EMIRATES_ID';
  if (name.includes('passport') || mime.includes('passport')) return 'PASSPORT';
  if (name.includes('license') || name.includes('licence')) return 'DRIVING_LICENSE';
  if (name.includes('bank statement') || name.includes('bankstatement')) return 'BANK_STATEMENT';
  if (name.includes('address') || name.includes('utility') || name.includes('bill')) return 'PROOF_OF_ADDRESS';
  if (name.includes('salary')) return 'SALARY_CERTIFICATE';
  if (name.includes('employment') || name.includes('offer letter')) return 'EMPLOYMENT_LETTER';
  if (name.includes('trade license') || name.includes('trade licence')) return 'TRADE_LICENSE';
  if (name.includes('tax residency')) return 'TAX_RESIDENCY_CERTIFICATE';

  return 'UNKNOWN';
}

async function uploadDocument(file: File, documentType: DocumentType) {
  const activeSession = getActiveSession();
  const caseId = activeSession?.caseId ?? '00000000-0000-0000-0000-000000000001';
  const formData = new FormData();
  formData.append('file', file);
  formData.append('documentType', documentType);

  const response = await fetch(`${API_BASE_URL}/cases/${caseId}/documents`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Upload failed with ${response.status}`);
  }

  return response.json();
}

export function UploadDropzone() {
  const [files, setFiles] = useState<UploadedFile[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((current) => [
      ...current,
      ...acceptedFiles.map((file) => ({
        id: makeId(),
        file,
        name: file.name,
        size: file.size,
        type: file.type || 'application/octet-stream',
        documentType: inferDocumentType(file),
        status: 'queued' as const,
      })),
    ]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: true,
    maxSize: 20 * 1024 * 1024,
  });

  const updateDocumentType = useCallback((id: string, documentType: DocumentType) => {
    setFiles((current) =>
      current.map((file) => (file.id === id ? { ...file, documentType } : file)),
    );
  }, []);

  const removeFile = useCallback((id: string) => {
    setFiles((current) => current.filter((file) => file.id !== id || file.status === 'uploading'));
  }, []);

  const uploadQueuedFiles = useCallback(async () => {
    for (const item of files) {
      if (item.status !== 'queued') continue;

      setFiles((current) =>
        current.map((file) => (file.id === item.id ? { ...file, status: 'uploading' } : file)),
      );

      try {
        await uploadDocument(item.file, item.documentType);
        setFiles((current) =>
          current.map((file) => (file.id === item.id ? { ...file, status: 'uploaded' } : file)),
        );
      } catch {
        setFiles((current) =>
          current.map((file) => (file.id === item.id ? { ...file, status: 'failed' } : file)),
        );
      }
    }
  }, [files]);

  const summary = useMemo(() => {
    if (files.length === 0) return 'No files uploaded yet.';
    const uploaded = files.filter((file) => file.status === 'uploaded').length;
    return `${files.length} file${files.length > 1 ? 's' : ''} staged, ${uploaded} uploaded.`;
  }, [files]);

  return (
    <div className="dropzone-stack">
      <div className="dropzone" {...getRootProps()}>
        <input {...getInputProps()} />
        <UploadCloud className="drop-icon" />
        <strong>{isDragActive ? 'Drop the files here' : 'Drag & drop documents here'}</strong>
        <p>Identity proof, address proof, bank statements, and source-of-funds documents.</p>
        <Button type="button" variant="secondary">
          Browse files
        </Button>
      </div>

      <div className="drop-summary">
        <span>Case: {getActiveSession()?.caseId ?? 'create a case first from signup'}</span>
        <span>{summary}</span>
        <div className="file-list">
          {files.map((file) => (
            <div key={file.id} className="file-chip">
              <button
                type="button"
                className="file-remove"
                aria-label={`Remove ${file.name}`}
                onClick={() => removeFile(file.id)}
                disabled={file.status === 'uploading'}
              >
                <X className="icon" />
              </button>
              <strong>{file.name}</strong>
              <span>{file.type || 'Unknown type'}</span>
              <label className="doc-select-label">
                Document type
                <select
                  className="doc-select"
                  value={file.documentType}
                  onChange={(event) => updateDocumentType(file.id, event.target.value as DocumentType)}
                >
                  <option value="EMIRATES_ID">Emirates ID</option>
                  <option value="PASSPORT">Passport</option>
                  <option value="DRIVING_LICENSE">Driving license</option>
                  <option value="BANK_STATEMENT">Bank statement</option>
                  <option value="PROOF_OF_ADDRESS">Proof of address</option>
                  <option value="SALARY_CERTIFICATE">Salary certificate</option>
                  <option value="EMPLOYMENT_LETTER">Employment letter</option>
                  <option value="TRADE_LICENSE">Trade license</option>
                  <option value="TAX_RESIDENCY_CERTIFICATE">Tax residency certificate</option>
                  <option value="UNKNOWN">Unknown</option>
                </select>
              </label>
              <span className={`upload-status ${file.status}`}>{file.status}</span>
            </div>
          ))}
        </div>
        <Button type="button" onClick={uploadQueuedFiles} disabled={files.length === 0}>
          Upload Documents
        </Button>
      </div>
    </div>
  );
}
