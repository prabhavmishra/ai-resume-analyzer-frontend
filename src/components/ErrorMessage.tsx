import { AlertTriangle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ErrorMessageProps {
  message: string;
  onDismiss: () => void;
}

export const ErrorMessage = ({ message, onDismiss }: ErrorMessageProps) => {
  return (
    <div className="bg-missing-bg border border-missing/20 rounded-xl p-4 flex items-start gap-3">
      <AlertTriangle className="w-5 h-5 text-missing shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-sm font-medium text-missing">{message}</p>
      </div>
      <Button 
        variant="ghost" 
        size="icon" 
        className="h-6 w-6 hover:bg-missing/10"
        onClick={onDismiss}
      >
        <X className="w-4 h-4 text-missing" />
      </Button>
    </div>
  );
};
