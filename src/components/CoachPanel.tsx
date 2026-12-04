import { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { askCoach } from '@/lib/serverApi';

interface CoachPanelProps {
  /** Question pre-filled from the hand just played */
  initialQuestion: string;
}

/** Ask Snapo's AI coach about the hand just played. Answers come from Snapo's ranges. */
export function CoachPanel({ initialQuestion }: CoachPanelProps) {
  const [question, setQuestion] = useState(initialQuestion);
  const [answer, setAnswer] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!question.trim() || loading) return;
    setLoading(true);
    setError(null);
    const res = await askCoach(question.trim());
    if ('answer' in res) setAnswer(res.answer);
    else setError(res.error);
    setLoading(false);
  };

  return (
    <div data-coach-panel className="rounded-lg px-3 py-2.5 bg-white/5 border border-white/10 flex flex-col gap-2">
      <div className="flex items-center gap-1.5">
        <GraduationCap className="w-3 h-3 text-white/40" />
        <span className="text-[9px] uppercase tracking-wider text-white/40 font-semibold">Coach</span>
      </div>
      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        maxLength={500}
        rows={2}
        aria-label="Question for the coach"
        className="w-full resize-none rounded-md bg-slate-900/50 border border-white/10 p-2 text-xs text-white/90 focus:outline-none focus:border-cyan-400/50"
      />
      <button
        type="button"
        onClick={submit}
        disabled={loading || !question.trim()}
        className={cn(
          'self-end px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-wide font-semibold',
          'bg-white/15 text-white border border-white/25 hover:bg-white/25 disabled:opacity-50 touch-manipulation',
        )}
      >
        {loading ? 'Thinking…' : 'Ask'}
      </button>
      {answer && <p className="text-xs text-white/85 leading-relaxed whitespace-pre-line">{answer}</p>}
      {error && <p className="text-xs text-orange-300">{error}</p>}
    </div>
  );
}
