import { LucideIcon } from 'lucide-react';

interface FeedbackCardProps {
  title: string;
  feedback: string;
  icon: LucideIcon;
  iconColor?: string;
}

export const FeedbackCard = ({ title, feedback, icon: Icon, iconColor = 'text-primary' }: FeedbackCardProps) => {
  return (
    <div className="bg-card rounded-xl p-5 border border-border shadow-soft hover:shadow-elevated transition-shadow duration-300">
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-lg bg-accent flex items-center justify-center shrink-0`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
        <div>
          <h3 className="font-semibold text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{feedback}</p>
        </div>
      </div>
    </div>
  );
};
