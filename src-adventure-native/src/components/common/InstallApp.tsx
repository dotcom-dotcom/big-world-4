import { useEffect, useState } from 'react';
import { useI18n } from '../../i18n.tsx';

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
export function InstallApp() {
  const { language } = useI18n();
  const vi = language === 'vi';
  const [event, setEvent] = useState<InstallEvent | null>(null);
  const [help, setHelp] = useState(false);
  const [installed, setInstalled] = useState(() => window.matchMedia('(display-mode: standalone)').matches || !!(navigator as Navigator & { standalone?: boolean }).standalone);
  useEffect(() => {
    const ready = (e: Event) => { e.preventDefault(); setEvent(e as InstallEvent); };
    const done = () => { setInstalled(true); setEvent(null); setHelp(false); };
    window.addEventListener('beforeinstallprompt', ready);
    window.addEventListener('appinstalled', done);
    if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('/sw.js').catch(() => {});
    return () => { window.removeEventListener('beforeinstallprompt', ready); window.removeEventListener('appinstalled', done); };
  }, []);
  if (installed) return null;
  const install = async () => {
    if (!event) { setHelp(true); return; }
    try { await event.prompt(); await event.userChoice; } catch { setHelp(true); }
    setEvent(null);
  };
  return <div className="install-app">
    <button type="button" className="fantasy-btn" onClick={install}>↓ {vi ? 'Cài đặt ứng dụng' : 'Install app'}</button>
    {help && <div className="install-app__help" role="dialog" aria-label={vi ? 'Hướng dẫn cài đặt' : 'Install instructions'}>
      <strong>{vi ? 'Cài game lên thiết bị' : 'Install the game'}</strong>
      <p>{vi ? 'Android / Chrome: mở menu ⋮ → Cài đặt ứng dụng hoặc Thêm vào màn hình chính. iPhone / Safari: Chia sẻ → Thêm vào Màn hình chính. Máy tính: chọn biểu tượng cài đặt trên thanh địa chỉ (nếu trình duyệt hỗ trợ). Để chơi offline, vào Cài đặt và tải gói dữ liệu trước.' : 'Android / Chrome: menu ⋮ → Install app or Add to Home screen. iPhone / Safari: Share → Add to Home Screen. On desktop, use the install icon in the address bar if supported. To play offline, first download the offline pack in Settings.'}</p>
      <button type="button" className="fantasy-btn" onClick={() => setHelp(false)}>{vi ? 'Đóng' : 'Close'}</button>
    </div>}
  </div>;
}
