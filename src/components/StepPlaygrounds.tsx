import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export interface CloudAccountsState {
  AWS: boolean;
  GCP: boolean;
  Azure: boolean;
  Linode: boolean;
}

export interface PlaygroundSharedState {
  accounts: CloudAccountsState;
  onToggleAccount: (provider: keyof CloudAccountsState) => void;
}

const COST_MAP: Record<string, { summary: string; delta: string; positive: boolean }> = {
  'AWS-GCP': { summary: '$12,400 → $10,660', delta: '-14%', positive: true },
  'GCP-AWS': { summary: '$10,660 → $11,890', delta: '+11%', positive: false },
  'AWS-AWS': { summary: '$12,400 → $11,160', delta: '-10%', positive: true },
  'GCP-GCP': { summary: '$10,660 → $9,810', delta: '-8%', positive: true },
};

const WHATSAPP_RESPONSES: Array<{ label: string; reply: string }> = [
  {
    label: 'Overview',
    reply:
      'Your cloud environment currently has connected AWS and GCP accounts. Infrastructure health is 94/100 with 3 medium-priority alerts and steady CPU utilization.',
  },
  {
    label: 'Savings',
    reply:
      'Opshld FinOps found $2,560/mo in immediate savings: $1,840/mo by rightsizing idle compute nodes and $720/mo by archiving unattached storage volumes.',
  },
  {
    label: 'Incidents',
    reply:
      '1 critical IAM policy exposure detected on staging-edge-02 and 3 high-severity firewall rules queued for Cloud Armor remediation.',
  },
];

const ACCOUNT_PAIRS = [
  { src: 'aws-prod-01 (AWS)', dst: 'gcp-core-eu (GCP)', label: 'AWS → GCP' },
  { src: 'gcp-legacy-us (GCP)', dst: 'gcp-core-eu (GCP)', label: 'GCP → GCP' },
  { src: 'gcp-analytics (GCP)', dst: 'aws-prod-01 (AWS)', label: 'GCP → AWS' },
];

export function StepPlaygrounds({
  stepId,
  shared,
}: {
  stepId: string;
  shared: PlaygroundSharedState;
}) {
  // Step 03: Asset filter
  const [assetFilter, setAssetFilter] = useState<'all' | 'aws' | 'gcp'>('all');

  // Step 04: FinOps applied recommendations
  const [appliedOptimizations, setAppliedOptimizations] = useState<Record<string, boolean>>({});

  // Step 05: Security severity selected
  const [selectedSeverity, setSelectedSeverity] = useState<string>('Critical');

  // Step 06: Cost Analyzer
  const [costSrc, setCostSrc] = useState<'AWS' | 'GCP'>('AWS');
  const [costDst, setCostDst] = useState<'AWS' | 'GCP'>('GCP');

  // Step 07: WhatsApp Assistant
  const [waIndex, setWaIndex] = useState(0);

  // Step 08: Account Manager pair
  const [pairIdx, setPairIdx] = useState(0);

  // Step 09: Migration Dashboard filter
  const [migFilter, setMigFilter] = useState<'Total' | 'Done' | 'Running' | 'Failed'>('Total');

  // Step 10: New Migration direction
  const [migDirection, setMigDirection] = useState<'GCP → AWS' | 'GCP → GCP' | 'AWS → GCP'>(
    'GCP → AWS'
  );

  // Step 11: Configurations
  const [tlsMode, setTlsMode] = useState<'TLS 1.3' | 'TLS 1.2+'>('TLS 1.3');
  const [ttlSeconds, setTtlSeconds] = useState<number>(3600);

  // Step 12: Live Migration demo state
  const [migCancelled, setMigCancelled] = useState(false);
  const [showLogs, setShowLogs] = useState(false);

  switch (stepId) {
    case 'settings': {
      const providers: Array<keyof CloudAccountsState> = ['AWS', 'GCP', 'Azure', 'Linode'];
      return (
        <div className="grid grid-cols-2 gap-2">
          {providers.map((provider) => {
            const connected = shared.accounts[provider];
            return (
              <button
                key={provider}
                type="button"
                onClick={() => shared.onToggleAccount(provider)}
                className="p-2.5 rounded-lg bg-surface border border-outline-variant hover:border-primary/60 flex justify-between items-center transition-colors cursor-pointer"
              >
                <span className="font-label text-xs font-medium text-on-surface">{provider}</span>
                <span
                  className={`px-2 py-0.5 rounded-md text-xs font-semibold whitespace-nowrap ${
                    connected
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-surface-container text-outline'
                  }`}
                >
                  {connected ? 'Connected' : 'Not Connected'}
                </span>
              </button>
            );
          })}
        </div>
      );
    }

    case 'overview': {
      const activeCount = Object.values(shared.accounts).filter(Boolean).length;
      const health = activeCount === 0 ? 0 : Math.min(98, 86 + activeCount * 4);
      const spend = activeCount * 9210;
      const alerts = Math.max(0, 5 - activeCount);
      return (
        <div className="grid grid-cols-3 gap-2">
          <div className="p-2.5 rounded-lg bg-surface border border-outline-variant">
            <span className="block text-xs text-outline">Health ({activeCount} clouds)</span>
            <span className="font-mono text-lg font-semibold text-success tabular-nums">
              {health}/100
            </span>
          </div>
          <div className="p-2.5 rounded-lg bg-surface border border-outline-variant">
            <span className="block text-xs text-outline">Spend</span>
            <span className="font-mono text-lg font-semibold text-primary tabular-nums">
              ${spend.toLocaleString()}
            </span>
          </div>
          <div className="p-2.5 rounded-lg bg-surface border border-outline-variant">
            <span className="block text-xs text-outline">Alerts</span>
            <span className="font-mono text-lg font-semibold text-warning tabular-nums">
              {alerts}
            </span>
          </div>
        </div>
      );
    }

    case 'assets': {
      return (
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5">
            {(['all', 'aws', 'gcp'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setAssetFilter(tab)}
                className={`px-2.5 py-1 rounded text-xs font-label uppercase transition-colors cursor-pointer ${
                  assetFilter === tab
                    ? 'bg-primary text-on-primary font-semibold'
                    : 'bg-surface border border-outline-variant text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab === 'all' ? 'All Clouds' : tab.toUpperCase()}
              </button>
            ))}
          </div>
          {(assetFilter === 'all' || assetFilter === 'aws') && (
            <div className="p-2.5 rounded-lg bg-surface border border-outline-variant">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-on-surface font-medium">AWS Compute (14 nodes)</span>
                <span className="font-mono text-primary tabular-nums">CPU 68% · MEM 74%</span>
              </div>
              <div className="h-1.5 rounded-full bg-surface-container-high overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '68%' }} />
              </div>
            </div>
          )}
          {(assetFilter === 'all' || assetFilter === 'gcp') && (
            <div className="p-2.5 rounded-lg bg-surface border border-outline-variant">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-on-surface font-medium">GCP Storage (4.2 TB)</span>
                <span className="font-mono text-secondary tabular-nums">STO 81%</span>
              </div>
              <div className="h-1.5 rounded-full bg-surface-container-high overflow-hidden">
                <div className="h-full bg-secondary rounded-full" style={{ width: '81%' }} />
              </div>
            </div>
          )}
        </div>
      );
    }

    case 'finops': {
      const items = [
        { id: 'rightsize', label: 'Rightsize idle compute nodes', savings: 1840 },
        { id: 'volumes', label: 'Archive unattached volumes', savings: 720 },
      ];
      const totalSaved = items.reduce(
        (sum, item) => sum + (appliedOptimizations[item.id] ? item.savings : 0),
        0
      );

      return (
        <div className="space-y-2">
          {items.map((item) => {
            const applied = !!appliedOptimizations[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setAppliedOptimizations((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                }
                className={`w-full flex justify-between items-center p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                  applied
                    ? 'bg-success-container/40 border-success/50'
                    : 'bg-surface border-outline-variant hover:border-success/40'
                }`}
              >
                <span className="text-[13px] text-on-surface flex items-center gap-2">
                  {applied && <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />}
                  {item.label}
                </span>
                <span className="font-mono text-xs text-success tabular-nums">
                  {applied ? 'Queued' : `-$${item.savings.toLocaleString()}/mo`}
                </span>
              </button>
            );
          })}
          {totalSaved > 0 && (
            <div className="text-xs font-mono text-success text-right tabular-nums">
              Simulated monthly savings: ${totalSaved.toLocaleString()}/mo
            </div>
          )}
        </div>
      );
    }

    case 'security': {
      const cards = [
        { key: 'Critical', val: '1', cls: 'bg-error-container text-on-error-container' },
        { key: 'High', val: '3', cls: 'bg-warning-container text-on-warning-container' },
        { key: 'Medium', val: '7', cls: 'bg-primary-container text-on-primary-container' },
        { key: 'Armor', val: '98.4%', cls: 'bg-surface border border-outline-variant text-success' },
      ];
      const guidance: Record<string, string> = {
        Critical: 'Remediate public S3 bucket policy on opshld-audit-exports.',
        High: 'Restrict SSH ingress on 3 AWS security groups to VPN CIDR.',
        Medium: 'Enable automated key rotation on 7 service accounts.',
        Armor: 'Cloud Armor edge WAF mitigated 1,420 automated bot requests in 24h.',
      };

      return (
        <div className="space-y-2">
          <div className="grid grid-cols-4 gap-2">
            {cards.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setSelectedSeverity(c.key)}
                className={`p-2 rounded-lg text-left transition-transform cursor-pointer ${c.cls} ${
                  selectedSeverity === c.key ? 'ring-2 ring-primary' : ''
                }`}
              >
                <span className="block text-xs font-medium">{c.key}</span>
                <span className="font-mono text-[15px] font-semibold tabular-nums">{c.val}</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-on-surface-variant bg-surface p-2 rounded border border-outline-variant">
            {guidance[selectedSeverity]}
          </p>
        </div>
      );
    }

    case 'analyzer': {
      const key = `${costSrc}-${costDst}`;
      const result = COST_MAP[key];
      return (
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <select
              aria-label="Source cloud provider"
              value={costSrc}
              onChange={(e) => setCostSrc(e.target.value as 'AWS' | 'GCP')}
              className="rounded-lg bg-surface border border-outline-variant text-on-surface text-xs py-1.5 px-2.5 focus:outline-none focus:border-primary"
            >
              <option value="AWS">Source: AWS</option>
              <option value="GCP">Source: GCP</option>
            </select>
            <select
              aria-label="Destination cloud provider"
              value={costDst}
              onChange={(e) => setCostDst(e.target.value as 'AWS' | 'GCP')}
              className="rounded-lg bg-surface border border-outline-variant text-on-surface text-xs py-1.5 px-2.5 focus:outline-none focus:border-primary"
            >
              <option value="GCP">Dest: GCP</option>
              <option value="AWS">Dest: AWS</option>
            </select>
          </div>
          <div className="p-2.5 rounded-lg bg-surface border border-outline-variant flex justify-between items-center">
            <span className="font-label text-xs font-medium text-on-surface">
              {costSrc} → {costDst}
            </span>
            <span
              className={`font-mono text-xs tabular-nums ${
                result.positive ? 'text-success' : 'text-warning'
              }`}
            >
              {result.summary} ({result.delta})
            </span>
          </div>
        </div>
      );
    }

    case 'whatsapp': {
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {WHATSAPP_RESPONSES.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setWaIndex(idx)}
                className={`px-2.5 py-1 rounded text-xs font-label transition-colors cursor-pointer ${
                  waIndex === idx
                    ? 'bg-primary text-on-primary font-semibold'
                    : 'bg-surface border border-outline-variant text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="p-2.5 rounded-lg bg-surface border border-outline-variant text-[13px] text-on-surface leading-relaxed">
            {WHATSAPP_RESPONSES[waIndex].reply}
          </div>
        </div>
      );
    }

    case 'cs-accounts': {
      const pair = ACCOUNT_PAIRS[pairIdx];
      return (
        <div className="space-y-2">
          <div className="flex gap-1.5">
            {ACCOUNT_PAIRS.map((p, idx) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setPairIdx(idx)}
                className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                  pairIdx === idx
                    ? 'bg-secondary text-on-secondary font-semibold'
                    : 'bg-surface border border-outline-variant text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="p-2.5 rounded-lg bg-surface border border-outline-variant flex items-center justify-between gap-2">
            <span className="font-mono text-xs text-on-surface truncate">{pair.src}</span>
            <ArrowRight className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
            <span className="font-mono text-xs text-on-surface truncate">{pair.dst}</span>
          </div>
        </div>
      );
    }

    case 'cs-dashboard': {
      const metrics: Array<{
        key: 'Total' | 'Done' | 'Running' | 'Failed';
        val: string;
        textCls: string;
        detail: string;
      }> = [
        {
          key: 'Total',
          val: '28',
          textCls: 'text-on-surface',
          detail: '28 migration runs across 39 available CloudShift workflows.',
        },
        {
          key: 'Done',
          val: '21',
          textCls: 'text-success',
          detail: '21 completed migrations verified with checksum & DNS cutover.',
        },
        {
          key: 'Running',
          val: '3',
          textCls: 'text-secondary',
          detail: '3 active pipelines currently transferring workloads.',
        },
        {
          key: 'Failed',
          val: '1',
          textCls: 'text-error',
          detail: '1 stalled run paused at IAM destination role verification.',
        },
      ];
      const current = metrics.find((m) => m.key === migFilter) ?? metrics[0];

      return (
        <div className="space-y-2">
          <div className="grid grid-cols-4 gap-2">
            {metrics.map((m) => (
              <button
                key={m.key}
                type="button"
                onClick={() => setMigFilter(m.key)}
                className={`p-2 rounded-lg bg-surface border text-left transition-colors cursor-pointer ${
                  migFilter === m.key ? 'border-secondary' : 'border-outline-variant'
                }`}
              >
                <span className={`block text-xs ${m.key === 'Total' ? 'text-outline' : m.textCls}`}>
                  {m.key}
                </span>
                <span className={`font-mono text-[15px] font-semibold tabular-nums ${m.textCls}`}>
                  {m.val}
                </span>
              </button>
            ))}
          </div>
          <p className="text-xs text-on-surface-variant">{current.detail}</p>
        </div>
      );
    }

    case 'cs-new': {
      const directions: Array<{ label: 'GCP → AWS' | 'GCP → GCP' | 'AWS → GCP'; count: number }> =
        [
          { label: 'GCP → AWS', count: 13 },
          { label: 'GCP → GCP', count: 12 },
          { label: 'AWS → GCP', count: 14 },
        ];
      return (
        <div className="grid grid-cols-3 gap-2">
          {directions.map((d) => {
            const active = migDirection === d.label;
            return (
              <button
                key={d.label}
                type="button"
                onClick={() => setMigDirection(d.label)}
                className={`p-2.5 rounded-lg bg-surface border text-center transition-colors cursor-pointer ${
                  active ? 'border-secondary bg-secondary-container/25' : 'border-outline-variant'
                }`}
              >
                <span className="block text-xs text-on-surface font-medium">{d.label}</span>
                <span
                  className={`font-mono text-[15px] font-semibold tabular-nums ${
                    active ? 'text-secondary' : 'text-on-surface-variant'
                  }`}
                >
                  {d.count}
                </span>
              </button>
            );
          })}
        </div>
      );
    }

    case 'cs-config': {
      return (
        <div className="space-y-2">
          <div className="p-2.5 rounded-lg bg-surface border border-outline-variant flex flex-wrap justify-between items-center gap-2 text-xs">
            <span className="text-on-surface">CDN: cdn.app-demo.internal</span>
            <span className="font-mono text-secondary">LB: global-https-lb</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTlsMode((m) => (m === 'TLS 1.3' ? 'TLS 1.2+' : 'TLS 1.3'))}
              className="px-2.5 py-1 rounded bg-surface border border-outline-variant text-xs font-mono text-on-surface hover:border-secondary cursor-pointer"
            >
              Policy: {tlsMode}
            </button>
            <button
              type="button"
              onClick={() => setTtlSeconds((t) => (t === 3600 ? 86400 : 3600))}
              className="px-2.5 py-1 rounded bg-surface border border-outline-variant text-xs font-mono text-on-surface hover:border-secondary cursor-pointer tabular-nums"
            >
              Cache TTL: {ttlSeconds}s
            </button>
          </div>
        </div>
      );
    }

    case 'cs-live': {
      return (
        <div className="p-2.5 rounded-lg bg-surface border border-outline-variant space-y-2">
          <div className="flex justify-between items-center gap-2">
            <span className="font-label text-xs font-semibold text-on-surface">
              prod-workload-shift-04
            </span>
            <span
              className={`px-2 py-0.5 rounded-md text-xs font-semibold tabular-nums whitespace-nowrap ${
                migCancelled
                  ? 'bg-error-container text-on-error-container'
                  : 'bg-secondary-container text-on-secondary-container'
              }`}
            >
              {migCancelled ? 'Cancelled (Demo)' : 'Running · 72%'}
            </span>
          </div>

          <div className="h-1.5 rounded-full bg-surface-container-high overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-200 ${
                migCancelled ? 'bg-error' : 'bg-secondary'
              }`}
              style={{ width: migCancelled ? '72%' : '72%' }}
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMigCancelled((prev) => !prev)}
              className={`px-2.5 py-1 rounded text-xs font-label font-medium cursor-pointer ${
                migCancelled
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'bg-error-container text-on-error-container'
              }`}
            >
              {migCancelled ? 'Resume Migration (Demo)' : 'Cancel Migration (Demo)'}
            </button>
            <button
              type="button"
              onClick={() => setShowLogs((prev) => !prev)}
              className="px-2.5 py-1 rounded bg-surface-container border border-outline-variant text-xs font-mono text-on-surface-variant hover:text-on-surface cursor-pointer"
            >
              {showLogs ? 'Hide Logs' : 'View Logs'}
            </button>
          </div>

          {showLogs && (
            <div className="p-2 rounded bg-surface-container-lowest border border-outline-variant font-mono text-[11px] text-on-surface-variant space-y-0.5">
              <div>[01:36:12] Snapshot verified on aws-prod-01</div>
              <div>[01:36:48] Transferring volume blocks to gcp-core-eu (72%)</div>
              {migCancelled && (
                <div className="text-error">[01:37:02] Operator requested demo cancellation</div>
              )}
            </div>
          )}
        </div>
      );
    }

    default:
      return null;
  }
}
