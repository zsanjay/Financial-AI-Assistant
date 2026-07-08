import { AppShell } from '@/components/app-shell';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { kycChecks, kycDecision } from '@/lib/demo-data';

export default function KycResultPage() {
  return (
    <AppShell active="kyc-result">
      <section className="hero-row">
        <div>
          <p className="eyebrow">KYC verification result</p>
          <h1>Clear outcome, supporting evidence, and quick escalation path.</h1>
        </div>
        <Badge variant={kycDecision.variant}>{kycDecision.label}</Badge>
      </section>

      <section className="result-grid">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Decision summary</CardTitle>
          </CardHeader>
          <CardContent className="stack">
            <p className="result-copy">{kycDecision.description}</p>
            <div className="result-pills">
              {kycDecision.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Verification checks</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable rows={kycChecks} compact />
          </CardContent>
        </Card>
      </section>
    </AppShell>
  );
}
