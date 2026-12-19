import { useI18n } from '../i18n.tsx';
import type { ReactElement } from 'react';
import { ScreenHeader } from '../components/common/ScreenHeader.tsx';
import { DEFAULT_SETTINGS } from '../engine/settingsStorage.ts';
import type { GameSettings } from '../types/settings.ts';

interface SettingsScreenProps {
  settings: GameSettings;
  onChange: (next: GameSettings) => void;
  onBack: () => void;
}

export function SettingsScreen({
  settings,
  onChange,
  onBack,
}: SettingsScreenProps): ReactElement {
  const { t, language, setLanguage } = useI18n();
  return (
    <section>
      <ScreenHeader
        title={t('Settings')}
        subtitle={t('Preferences are saved locally on this device')}
        onBack={onBack}
        rightSlot={
          <button
            type="button"
            className="fantasy-btn fantasy-btn--ghost"
            onClick={() => onChange(DEFAULT_SETTINGS)}
          >
            {t('Restore Defaults')}
          </button>
        }
      />

      <div className="settings-grid">
        <div className="fantasy-panel realm-settings">
          <h2>{t('Animated background')}</h2>
          <p>{t('Choose a landscape for the game')}</p>
          <div className="realm-options">
            {([
              ['mountains', 'Mountains and river', '/realm-landscape.svg'],
              ['forest', 'Forest', '/realm-forest.svg'],
              ['ocean', 'Ocean', '/realm-ocean.svg'],
              ['off', 'No landscape', ''],
            ] as const).map(([id, label, image]) => (
              <button type="button" key={id} className={'realm-option ' + (settings.background === id ? 'is-selected' : '')}
                aria-pressed={settings.background === id} onClick={() => onChange({ ...settings, background: id })}>
                <span className="realm-preview" style={image ? { backgroundImage: 'url(' + image + ')' } : undefined} />
                <strong>{t(label)}</strong>{settings.background === id && <span className="realm-check" aria-hidden="true">✓</span>}
              </button>
            ))}
          </div>
        </div>
        <div className="fantasy-panel setting-row">
          <div><strong>{t('Language')}</strong><div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{t('Apply language across the game')}</div></div>
          <div className="settings-language-choice">
            <button type="button" className={language === 'vi' ? 'fantasy-btn fantasy-btn--primary' : 'fantasy-btn fantasy-btn--ghost'} aria-pressed={language === 'vi'} onClick={() => setLanguage('vi')}>VI · Tiếng Việt</button>
            <button type="button" className={language === 'en' ? 'fantasy-btn fantasy-btn--primary' : 'fantasy-btn fantasy-btn--ghost'} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN · English</button>
          </div>
        </div>
        <div className="fantasy-panel setting-row">
          <div>
            <strong>{t('Music Volume')}</strong>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {settings.musicVolume}%
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={settings.musicVolume}
            onChange={(e) =>
              onChange({ ...settings, musicVolume: Number(e.target.value) })
            }
            aria-label={t('Music Volume')}
          />
        </div>

        <div className="fantasy-panel setting-row">
          <div>
            <strong>{t('Sound Effects Volume')}</strong>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {settings.sfxVolume}%
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={settings.sfxVolume}
            onChange={(e) =>
              onChange({ ...settings, sfxVolume: Number(e.target.value) })
            }
            aria-label={t('Sound Effects Volume')}
          />
        </div>

        <div className="fantasy-panel setting-row">
          <div>
            <strong>{t('Animation Speed')}</strong>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {t('Choose combat & card transition pace')}
            </div>
          </div>
          <select
            className="fantasy-select"
            value={settings.animationSpeed}
            onChange={(e) =>
              onChange({
                ...settings,
                animationSpeed: e.target.value === 'fast' ? 'fast' : 'normal',
              })
            }
            aria-label={t('Animation Speed')}
          >
            <option value="normal">{t('Normal')}</option>
            <option value="fast">{t('Fast')}</option>
          </select>
        </div>

        <div className="fantasy-panel setting-row">
          <div>
            <strong>{t('Reduced Motion')}</strong>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {t('Minimize hover and transition effects')}
            </div>
          </div>
          <input
            type="checkbox"
            checked={settings.reducedMotion}
            onChange={(e) =>
              onChange({ ...settings, reducedMotion: e.target.checked })
            }
            aria-label={t('Reduced Motion')}
          />
        </div>

        <div className="fantasy-panel setting-row">
          <div>
            <strong>{t('Keyboard Shortcuts')}</strong>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {t('Show keybind hints on PC')}
            </div>
          </div>
          <input
            type="checkbox"
            checked={settings.showKeyboardHints}
            onChange={(e) =>
              onChange({ ...settings, showKeyboardHints: e.target.checked })
            }
            aria-label={t('Keyboard Shortcuts')}
          />
        </div>
      </div>
    </section>
  );
}
