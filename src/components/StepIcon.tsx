import {
  Activity,
  ArrowLeftRight,
  GitCommitHorizontal,
  LayoutDashboard,
  MessageSquare,
  PiggyBank,
  Rocket,
  Server,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  UserCog,
} from 'lucide-react';
import type { StepIconName } from '../data/roadmapSteps';

export function StepIcon({
  name,
  className = 'w-[18px] h-[18px]',
}: {
  name: StepIconName;
  className?: string;
}) {
  switch (name) {
    case 'settings':
      return <Settings className={className} aria-hidden="true" />;
    case 'dashboard':
      return <LayoutDashboard className={className} aria-hidden="true" />;
    case 'dns':
      return <Server className={className} aria-hidden="true" />;
    case 'savings':
      return <PiggyBank className={className} aria-hidden="true" />;
    case 'verified_user':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'compare_arrows':
      return <ArrowLeftRight className={className} aria-hidden="true" />;
    case 'chat':
      return <MessageSquare className={className} aria-hidden="true" />;
    case 'manage_accounts':
      return <UserCog className={className} aria-hidden="true" />;
    case 'monitoring':
      return <Activity className={className} aria-hidden="true" />;
    case 'rocket_launch':
      return <Rocket className={className} aria-hidden="true" />;
    case 'tune':
      return <SlidersHorizontal className={className} aria-hidden="true" />;
    case 'timeline':
      return <GitCommitHorizontal className={className} aria-hidden="true" />;
    default:
      return <Settings className={className} aria-hidden="true" />;
  }
}
