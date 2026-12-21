import { OfflinePack } from '../components/common/OfflinePack.tsx';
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

      <OfflinePack />
      <div className="settings-grid">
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
      <div className="fantasy-panel setting-row" style={{ marginTop: '1.25rem' }}>
        <div>
          <strong>{language === 'vi' ? 'Reset toàn bộ tiến trình' : 'Reset all progress'}</strong>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            {language === 'vi' ? 'Xóa dữ liệu game trên trình duyệt này: thẻ, bộ bài, tiền và tiến trình tân thủ. Không thể hoàn tác.' : 'Erase game data on this browser: cards, decks, currency and starter progress. This cannot be undone.'}
          </div>
        </div>
        <button type="button" className="fantasy-btn fantasy-btn--ghost" onClick={() => {
          const message = language === 'vi'
            ? 'Reset toàn bộ dữ liệu game trên trình duyệt này? Thao tác không thể hoàn tác.'
            : 'Reset all game data in this browser? This cannot be undone.';
          if (!window.confirm(message)) return;
          const confirmation = window.prompt(language === 'vi' ? 'Nhập RESET để xác nhận:' : 'Type RESET to confirm:');
          if (confirmation !== 'RESET') return;
          try {
            // Clear every save key owned by this game, including legacy/future
            // inventory keys that may not be known to this reset screen yet.
            for (const storage of [window.localStorage, window.sessionStorage]) {
              const gameKeys: string[] = [];
              for (let index = 0; index < storage.length; index += 1) {
                const key = storage.key(index);
                if (key && (key.startsWith('eternal_deck_') || key.startsWith('big-world-4-') || key.startsWith('bw4-'))) {
                  gameKeys.push(key);
                }
              }
              gameKeys.forEach((key) => storage.removeItem(key));
            }
            // Bypass cached page resources after clearing the save.
            const url = new URL(window.location.href);
            url.searchParams.set('reset', String(Date.now()));
            window.location.replace(url.toString());
          } catch {
            window.alert(language === 'vi' ? 'Không thể xóa dữ liệu trình duyệt.' : 'Unable to clear browser data.');
          }
        }}>
          {language === 'vi' ? 'Reset tài khoản' : 'Reset account'}
        </button>
      </div>
    </section>
  );
}
