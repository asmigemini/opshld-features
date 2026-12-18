export type StepAccent = 'primary' | 'secondary' | 'success' | 'warning' | 'tertiary';

export type StepIconName =
  | 'settings'
  | 'dashboard'
  | 'dns'
  | 'savings'
  | 'verified_user'
  | 'compare_arrows'
  | 'chat'
  | 'manage_accounts'
  | 'monitoring'
  | 'rocket_launch'
  | 'tune'
  | 'timeline';

export interface RoadmapFeature {
  name: string;
  desc: string;
  slug: string;
}

export interface RoadmapStep {
  id: string;
  act: 'ACT I · OPSHLD' | 'ACT II · CLOUDSHIFT';
  num: string;
  icon: StepIconName;
  accent: StepAccent;
  title: string;
  quest: string;
  purpose: string;
  features: RoadmapFeature[];
}

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const RAW_STEPS: Array<Omit<RoadmapStep, 'features'> & { features: Array<{ name: string; desc: string }> }> = [
  // ACT I: OPSHLD (0 - 6)
  {
    id: 'settings',
    act: 'ACT I · OPSHLD',
    num: '01',
    icon: 'settings',
    accent: 'primary',
    title: 'Settings — Connect Cloud Accounts',
    quest: 'Link AWS, GCP, Azure & Linode accounts into Opshld.',
    purpose: 'Manage multiple cloud accounts from a centralized interface.',
    features: [
      { name: 'Multiple cloud account connections', desc: 'Centralized registry for all connected cloud providers.' },
      { name: 'AWS account connection', desc: 'Illustrative AWS account connection & status toggle.' },
      { name: 'GCP account connection', desc: 'Illustrative GCP project connection & status toggle.' },
      { name: 'Azure account connection', desc: 'Illustrative Azure subscription status.' },
      { name: 'Linode account connection', desc: 'Illustrative Linode account status.' },
      { name: 'Manage connected accounts', desc: 'Enable or disconnect demo cloud accounts.' },
    ],
  },
  {
    id: 'overview',
    act: 'ACT I · OPSHLD',
    num: '02',
    icon: 'dashboard',
    accent: 'primary',
    title: 'Overview — Unified Cloud Health',
    quest: 'Inspect overall cloud health score, spend & security summary.',
    purpose: 'Provide a unified overview of the cloud environment.',
    features: [
      { name: 'Overall cloud health score', desc: 'Single composite readiness score across connected clouds.' },
      { name: 'Cloud expenditure and cost overview', desc: 'Monthly spend summary across active accounts.' },
      { name: 'Security overview', desc: 'Active security posture alerts at a glance.' },
      { name: 'Consolidated infrastructure visibility', desc: 'Unified health telemetry in one view.' },
    ],
  },
  {
    id: 'assets',
    act: 'ACT I · OPSHLD',
    num: '03',
    icon: 'dns',
    accent: 'primary',
    title: 'Multi-Cloud Assets — Live Inventory',
    quest: 'Inspect CPU, memory & storage utilization across providers.',
    purpose: 'Provide centralized visibility into cloud infrastructure assets.',
    features: [
      { name: 'Unified asset inventory', desc: 'Browse compute, database, and storage resources.' },
      { name: 'Real-time memory utilization', desc: 'Monitor memory load percentages.' },
      { name: 'Real-time CPU utilization', desc: 'Monitor CPU load percentages.' },
      { name: 'Real-time storage utilization', desc: 'Track storage capacity usage.' },
      { name: 'Multi-cloud infrastructure visibility', desc: 'Compare AWS and GCP resource utilization.' },
    ],
  },
  {
    id: 'finops',
    act: 'ACT I · OPSHLD',
    num: '04',
    icon: 'savings',
    accent: 'success',
    title: 'FinOps — Cost Optimization',
    quest: 'Discover top saving opportunities & optimization recommendations.',
    purpose: 'Help organizations understand and optimize cloud expenditure.',
    features: [
      { name: 'Cost optimization recommendations', desc: 'Actionable rightsizing and cleanup suggestions.' },
      { name: 'Top saving opportunities', desc: 'Ranked monthly savings opportunities.' },
      { name: 'Cloud Cost Analyzer integration', desc: 'Links directly into cross-cloud cost modeling.' },
      { name: 'Potential infrastructure savings', desc: 'Estimated monthly savings breakdown.' },
    ],
  },
  {
    id: 'security',
    act: 'ACT I · OPSHLD',
    num: '05',
    icon: 'verified_user',
    accent: 'warning',
    title: 'Security — Posture & Protection',
    quest: 'Assess Critical/High/Medium/Low severity, Bot & Cloud Armor.',
    purpose: 'Provide visibility into cloud security posture and protection.',
    features: [
      { name: 'Cloud security severity assessment', desc: 'Critical, High, Medium, and Low severity breakdown.' },
      { name: 'Security resolution recommendations', desc: 'Guided remediation steps for findings.' },
      { name: 'Bot protection coverage', desc: 'Automated bot defense coverage metrics.' },
      { name: 'Cloud Armor activities', desc: 'Blocked edge threats and policy activity.' },
    ],
  },
  {
    id: 'analyzer',
    act: 'ACT I · OPSHLD',
    num: '06',
    icon: 'compare_arrows',
    accent: 'primary',
    title: 'Cloud Cost Analyzer — Provider Scenarios',
    quest: 'Simulate AWS ↔ GCP infrastructure & migration cost comparisons.',
    purpose: 'Compare cloud infrastructure costs across providers and migration scenarios.',
    features: [
      { name: 'AWS to GCP cost comparison', desc: 'Compare current AWS spend vs estimated GCP spend.' },
      { name: 'GCP to AWS cost comparison', desc: 'Compare current GCP spend vs estimated AWS spend.' },
      { name: 'AWS to AWS cost comparison', desc: 'Intra-AWS optimization modeling.' },
      { name: 'GCP to GCP cost comparison', desc: 'Intra-GCP optimization modeling.' },
      { name: 'Cloud migration cost estimation', desc: 'Illustrative cost delta before migrating.' },
    ],
  },
  {
    id: 'whatsapp',
    act: 'ACT I · OPSHLD',
    num: '07',
    icon: 'chat',
    accent: 'tertiary',
    title: 'WhatsApp Assistant — AI Cloud Copilot',
    quest: 'Query infrastructure, incidents & savings via WhatsApp AI (Demo).',
    purpose: 'Enable users to interact with their cloud environment through a WhatsApp-based AI assistant.',
    features: [
      { name: 'Conversational cloud assistance', desc: 'Natural-language AI interface for cloud ops.' },
      { name: 'Cloud infrastructure information', desc: 'Ask for connected account and health summaries.' },
      { name: 'Cloud resource summaries', desc: 'Retrieve CPU, memory, and workload status.' },
      { name: 'Cloud incident information', desc: 'Check active incidents and alerts.' },
      { name: 'Security and cost-related insights', desc: 'Surface FinOps and security recommendations.' },
      { name: 'Natural-language queries', desc: 'Frontend demonstration of conversational queries.' },
    ],
  },

  // ACT II: CLOUDSHIFT (7 - 11)
  {
    id: 'cs-accounts',
    act: 'ACT II · CLOUDSHIFT',
    num: '08',
    icon: 'manage_accounts',
    accent: 'secondary',
    title: 'Account Manager — Source & Destination Pairing',
    quest: 'Pair saved AWS and GCP accounts for migration.',
    purpose: 'Manage source and destination cloud accounts.',
    features: [
      { name: 'Saved cloud accounts', desc: 'Manage saved AWS and GCP account profiles.' },
      { name: 'AWS & GCP account management', desc: 'Organize source and destination credentials.' },
      { name: 'AWS to GCP account pairing', desc: 'Pair AWS source to GCP destination.' },
      { name: 'GCP to GCP account pairing', desc: 'Pair GCP source to GCP destination.' },
      { name: 'GCP to AWS account pairing', desc: 'Pair GCP source to AWS destination.' },
    ],
  },
  {
    id: 'cs-dashboard',
    act: 'ACT II · CLOUDSHIFT',
    num: '09',
    icon: 'monitoring',
    accent: 'secondary',
    title: 'Migration Dashboard — Command Overview',
    quest: 'Review total, completed, running, failed migrations & inventory.',
    purpose: 'Provide a centralized view of migration activities.',
    features: [
      { name: 'Overall migration statistics', desc: 'Total, Completed, Running, and Failed counts.' },
      { name: 'Migration status overview', desc: 'High-level status across all runs.' },
      { name: 'Migration progress visibility', desc: 'Track active migration progress.' },
      { name: 'Service inventory', desc: '39 available migration workflows.' },
    ],
  },
  {
    id: 'cs-new',
    act: 'ACT II · CLOUDSHIFT',
    num: '10',
    icon: 'rocket_launch',
    accent: 'secondary',
    title: 'New Migration — Select Workflow Direction',
    quest: 'Choose from GCP→AWS (13), GCP→GCP (12), or AWS→GCP (14).',
    purpose: 'Initiate cloud migration workflows across three supported directions.',
    features: [
      { name: 'GCP to AWS — 13 Migration Workflows', desc: 'Workflow placeholders for GCP to AWS migrations.' },
      { name: 'GCP to GCP — 12 Migration Workflows', desc: 'Workflow placeholders for GCP to GCP migrations.' },
      { name: 'AWS to GCP — 14 Migration Workflows', desc: 'Workflow placeholders for AWS to GCP migrations.' },
    ],
  },
  {
    id: 'cs-config',
    act: 'ACT II · CLOUDSHIFT',
    num: '11',
    icon: 'tune',
    accent: 'secondary',
    title: 'Configurations — CDN & Load Balancer',
    quest: 'Configure CDN & AWS-to-GCP Load Balancer settings.',
    purpose: 'Configure migration requirements and destination infrastructure.',
    features: [
      { name: 'CDN migration configurations', desc: 'Frontend-only preview for origin, TTL, and TLS.' },
      { name: 'AWS to GCP load balancer configurations', desc: 'Map AWS ALB to GCP HTTPS Load Balancer.' },
    ],
  },
  {
    id: 'cs-live',
    act: 'ACT II · CLOUDSHIFT',
    num: '12',
    icon: 'timeline',
    accent: 'secondary',
    title: 'Live & Past Migrations — Execute & Report',
    quest: 'Monitor Live, History, Logs, Reports & Cancel Demo Run.',
    purpose: 'Monitor ongoing migrations and review historical migration activity.',
    features: [
      { name: 'Live migration monitoring', desc: 'Real-time progress bar and status.' },
      { name: 'Past migration history', desc: 'Completed migration audit list.' },
      { name: 'Migration logs', desc: 'Monospace execution log stream.' },
      { name: 'Migration reports', desc: 'Summary validation reports.' },
      { name: 'Migration cancellation (Demo)', desc: 'Cancel active demo run in local state.' },
    ],
  },
];

export const ROADMAP_STEPS: RoadmapStep[] = RAW_STEPS.map((step) => ({
  ...step,
  features: step.features.map((f) => ({
    ...f,
    slug: toSlug(f.name),
  })),
}));

export const ACCENT_STYLE_MAP: Record<
  StepAccent,
  {
    border: string;
    hoverBorder: string;
    text: string;
    containerBg: string;
    containerText: string;
    pillBorder: string;
  }
> = {
  primary: {
    border: 'border-primary',
    hoverBorder: 'hover:border-primary',
    text: 'text-primary',
    containerBg: 'bg-primary-container',
    containerText: 'text-on-primary-container',
    pillBorder: 'border-primary/40',
  },
  secondary: {
    border: 'border-secondary',
    hoverBorder: 'hover:border-secondary',
    text: 'text-secondary',
    containerBg: 'bg-secondary-container',
    containerText: 'text-on-secondary-container',
    pillBorder: 'border-secondary/40',
  },
  success: {
    border: 'border-success',
    hoverBorder: 'hover:border-success',
    text: 'text-success',
    containerBg: 'bg-success-container',
    containerText: 'text-on-success-container',
    pillBorder: 'border-success/40',
  },
  warning: {
    border: 'border-warning',
    hoverBorder: 'hover:border-warning',
    text: 'text-warning',
    containerBg: 'bg-warning-container',
    containerText: 'text-on-warning-container',
    pillBorder: 'border-warning/40',
  },
  tertiary: {
    border: 'border-tertiary',
    hoverBorder: 'hover:border-tertiary',
    text: 'text-tertiary',
    containerBg: 'bg-tertiary-container',
    containerText: 'text-on-tertiary-container',
    pillBorder: 'border-tertiary/40',
  },
};
