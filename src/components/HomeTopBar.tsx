import { Link } from 'react-router-dom';
import { SettingsSheet } from './SettingsSheet';
import { useAuth } from '@/contexts/AuthContext';

const HomeTopBar = () => {
  const { user } = useAuth();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <div
        className="relative border-b"
        style={{
          background:
            'linear-gradient(165deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.04) 100%)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderColor: 'rgba(255,255,255,0.08)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        }}
      >
        {/* Bottom refraction edge */}
        <div
          className="absolute bottom-0 left-[10%] right-[10%] h-[1px] pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
          }}
        />

        <div className="flex items-center justify-between h-12 px-4">
          {/* Logo */}
          <Link
            to={user ? '/home' : '/'}
            className="flex items-center"
          >
            <span className="text-xl font-extrabold tracking-tight arcade-text text-gradient-gold">
              SNAPO
            </span>
          </Link>

          {/* Settings */}
          <SettingsSheet />
        </div>
      </div>
    </header>
  );
};

export default HomeTopBar;
