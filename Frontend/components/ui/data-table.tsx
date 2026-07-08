import { Badge } from '@/components/ui/badge';

type Row = {
  label: string;
  value: string;
  status?: 'success' | 'warning' | 'danger';
};

export function DataTable({ rows, compact }: { rows: Row[]; compact?: boolean }) {
  return (
    <div className={compact ? 'table-compact' : 'table-shell'}>
      <table className="table">
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <td>{row.label}</td>
              <td>{row.value}</td>
              <td>{row.status ? <Badge variant={row.status}>{row.status}</Badge> : null}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
