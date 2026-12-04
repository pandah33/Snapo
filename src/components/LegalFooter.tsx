import { Link } from 'react-router-dom';

interface LegalFooterProps {
  className?: string;
}

const LegalFooter = ({ className = '' }: LegalFooterProps) => {
  return (
    <div className={`flex items-center justify-center gap-3 text-xs text-muted-foreground ${className}`}>
      <Link
        to="/terms"
        className="hover:text-foreground transition-colors underline-offset-2 hover:underline"
      >
        Terms & Conditions
      </Link>
      <span className="text-muted-foreground/50">•</span>
      <Link
        to="/privacy"
        className="hover:text-foreground transition-colors underline-offset-2 hover:underline"
      >
        Privacy Policy
      </Link>
    </div>
  );
};

export default LegalFooter;
