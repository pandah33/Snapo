import { ChevronRight, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  PositionId,
  PhaseId,
  positions,
  phases,
} from '@/data/learnContent';

interface LearnSidebarProps {
  selectedPosition: PositionId | null;
  selectedPhase: PhaseId;
  onSelectPosition: (position: PositionId) => void;
  onSelectPhase: (phase: PhaseId) => void;
  className?: string;
}

export const LearnSidebar = ({
  selectedPosition,
  selectedPhase,
  onSelectPosition,
  onSelectPhase,
  className,
}: LearnSidebarProps) => {
  return (
    <ScrollArea className={cn('h-full', className)}>
      <div className="p-4">
        <h2 className="text-lg font-bold mb-4 text-gradient-gold">Learn</h2>

        <Accordion
          type="single"
          collapsible
          value={selectedPosition || undefined}
          onValueChange={(value) => {
            if (value) {
              onSelectPosition(value as PositionId);
            }
          }}
          className="space-y-2"
        >
          {positions.map((position) => (
            <AccordionItem
              key={position.id}
              value={position.id}
              className="border-none"
            >
              <AccordionTrigger
                className={cn(
                  'px-3 py-2 rounded-lg hover:no-underline hover:bg-muted/50 transition-colors',
                  selectedPosition === position.id && 'bg-muted/50'
                )}
              >
                <span className="text-sm font-medium text-left">
                  {position.shortLabel}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-0 pt-1">
                <div className="space-y-1 pl-2">
                  {phases.map((phase) => (
                    <button
                      key={phase.id}
                      onClick={() => {
                        if (!phase.comingSoon) {
                          onSelectPhase(phase.id);
                        }
                      }}
                      disabled={phase.comingSoon}
                      className={cn(
                        'w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg transition-colors',
                        phase.comingSoon
                          ? 'text-muted-foreground/50 cursor-not-allowed'
                          : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground',
                        selectedPosition === position.id &&
                          selectedPhase === phase.id &&
                          !phase.comingSoon &&
                          'bg-primary/10 text-primary font-medium'
                      )}
                    >
                      <span className="flex items-center gap-2">
                        {phase.label}
                        {phase.comingSoon && (
                          <span className="text-xs bg-muted px-1.5 py-0.5 rounded text-muted-foreground/70">
                            Coming Soon
                          </span>
                        )}
                      </span>
                      {phase.comingSoon ? (
                        <Lock className="w-3 h-3 opacity-30" />
                      ) : (
                        <ChevronRight className="w-4 h-4 opacity-50" />
                      )}
                    </button>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </ScrollArea>
  );
};
