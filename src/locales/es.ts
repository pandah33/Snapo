/**
 * Spanish translations
 * All user-facing text in Spanish
 */

import { Translation } from './en';

export const es: Translation = {
  // Common
  loading: 'Cargando...',
  error: 'Error',
  retry: 'Reintentar',
  back: 'Atrás',
  cancel: 'Cancelar',
  confirm: 'Confirmar',

  // Auth
  auth: {
    loginTitle: 'Iniciar sesión en Snapo',
    signupTitle: 'Crea tu cuenta',
    emailLabel: 'Correo electrónico',
    passwordLabel: 'Contraseña',
    loginButton: 'Iniciar sesión',
    signupButton: 'Crear cuenta',
    switchToSignup: '¿No tienes cuenta?',
    switchToLogin: '¿Ya tienes cuenta?',
    signupLink: 'Regístrate',
    loginLink: 'Inicia sesión',
    submitting: 'Por favor espera...',
    termsPrefix: 'Acepto los',
    termsLink: 'Términos y Condiciones',
    and: 'y la',
    privacyLink: 'Política de Privacidad',
    termsRequired: 'Términos requeridos',
    termsRequiredDesc: 'Por favor acepta los Términos y Condiciones y la Política de Privacidad para crear una cuenta.',
    invalidEmail: 'Correo inválido',
    invalidEmailDesc: 'Por favor ingresa un correo electrónico válido',
    invalidPassword: 'Contraseña inválida',
    invalidPasswordDesc: 'La contraseña debe tener al menos 6 caracteres',
    existingAccount: 'La cuenta ya existe',
    existingAccountDesc: 'Este correo ya está registrado. Intenta iniciar sesión.',
    accountCreated: '¡Cuenta creada!',
    accountCreatedDesc: 'Has iniciado sesión.',
    accountCreatedVerify: 'Cuenta creada',
    accountCreatedVerifyDesc: 'Revisa tu correo para confirmar, luego inicia sesión.',
    loginFailed: 'Error al iniciar sesión',
    loginFailedDesc: 'Credenciales inválidas o la cuenta no existe. Intenta registrarte.',
    welcomeBack: '¡Bienvenido de nuevo!',
    welcomeBackDesc: 'Has iniciado sesión.',
  },

  // Header navigation (legacy)
  header: {
    profile: 'Perfil',
    learn: 'Aprender',
    train: 'Entrenar',
    postflop: 'Postflop',
    feedback: 'Comentarios',
    today: 'Hoy',
    range: 'Rangos',
  },

  // Bottom navigation
  nav: {
    home: 'Inicio',
    ranges: 'Rangos',
    history: 'Historial',
    method: 'Método',
    profile: 'Perfil',
  },

  // History page
  history: {
    title: 'Historial',
    all: 'Todas',
    mistakes: 'Errores',
    played: 'Jugadas',
    accuracy: 'Precisión',
    noHands: 'Aún no has jugado manos',
    noHandsDesc: 'Comienza tu entrenamiento diario para ver tu historial aquí.',
    noMistakes: 'Sin errores aún',
    noMistakesDesc: '¡Sigue así!',
    startTraining: 'Comenzar Entrenamiento',
    loadMore: 'Cargar más',
    today: 'Hoy',
    yesterday: 'Ayer',
  },

  // Play
  play: {
    loading: 'Cargando...',
    loadError: 'No se pueden cargar las manos',
    validateError: 'No se puede validar tu respuesta',
    validateErrorRetry: 'No se puede validar tu respuesta. Por favor, intenta de nuevo.',
  },

  // Settings
  settings: {
    title: 'Configuración',
    sound: 'Sonido',
    soundDesc: 'Efectos de sonido del juego',
    language: 'Idioma',
    languageDesc: 'Idioma de la interfaz',
    resetting: 'Reiniciando...',
    restarting: 'Reiniciando...',
    restartSession: 'Reiniciar sesión',
    signOut: 'Cerrar sesión',
    // Account section
    account: 'Cuenta',
    accountDesc: 'Privacidad y gestión de datos',
    accountTitle: 'Cuenta',
    privacyPolicy: 'Política de Privacidad',
    privacyPolicyDesc: 'Cómo manejamos tus datos',
    requestData: 'Solicitar mis datos',
    requestDataDesc: 'Solicitar una copia de tus datos personales',
    requestDataInfo: 'Para solicitar una copia de tus datos, contáctanos a través del canal de comentarios en la app o por correo electrónico. Procesaremos tu solicitud en un plazo de 30 días.',
    requestDataInfoTitle: 'Solicita tus datos',
    deleteAccount: 'Eliminar mi cuenta',
    deleteAccountDesc: 'Eliminar permanentemente la cuenta y todos los datos',
    deleting: 'Eliminando...',
    deleteConfirmTitle: '¿Eliminar cuenta?',
    deleteConfirmDesc: 'Esto elimina permanentemente tu cuenta y todos los datos de entrenamiento. No se puede deshacer.',
    deleteConfirmWarning: 'Todo tu progreso, rachas, XP e historial de entrenamiento se perderán para siempre.',
    deletePermanently: 'Eliminar permanentemente',
    deleteSuccess: 'Cuenta eliminada',
    deleteSuccessDesc: 'Tu cuenta y todos los datos han sido eliminados permanentemente.',
    deleteError: 'Error al eliminar',
  },

  // Admin
  admin: {
    only: '[SOLO ADMIN]',
    resetStreak: 'Reiniciar racha y progreso diario',
    resetConfirmTitle: '¿Reiniciar racha y progreso diario?',
    resetConfirmDesc: 'Esto reiniciará tu racha actual a 0, el contador de manos de hoy a 0 y el estado de completado diario.',
    resetWarning: 'Esta acción no se puede deshacer. ¿Continuar?',
    resetSuccess: 'Reinicio exitoso',
    resetSuccessDesc: 'Tu racha y progreso diario han sido reiniciados. Recargando...',
    resetFailed: 'Reinicio fallido',
  },

  // Landing page
  landing: {
    title: 'Domina\nel\njuego',
    tagline: 'Manos de poker diarias.',
    tagline2: 'Feedback instantáneo.',
    taglineHighlight: 'Hecho para MTTs de bajo buy-in.',
    ctaLoading: 'Cargando...',
    ctaContinue: 'Continuar entrenamiento',
    ctaStart: 'Empezar a aprender',
  },

  // Home page (Today tab)
  home: {
    title: 'Hola, a entrenar.',
    subtitle: 'Tu racha: 🔥 {streak} días',
    subtitleNoStreak: 'Empieza tu racha hoy.',
    dailyTraining: 'Entrenamiento Diario',
    dailyTrainingDesc: '8 preflop + 2 postflop',
    dailyTrainingHint: '~5 min',
    accuracy: 'Precisión',
    handsPlayed: 'Manos jugadas',
    day: 'día',
    days: 'días',
    last500: 'Últimas {count} manos',
    nextRank: 'Siguiente',
    maxRank: 'Rango máximo alcanzado!',
    milestones: {
      unranked: 'Sin rango',
      rookie: 'Novato',
      regular: 'Regular',
      dedicated: 'Dedicado',
      grinder: 'Grinder',
      shark: 'Tiburón',
      legend: 'Leyenda',
    },
    accuracyLevel: {
      great: 'Arrasando',
      solid: 'Sólido',
      needsWork: 'Sigue practicando',
    },
    nextGoal: {
      label: 'Próxima meta:',
      streak: '{remaining} días más para racha de {target} días',
      hands: '{remaining} manos más para {target} en total',
      accuracy: '{remaining}% para alcanzar {target}% de precisión',
    },
    tip: 'Consejo',
    tips: [
      'Una mano que está bien en BTN puede ser fold en UTG.',
      'Las manos suited tienen ~3% más equidad que offsuit.',
      'No defiendas basura de las ciegas solo por el precio.',
      'Posición > fuerza de mano en la mayoría de spots.',
      'Foldea más desde early position. No es debilidad, es inteligencia.',
      'SB es el peor asiento de la mesa. Juega más tight.',
      'Las pocket pairs suben de valor con stacks más profundos.',
      'En el flop, piensa en cómo se ve tu rango — no solo tu mano.',
      'La consistencia gana a la intensidad. 10 manos al día suman.',
      'En MTTs, sobrevivir importa. No pierdas fichas en spots marginales.',
    ],
  },

  // Profile
  profile: {
    title: 'Perfil',
    loading: 'Cargando perfil...',
    noData: 'Sin datos de perfil',
    currentStreak: 'Días Consecutivos',
    correctness: 'Precisión',
    lastHands: 'Últimas {count} manos',
    accuracyDescription: 'Tu precisión en las últimas 500 manos jugadas',
    trainingSince: 'Entrenando desde',
    days: 'días',
    hands: 'manos',
    months: {
      january: 'Enero',
      february: 'Febrero',
      march: 'Marzo',
      april: 'Abril',
      may: 'Mayo',
      june: 'Junio',
      july: 'Julio',
      august: 'Agosto',
      september: 'Septiembre',
      october: 'Octubre',
      november: 'Noviembre',
      december: 'Diciembre',
    },
  },

  // Learn page
  learn: {
    title: 'Aprender',
    searchPlaceholder: 'Buscar secciones...',
    noResults: 'No se encontraron secciones',
    sections: {
      intro: 'Cómo usar Snapo',
      coreRules: 'Reglas Básicas',
      openRanges: 'Rangos de Apertura',
      threeBetRanges: 'Rangos de 3-Bet',
      callVsOpen: 'Igualar vs Apertura',
      callingThreeBets: 'Igualar 3-Bets',
      traps: 'Trampas Comunes',
      final: 'Nota Final',
    },
    intro: {
      title: 'Cómo usar Snapo',
      notSolver: 'Snapo no es un solver.',
      notCourse: 'Snapo no es un curso de teoría.',
      purpose: 'Snapo te entrena para tomar decisiones preflop rápidas y sólidas en MTTs.',
      playMeaning: 'Jugar = repetición e instintos',
      learnMeaning: 'Aprender = entender las reglas simples detrás de las decisiones',
      whenToUse: 'Si una decisión te sorprende, aquí es donde vienes.',
    },
    coreRules: {
      title: 'Reglas Básicas (Filosofía Snapo)',
      positionTitle: 'La posición importa',
      positionDesc: 'Cuanto antes actúes, más disciplinado debes ser.',
      positionUtg: 'UTG juega pocas manos fuertes',
      positionBtn: 'BTN puede abrir más amplio gracias a la posición',
      positionSb: 'SB es el asiento más difícil de jugar',
      positionNote: 'Una mano que está bien en el botón puede ser un fold claro en UTG.',
      suitedTitle: 'Suited > Offsuit',
      suitedDesc: 'Con igual fuerza, las manos suited siempre son preferidas.',
    },
  },

  // Onboarding
  onboarding: {
    pitch: {
      title: 'Deja de adivinar preflop.',
      subtitle: '{count} manos al día. Feedback instantáneo. Mejora.',
      pill1: 'Sin gráficos',
      pill2: 'Sin teoría',
      pill3: 'Solo decisiones',
      cta: 'Prueba una mano',
      signIn: '¿Ya tienes cuenta? Inicia sesión',
    },
    demo: {
      progress: 'Prueba esta',
      signIn: '¿Ya tienes cuenta? Inicia sesión',
    },
    signup: {
      cta: 'Estuvo bien — crea una cuenta',
      resultCorrect: 'Bien jugado.',
      resultIncorrect: 'Difícil, ¿no?',
    },
  },

  // Results
  results: {
    loading: 'Cargando...',
    sessionComplete: '¡Sesión completada!',
    score: 'Puntuación',
    yourStreak: 'Días Consecutivos',
    bestStreak: 'Mejores Días',
    reviewAnswers: 'Revisa tus respuestas',
    continue: 'Continuar',
    playAgain: 'Jugar de nuevo',
    resetting: 'Reiniciando...',
    scoreMessages: {
      perfect: '¡Perfecto! 🔥',
      great: '¡Buen trabajo!',
      good: '¡Bien hecho!',
      practice: '¡Sigue practicando!',
      improve: 'Hay margen de mejora',
    },
  },

  // Poker actions
  poker: {
    fold: 'Retirarse',
    call: 'Igualar',
    raise: 'Subir',
  },

  // Method (white paper)
  method: {
    pageTitle: 'The Snapo Method',
    bannerTitle: 'The Snapo Method',
    bannerDesc: 'Nuestros valores, nuestras reglas, nuestro enfoque del poker.',
    bannerCta: 'Leer más',
  },

  // Languages
  languages: {
    en: 'English',
    es: 'Español',
  },
};
