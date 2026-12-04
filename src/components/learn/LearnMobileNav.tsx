import { Menu } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { LearnSidebar } from './LearnSidebar';
import { PositionId, PhaseId } from '@/data/learnContent';

interface LearnMobileNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedPosition: PositionId | null;
  selectedPhase: PhaseId;
  onSelectPosition: (position: PositionId) => void;
  onSelectPhase: (phase: PhaseId) => void;
}

export const LearnMobileNav = ({
  open,
  onOpenChange,
  selectedPosition,
  selectedPhase,
  onSelectPosition,
  onSelectPhase,
}: LearnMobileNavProps) => {
  const handleSelectPosition = (position: PositionId) => {
    onSelectPosition(position);
  };

  const handleSelectPhase = (phase: PhaseId) => {
    onSelectPhase(phase);
    onOpenChange(false); // Close sheet when phase is selected
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <button
          className="p-2 text-muted-foreground hover:text-foreground transition-colors lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[280px] p-0">
        <SheetHeader className="sr-only">
          <SheetTitle>Navigation</SheetTitle>
        </SheetHeader>
        <LearnSidebar
          selectedPosition={selectedPosition}
          selectedPhase={selectedPhase}
          onSelectPosition={handleSelectPosition}
          onSelectPhase={handleSelectPhase}
          className="h-full"
        />
      </SheetContent>
    </Sheet>
  );
};
