import Link from 'next/link';
import { ArrowUpRight, FileCheck2, FolderUp, ShieldCheck, Sparkles } from 'lucide-react';
import { AppShell } from '@/components/app-shell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { kycSummary, recentActivity, riskSignals } from '@/lib/demo-data';

export default function DashboardPage() {
  return (
    <AppShell active="dashboard">
      <section className="hero-row">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Operational view for KYC review, document intake, and AI assistance.</h1>
        </div>
        <div className="row">
          <Button asChild>
            <Link href="/upload">
              <FolderUp className="icon" />
              Upload documents
            </Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/chat">
              <Sparkles className="icon" />
              Ask assistant
            </Link>
          </Button>
        </div>
      </section>

      <section className="dashboard-grid">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>KYC summary</CardTitle>
          </CardHeader>
          <CardContent className="stats-grid">
            {kycSummary.map((item) => (
              <div key={item.label} className="stat">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Risk signals</CardTitle>
          </CardHeader>
          <CardContent className="stack tight">
            {riskSignals.map((item) => (
              <div key={item.title} className="signal">
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </div>
                <Badge variant={item.variant}>{item.severity}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
          </CardHeader>
          <CardContent className="stack tight">
            {recentActivity.map((item) => (
              <div key={item.label} className="activity">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="glass-card accent-card">
          <CardHeader>
            <CardTitle>Next steps</CardTitle>
          </CardHeader>
          <CardContent className="stack">
            <div className="checkline">
              <ShieldCheck className="icon" />
              <span>Validate identity and screening results</span>
            </div>
            <div className="checkline">
              <FileCheck2 className="icon" />
              <span>Review uploaded proof-of-address documents</span>
            </div>
            <div className="checkline">
              <ArrowUpRight className="icon" />
              <span>Route unusual cases to manual review</span>
            </div>
          </CardContent>
        </Card>
      </section>
    </AppShell>
  );
}
