/**
 * English translations
 * All user-facing text in English
 */

const enTranslations = {
  // Common
  loading: 'Loading...',
  error: 'Error',
  retry: 'Retry',
  back: 'Back',
  cancel: 'Cancel',
  confirm: 'Confirm',

  // Auth
  auth: {
    loginTitle: 'Log in to Snapo',
    signupTitle: 'Create your account',
    emailLabel: 'Email',
    passwordLabel: 'Password',
    loginButton: 'Log in',
    signupButton: 'Create account',
    switchToSignup: 'Don\'t have an account?',
    switchToLogin: 'Already have an account?',
    signupLink: 'Sign up',
    loginLink: 'Log in',
    submitting: 'Please wait...',
    termsPrefix: 'I accept the',
    termsLink: 'Terms & Conditions',
    and: 'and',
    privacyLink: 'Privacy Policy',
    termsRequired: 'Terms required',
    termsRequiredDesc: 'Please accept the Terms & Conditions and Privacy Policy to create an account.',
    invalidEmail: 'Invalid email',
    invalidEmailDesc: 'Please enter a valid email address',
    invalidPassword: 'Invalid password',
    invalidPasswordDesc: 'Password must be at least 6 characters',
    existingAccount: 'Account exists',
    existingAccountDesc: 'This email is already registered. Try logging in.',
    accountCreated: 'Account created!',
    accountCreatedDesc: 'You are now logged in.',
    accountCreatedVerify: 'Account created',
    accountCreatedVerifyDesc: 'Check your email to confirm, then log in.',
    loginFailed: 'Login failed',
    loginFailedDesc: 'Invalid credentials or account does not exist. Try signing up.',
    welcomeBack: 'Welcome back!',
    welcomeBackDesc: 'You are now logged in.',
  },

  // Header navigation (legacy keys kept for compatibility)
  header: {
    profile: 'Profile',
    learn: 'Learn',
    train: 'Train',
    postflop: 'Postflop',
    feedback: 'Feedback',
    today: 'Today',
    range: 'Range',
  },

  // Bottom navigation
  nav: {
    home: 'Home',
    ranges: 'Ranges',
    history: 'History',
    method: 'Method',
    profile: 'Profile',
  },

  // History page
  history: {
    title: 'History',
    all: 'All',
    mistakes: 'Mistakes',
    played: 'Played',
    accuracy: 'Accuracy',
    noHands: 'No hands played yet',
    noHandsDesc: 'Start your daily training to see your history here.',
    noMistakes: 'No mistakes yet',
    noMistakesDesc: 'Keep up the good work!',
    startTraining: 'Start Training',
    loadMore: 'Load more',
    today: 'Today',
    yesterday: 'Yesterday',
  },

  // Play
  play: {
    loading: 'Loading...',
    loadError: 'Unable to load hands',
    validateError: 'Unable to validate your answer',
    validateErrorRetry: 'Unable to validate your answer. Please try again.',
  },

  // Settings
  settings: {
    title: 'Settings',
    sound: 'Sound',
    soundDesc: 'Game sound effects',
    language: 'Language',
    languageDesc: 'Interface language',
    resetting: 'Resetting...',
    restarting: 'Restarting...',
    restartSession: 'Restart session',
    signOut: 'Sign out',
    // Account section
    account: 'Account',
    accountDesc: 'Privacy and data management',
    accountTitle: 'Account',
    privacyPolicy: 'Privacy Policy',
    privacyPolicyDesc: 'How we handle your data',
    requestData: 'Request my data',
    requestDataDesc: 'Request a copy of your personal data',
    requestDataInfo: 'To request a copy of your data, please contact us via the in-app feedback channel or email. We will process your request within 30 days.',
    requestDataInfoTitle: 'Request your data',
    deleteAccount: 'Delete my account',
    deleteAccountDesc: 'Permanently delete account and all data',
    deleting: 'Deleting...',
    deleteConfirmTitle: 'Delete account?',
    deleteConfirmDesc: 'This permanently deletes your account and all training data. This cannot be undone.',
    deleteConfirmWarning: 'All your progress, streaks, XP, and training history will be lost forever.',
    deletePermanently: 'Delete permanently',
    deleteSuccess: 'Account deleted',
    deleteSuccessDesc: 'Your account and all data have been permanently deleted.',
    deleteError: 'Delete failed',
  },

  // Admin
  admin: {
    only: '[ADMIN ONLY]',
    resetStreak: 'Reset streak & daily progress',
    resetConfirmTitle: 'Reset Streak & Daily Progress?',
    resetConfirmDesc: 'This will reset your current streak to 0, today\'s hand counter to 0, and daily completion status.',
    resetWarning: 'This action cannot be undone. Continue?',
    resetSuccess: 'Reset Successful',
    resetSuccessDesc: 'Your streak and daily progress have been reset. Reloading...',
    resetFailed: 'Reset Failed',
  },

  // Landing page
  landing: {
    title: 'Master\nthe\ngame',
    tagline: 'Daily poker hands.',
    tagline2: 'Instant feedback.',
    taglineHighlight: 'Built for low-stake MTTs.',
    ctaLoading: 'Loading...',
    ctaContinue: 'Continue training',
    ctaStart: 'Start learning',
  },

  // Home page (Today tab)
  home: {
    title: 'Hey, let\'s train.',
    subtitle: 'Your streak: 🔥 {streak} days',
    subtitleNoStreak: 'Start your streak today.',
    dailyTraining: 'Daily Training',
    dailyTrainingDesc: '8 preflop + 2 postflop',
    dailyTrainingHint: '~5 min',
    accuracy: 'Accuracy',
    handsPlayed: 'Hands played',
    day: 'day',
    days: 'days',
    last500: 'Last {count} hands',
    nextRank: 'Next',
    maxRank: 'Max rank reached!',
    milestones: {
      unranked: 'Unranked',
      rookie: 'Rookie',
      regular: 'Regular',
      dedicated: 'Dedicated',
      grinder: 'Grinder',
      shark: 'Shark',
      legend: 'Legend',
    },
    accuracyLevel: {
      great: 'Crushing it',
      solid: 'Solid',
      needsWork: 'Keep grinding',
    },
    nextGoal: {
      label: 'Next goal:',
      streak: '{remaining} more days to {target}-day streak',
      hands: '{remaining} more hands to {target} total',
      accuracy: '{remaining}% away from {target}% accuracy',
    },
    tip: 'Tip',
    tips: [
      'A hand that\'s fine on BTN can be a fold UTG.',
      'Suited hands have ~3% more equity than offsuit.',
      'Don\'t defend trash from the blinds just because of the price.',
      'Position > hand strength in most spots.',
      'Fold more from early position. It\'s not weak, it\'s smart.',
      'The SB is the worst seat at the table. Tighten up.',
      'Pocket pairs go up in value with deeper stacks.',
      'On the flop, think about what your range looks like — not just your hand.',
      'Consistency beats intensity. 10 hands a day adds up.',
      'In MTTs, survival matters. Don\'t punt chips on marginal spots.',
    ],
  },

  // Profile
  profile: {
    title: 'Profile',
    loading: 'Loading profile...',
    noData: 'No profile data',
    currentStreak: 'Consecutive Days',
    correctness: 'Correctness',
    lastHands: 'Last {count} hands',
    accuracyDescription: 'Your accuracy on the last 500 hands played',
    trainingSince: 'Training since',
    days: 'days',
    hands: 'hands',
    months: {
      january: 'January',
      february: 'February',
      march: 'March',
      april: 'April',
      may: 'May',
      june: 'June',
      july: 'July',
      august: 'August',
      september: 'September',
      october: 'October',
      november: 'November',
      december: 'December',
    },
  },

  // Learn page
  learn: {
    title: 'Learn',
    searchPlaceholder: 'Search sections...',
    noResults: 'No sections found',
    sections: {
      intro: 'How to use Snapo',
      coreRules: 'Core Rules',
      openRanges: 'Open Ranges',
      threeBetRanges: '3-Bet Ranges',
      callVsOpen: 'Call vs Open',
      callingThreeBets: 'Calling 3-Bets',
      traps: 'Common Traps',
      final: 'Final Note',
    },
    intro: {
      title: 'How to use Snapo',
      notSolver: 'Snapo is not a solver.',
      notCourse: 'Snapo is not a theory course.',
      purpose: 'Snapo trains you to make fast, solid preflop decisions in MTTs.',
      playMeaning: 'Play = repetition and instincts',
      learnMeaning: 'Learn = understanding the simple rules behind decisions',
      whenToUse: 'If a decision surprises you, this is where you come.',
    },
    coreRules: {
      title: 'Core Rules (Snapo Philosophy)',
      positionTitle: 'Position matters',
      positionDesc: 'The earlier you act, the more disciplined you must be.',
      positionUtg: 'UTG plays few, strong hands',
      positionBtn: 'BTN can open wider thanks to position',
      positionSb: 'SB is the hardest seat to play',
      positionNote: 'A hand that is fine on the button can be a clear fold UTG.',
      suitedTitle: 'Suited > Offsuit',
      suitedDesc: 'At equal strength, suited hands are always preferred.',
    },
  },

  // Onboarding
  onboarding: {
    pitch: {
      title: 'Stop guessing preflop.',
      subtitle: '{count} hands a day. Instant feedback. Get better.',
      pill1: 'No charts',
      pill2: 'No theory',
      pill3: 'Just decisions',
      cta: 'Try a hand',
      signIn: 'Already have an account? Sign in',
    },
    demo: {
      progress: 'Try this one',
      signIn: 'Already have an account? Sign in',
    },
    signup: {
      cta: 'That was fun — create an account',
      resultCorrect: 'Nice one.',
      resultIncorrect: 'Tricky, right?',
    },
  },

  // Results
  results: {
    loading: 'Loading...',
    sessionComplete: 'Session complete!',
    score: 'Score',
    yourStreak: 'Consecutive Days',
    bestStreak: 'Best Days',
    reviewAnswers: 'Review your answers',
    continue: 'Continue',
    playAgain: 'Play again',
    resetting: 'Resetting...',
    scoreMessages: {
      perfect: 'Perfect! 🔥',
      great: 'Great job!',
      good: 'Good work!',
      practice: 'Keep practicing!',
      improve: 'Room for improvement',
    },
  },

  // Poker actions
  poker: {
    fold: 'Fold',
    call: 'Call',
    raise: 'Raise',
  },

  // Method (white paper)
  method: {
    pageTitle: 'The Snapo Method',
    bannerTitle: 'The Snapo Method',
    bannerDesc: 'Our values, our rules, our approach to poker training.',
    bannerCta: 'Read more',
  },

  // Languages
  languages: {
    en: 'English',
    es: 'Español',
  },
};

export const en = enTranslations;

// Use a recursive type that allows any string values while maintaining structure
type DeepStringify<T> = T extends string
  ? string
  : T extends Array<infer U>
  ? Array<DeepStringify<U>>
  : T extends object
  ? { [K in keyof T]: DeepStringify<T[K]> }
  : T;

export type Translation = DeepStringify<typeof enTranslations>;
