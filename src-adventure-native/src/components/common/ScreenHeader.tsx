import { useI18n } from '../../i18n.tsx';
import type { ReactElement } from 'react';

interface ScreenHeaderProps {
  title: string;
  subtitle: string;
  onBack: () => void;
  rightSlot?: ReactElement;
}

export function ScreenHeader({
  title,
  subtitle,
  onBack,
  rightSlot,
}: ScreenHeaderProps): ReactElement {
  const { t } = useI18n();
  return (
    <header className="screen-header">
      <div className="screen-header-left">
        <button
          type="button"
          className="fantasy-btn fantasy-btn--ghost"
          onClick={onBack}
        >
          {t('← Menu')}
        </button>
        <div>
          <h1 className="screen-title">{title}</h1>
          <p className="screen-subtitle">{subtitle}</p>
        </div>
      </div>
      {rightSlot}
    </header>
  );
}
