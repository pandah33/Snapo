import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

const Terms = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    // If there's history, go back; otherwise go to landing page
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-[100dvh] bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <button
            onClick={handleBack}
            className="p-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">Terms & Conditions</h1>
        </div>
      </header>

      {/* Content */}
      <ScrollArea className="h-[calc(100dvh-57px)]">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
            {/* Header info */}
            <div className="text-center pb-4 border-b border-border">
              <h2 className="text-2xl font-bold text-gradient-gold mb-2">SNAPO</h2>
              <p className="text-xs text-muted-foreground/70">
                Soft Launch / Early Access
              </p>
              <p className="text-xs text-muted-foreground/70 mt-1">
                Effective Date: January 14, 2026 • Version: Alpha
              </p>
            </div>

            <p>
              Welcome to Snapo, a poker training application currently in early access.
            </p>
            <p>
              By creating an account or using the Snapo application ("Snapo", "the App"), you agree to these Terms & Conditions ("Terms").
              If you do not agree, please do not use the App.
            </p>

            <Section title="What Snapo Is">
              <p>Snapo is a poker training tool focused on preflop decision-making.</p>
              <p className="mt-2">It is designed for:</p>
              <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
                <li>Off-table practice</li>
                <li>Learning through repetition</li>
                <li>Reducing common, high-impact mistakes</li>
              </ul>
              <p className="mt-3">Snapo is not:</p>
              <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
                <li>A gambling platform</li>
                <li>A real-money poker service</li>
                <li>A real-time decision aid</li>
                <li>A solver or coaching service</li>
                <li>A guarantee of results or winnings</li>
              </ul>
            </Section>

            <Section title="No Real-Time Use / No Live Play Assistance">
              <p>Snapo is for off-table training only.</p>
              <p className="mt-2">You agree not to use Snapo:</p>
              <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
                <li>During live or online poker games</li>
                <li>While seated in an active hand</li>
                <li>As real-time or "second screen" decision support</li>
              </ul>
              <p className="mt-3">
                Snapo must only be used before or after poker sessions, never during active play.
              </p>
              <p className="mt-2 text-foreground/80">
                Violation of this rule may result in suspension or termination of access.
              </p>
            </Section>

            <Section title="Educational Use Only">
              <p>All content in Snapo is provided for educational purposes only.</p>
              <p className="mt-2">
                Poker involves variance, incomplete information, and situational complexity.
                Snapo intentionally simplifies decisions and does not cover all scenarios.
              </p>
              <p className="mt-2">Using Snapo does not guarantee:</p>
              <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
                <li>Improved results</li>
                <li>Profit</li>
                <li>Winning poker outcomes</li>
              </ul>
              <p className="mt-3">You remain fully responsible for your decisions in real games.</p>
            </Section>

            <Section title="Early Access Disclaimer">
              <p>Snapo is in early development.</p>
              <p className="mt-2">During the soft launch:</p>
              <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
                <li>Features may change or break</li>
                <li>Data (including streaks, XP, or progress) may be reset</li>
                <li>Downtime and bugs are expected</li>
              </ul>
              <p className="mt-3">By using Snapo, you accept these limitations.</p>
            </Section>

            <Section title="Eligibility & Accounts">
              <p>You must be at least 18 years old to use Snapo.</p>
              <p className="mt-2">You are responsible for:</p>
              <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
                <li>Your account credentials</li>
                <li>All activity under your account</li>
              </ul>
              <p className="mt-3">Account sharing and abuse of the system are not allowed.</p>
            </Section>

            <Section title="Data & Privacy">
              <p>Snapo collects limited personal and usage data necessary to operate the App.</p>
              <p className="mt-2">
                Details about how data is collected and used are described in the Snapo Privacy Policy, which forms part of these Terms.
              </p>
            </Section>

            <Section title="Fair Use">
              <p>You agree not to:</p>
              <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
                <li>Use bots, automation, or scripts</li>
                <li>Exploit bugs intentionally</li>
                <li>Manipulate limits, streaks, or progression</li>
                <li>Reverse-engineer or scrape the App</li>
              </ul>
              <p className="mt-3">If you find a bug, please report it instead of abusing it.</p>
            </Section>

            <Section title="Changes or Shutdown">
              <p>We may:</p>
              <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
                <li>Modify or remove features</li>
                <li>Pause or shut down the App</li>
                <li>Reset data if necessary</li>
              </ul>
              <p className="mt-3">There are no paid features during the soft launch.</p>
            </Section>

            <Section title="No Liability">
              <p>Snapo is provided "as is".</p>
              <p className="mt-2">We are not responsible for:</p>
              <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
                <li>Your poker results</li>
                <li>Financial or emotional losses</li>
                <li>Decisions made in real games</li>
              </ul>
              <p className="mt-3">You use Snapo at your own discretion and risk.</p>
            </Section>

            <Section title="Governing Law">
              <p>These Terms are governed by the laws of Spain and applicable EU law.</p>
            </Section>

            <Section title="Contact">
              <p>
                For issues, feedback, or questions, contact us through the in-app feedback channel or the contact method provided during the soft launch.
              </p>
            </Section>

            {/* Final note */}
            <div className="pt-6 border-t border-border text-center">
              <p className="text-foreground font-medium italic">
                Snapo exists to build discipline, not to play for you.
              </p>
              <p className="text-primary font-semibold mt-2">
                One hand. One rule. No excuses.
              </p>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <h3 className="text-base font-semibold text-foreground mb-2">{title}</h3>
    {children}
  </div>
);

export default Terms;
