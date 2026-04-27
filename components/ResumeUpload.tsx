'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileText, X, Sparkles, ShieldCheck } from 'lucide-react';
import { useState, useRef, useMemo } from 'react';

interface ResumeUploadProps {
  onUpload: (text: string) => void;
  disabled?: boolean;
}

function extractResumeSkills(text: string) {
  const normalized = text.replace(/\r\n/g, '\n');
  const skillPatterns = [
    /skills?[\s:]*([^\n]+)/gi,
    /proficient in[\s:]*([^\n]+)/gi,
    /expertise[\s:]*([^\n]+)/gi,
  ];
  const skills: string[] = [];

  skillPatterns.forEach(pattern => {
    const matches = normalized.match(pattern);
    if (matches) {
      matches.forEach(match => {
        const parts = match.replace(/skills?|proficient in|expertise/gi, '').split(/[,;]+/);
        parts.forEach(part => {
          const value = part.trim();
          if (value.length > 2) skills.push(value);
        });
      });
    }
  });

  return Array.from(new Set(skills)).slice(0, 8);
}

export default function ResumeUpload({ onUpload, disabled }: ResumeUploadProps) {
  const [resumeText, setResumeText] = useState('');
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const wordCount = useMemo(() => {
    if (!resumeText.trim()) return 0;
    return resumeText.trim().split(/\s+/).length;
  }, [resumeText]);

  const lineCount = useMemo(() => {
    if (!resumeText.trim()) return 0;
    return resumeText.split(/\r?\n/).filter((line) => line.trim().length > 0).length;
  }, [resumeText]);

  const previewSkills = useMemo(() => extractResumeSkills(resumeText), [resumeText]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    const reader = new FileReader();

    reader.onload = (event) => {
      const text = event.target?.result as string;
      setResumeText(text);
    };

    reader.readAsText(file);
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const text = e.clipboardData.getData('text');
    setResumeText(text);
  };

  const handleClear = () => {
    setResumeText('');
    setFileName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = () => {
    if (resumeText.trim()) {
      onUpload(resumeText);
    }
  };

  return (
    <Card className="shadow-xl border-border">
      <CardHeader>
        <CardTitle>Resume Analyzer</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="rounded-3xl border border-border/70 bg-slate-50 dark:bg-slate-950/40 p-4">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-primary/10 text-primary p-3">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold">Analyze your resume instantly.</p>
              <p className="text-sm text-muted-foreground">
                Upload a file or paste text to get personalized ATS feedback for this job.
              </p>
            </div>
          </div>
        </div>

        {!resumeText ? (
          <div className="space-y-4">
            <div
              className="border-2 border-dashed border-border rounded-3xl p-8 text-center cursor-pointer hover:border-primary transition"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-3" />
              <p className="text-sm font-medium">Drag and drop your resume, or click to upload</p>
              <p className="text-xs text-muted-foreground mt-1">Supports .txt, .pdf, .doc, and .docx</p>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.pdf,.doc,.docx"
              onChange={handleFileChange}
              className="hidden"
            />

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase text-muted-foreground">
                <span className="bg-background px-2">Or paste resume text</span>
              </div>
            </div>

            <textarea
              placeholder="Paste your resume text here..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              onPaste={handlePaste}
              className="w-full h-44 p-4 border border-input rounded-3xl text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-secondary/50 rounded-3xl p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-medium truncate">{fileName || 'Resume Text'}</p>
                  <p className="text-xs text-muted-foreground">{wordCount} words · {lineCount} lines</p>
                </div>
              </div>
              <button
                onClick={handleClear}
                className="inline-flex items-center justify-center rounded-full border border-border/70 p-2 text-muted-foreground hover:bg-background transition"
                type="button"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-3xl border border-border p-3 bg-background">
                <p className="text-xs text-muted-foreground uppercase tracking-[0.2em]">Word count</p>
                <p className="mt-2 text-xl font-semibold">{wordCount}</p>
              </div>
              <div className="rounded-3xl border border-border p-3 bg-background">
                <p className="text-xs text-muted-foreground uppercase tracking-[0.2em]">Line count</p>
                <p className="mt-2 text-xl font-semibold">{lineCount}</p>
              </div>
              <div className="rounded-3xl border border-border p-3 bg-background">
                <p className="text-xs text-muted-foreground uppercase tracking-[0.2em]">Detected skills</p>
                <p className="mt-2 text-xl font-semibold">{previewSkills.length}</p>
              </div>
            </div>

            {previewSkills.length > 0 && (
              <div className="rounded-3xl border border-border p-3 bg-slate-50 dark:bg-slate-950/40">
                <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] mb-2">Preview skills</p>
                <div className="flex flex-wrap gap-2">
                  {previewSkills.map((skill) => (
                    <span key={skill} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <textarea
              placeholder="Edit your resume text here..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              className="w-full h-44 p-4 border border-input rounded-3xl text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>
        )}

        <div className="rounded-3xl border border-border p-4 bg-secondary/50">
          <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>Analysis tip</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            The stronger your resume keyword coverage, the better the ATS score. Highlight technical tools, project outcomes, and role-specific verbs like “built,” “optimized,” or “led.”
          </p>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={disabled || !resumeText.trim()}
          className="w-full"
        >
          {disabled ? 'Analyzing...' : 'Analyze Resume'}
        </Button>
      </CardContent>
    </Card>
  );
}
