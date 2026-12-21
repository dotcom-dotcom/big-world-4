import { useEffect, useState } from 'react';
import { useI18n } from '../../i18n.tsx';

type PackMessage = { type: 'status' | 'progress' | 'done' | 'error'; ready?: boolean; done?: number; total?: number };
async function requestPack(type: 'OFFLINE_STATUS' | 'DOWNLOAD_OFFLINE', onMessage: (message: PackMessage) => void) {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) throw new Error('unsupported');
  await navigator.serviceWorker.register('/sw.js');
  const registration = await navigator.serviceWorker.ready;
  const channel = new MessageChannel();
  channel.port1.onmessage = (event: MessageEvent<PackMessage>) => {
    onMessage(event.data);
    if (event.data.type !== 'progress') channel.port1.close();
  };
  registration.active?.postMessage({ type }, [channel.port2]);
}
export function OfflinePack() {
  const { language } = useI18n();
  const vi = language === 'vi';
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);
  useEffect(() => {
    let mounted = true;
    requestPack('OFFLINE_STATUS', m => { if (mounted && m.type === 'status') setReady(!!m.ready); }).catch(() => {});
    return () => { mounted = false; };
  }, []);
  const download = async () => {
    setBusy(true); setError(false); setProgress(0);
    try {
      await requestPack('DOWNLOAD_OFFLINE', m => {
        if (m.type === 'progress') setProgress(m.total ? Math.round(100 * (m.done ?? 0) / m.total) : 0);
        if (m.type === 'done') { setReady(true); setBusy(false); setProgress(100); }
        if (m.type === 'error') { setError(true); setBusy(false); }
      });
    } catch { setError(true); setBusy(false); }
  };
  return <div className="fantasy-panel setting-row" style={{ marginTop: '1.25rem', flexWrap: 'wrap' }}>
    <div>
      <strong>{vi ? 'Chơi ngoại tuyến' : 'Offline play'}</strong>
      <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
        {vi ? 'Tải tài nguyên game khi có mạng để chơi phiêu lưu, xem thẻ và bộ bài khi mất mạng. Đấu trực tuyến vẫn cần mạng.' : 'Download game assets while online to play adventure and access cards and decks offline. Online battles still require internet.'}
      </div>
      {ready && <div>{vi ? 'Đã có gói offline trên thiết bị.' : 'Offline pack is available on this device.'}</div>}
      {error && <div role="alert">{vi ? 'Tải thất bại. Kiểm tra mạng, dung lượng trống rồi thử lại.' : 'Download failed. Check connection and free space, then retry.'}</div>}
      {busy && <div role="status"><progress value={progress} max={100} /> {progress}%</div>}
    </div>
    <button type="button" className="fantasy-btn fantasy-btn--primary" disabled={busy} onClick={download}>
      {busy ? (vi ? 'Đang tải…' : 'Downloading…') : ready ? (vi ? 'Cập nhật gói offline' : 'Update offline pack') : (vi ? 'Tải dữ liệu offline' : 'Download offline pack')}
    </button>
  </div>;
}

export function AutoOfflinePack() {
  const { language } = useI18n();
  const vi = language === 'vi';
  const [progress, setProgress] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    let running = false;
    const prepare = async () => {
      if (running || !navigator.onLine) return;
      running = true;
      try {
        await requestPack('OFFLINE_STATUS', status => {
          if (!alive) return;
          if (status.ready) { running = false; return; }
          setFailed(false); setProgress(0);
          requestPack('DOWNLOAD_OFFLINE', m => {
            if (!alive) return;
            if (m.type === 'progress') setProgress(m.total ? Math.round(100 * (m.done ?? 0) / m.total) : 0);
            if (m.type === 'done') { setProgress(null); running = false; }
            if (m.type === 'error') { setProgress(null); setFailed(true); running = false; }
          }).catch(() => { if (alive) { setProgress(null); setFailed(true); } running = false; });
        });
      } catch { running = false; }
    };
    void prepare();
    window.addEventListener('online', prepare);
    return () => { alive = false; window.removeEventListener('online', prepare); };
  }, []);
  if (progress === null && !failed) return null;
  return <div role="status" style={{ position: 'fixed', bottom: 12, left: 12, zIndex: 1000, padding: '10px 14px', background: '#211b30', color: '#fff', borderRadius: 10, maxWidth: '90vw' }}>
    {failed ? (vi ? 'Chưa tải được dữ liệu offline. Thử lại trong Cài đặt.' : 'Offline download failed. Retry in Settings.') : (vi ? 'Đang tải dữ liệu chơi offline' : 'Preparing offline play') + ' · ' + progress + '%'}
    {progress !== null && <progress value={progress} max={100} style={{ display: 'block', width: '100%' }} />}
  </div>;
}
