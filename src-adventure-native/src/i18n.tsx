import { createContext, useContext, useEffect, useMemo, useState, type ReactElement, type ReactNode } from 'react';

export type Language = 'vi' | 'en';

const VI: Record<string,string> = {
  'Settings':'Cài đặt','Preferences are saved locally on this device':'Tùy chọn được lưu trên thiết bị này',
  'Restore Defaults':'Khôi phục mặc định','Music Volume':'Âm lượng nhạc','Sound Effects Volume':'Âm lượng hiệu ứng',
  'Animation Speed':'Tốc độ hoạt ảnh','Choose combat & card transition pace':'Chọn tốc độ chiến đấu và chuyển cảnh thẻ',
  'Normal':'Bình thường','Fast':'Nhanh','Reduced Motion':'Giảm chuyển động','Minimize hover and transition effects':'Giảm hiệu ứng di chuột và chuyển cảnh',
  'Keyboard Shortcuts':'Phím tắt','Show keybind hints on PC':'Hiển thị gợi ý phím tắt trên máy tính',
  'Language':'Ngôn ngữ','English':'Tiếng Anh','Vietnamese':'Tiếng Việt','Apply language across the game':'Áp dụng ngôn ngữ cho toàn bộ trò chơi',
  '← Menu':'← Menu','Cartoon Fantasy Card RPG':'Game thẻ bài nhập vai Fantasy',
  'Master the seven primal elements, forge a deck of up to 29 cards, and challenge the Whispering Emberwood in tactical turn-based card battles.':'Làm chủ bảy nguyên tố, xây dựng bộ bài tối đa 29 lá và chinh phục Rừng Tro Thì Thầm trong những trận đấu chiến thuật theo lượt.',
  'Unique Sample Cards':'Thẻ bài độc nhất','Total Copies Owned':'Tổng số thẻ sở hữu','7 Elements':'7 Nguyên tố','5 Rarity Tiers':'5 cấp độ hiếm',
  'Main Menu':'Menu chính','Adventure':'Phiêu lưu','Collection':'Bộ sưu tập','Deck Builder':'Xây dựng bộ bài',
  'The Gilded Exchange':'Thương hội Hoàng Kim','Arena':'Đấu trường','Audio, animation pace & controls':'Âm thanh, tốc độ hoạt ảnh và điều khiển',
  'Embark on the Whispering Emberwood campaign':'Bắt đầu hành trình tại Rừng Tro Thì Thầm',
  'Browse elemental cards, rarities & lore':'Khám phá thẻ nguyên tố, độ hiếm và cốt truyện',
  'Forge a deck of up to 29 cards':'Rèn bộ bài tối đa 29 lá','Trade earned coins for recruitment resources':'Đổi xu lấy tài nguyên chiêu mộ',
  'Ranked duels & seasonal trials':'Đấu xếp hạng và thử thách mùa','Online':'Trực tuyến','Shop':'Cửa hàng',
  'Menu':'Menu','Adventure Mode':'Chế độ Phiêu lưu','Act I: Whispering Emberwood':'Hồi I: Rừng Tro Thì Thầm',
  'New Run':'Chơi lượt mới','Choose a glowing node to continue. The boss waits at the top.':'Chọn một điểm sáng để tiếp tục. Trùm cuối đang chờ ở phía trên.',
  'You rest by a quiet campfire and recover':'Bạn nghỉ bên đống lửa yên tĩnh và hồi phục',
  'This kind of node is not playable yet in this build, so you pass through unharmed.':'Loại điểm này chưa thể chơi trong phiên bản hiện tại, bạn đi qua an toàn.',
  'Rest and continue':'Nghỉ ngơi và tiếp tục','Continue':'Tiếp tục','Act I conquered!':'Đã chinh phục Hồi I!',
  'Your run has ended':'Hành trình đã kết thúc','Start a new run':'Bắt đầu lượt mới','Main menu':'Menu chính',
  'You defeated the boss with':'Bạn đã đánh bại trùm với','HP left.':'HP còn lại.','You fell after clearing':'Bạn đã gục ngã sau khi vượt qua',
  'Eternal Vault':'Kho báu Vĩnh Hằng','5-Rarity Art Showcase':'Trưng bày 5 cấp độ hiếm','All Cards':'Tất cả thẻ','Search relic name, effect, or element...':'Tìm tên thẻ, hiệu ứng hoặc nguyên tố...',
  'Search cards':'Tìm thẻ bài','All Types':'Tất cả loại','Attack':'Tấn công','Skill':'Kỹ năng','Power':'Nội tại','Spell':'Phép thuật',
  'Sort cards':'Sắp xếp thẻ','Sort: Rarity':'Sắp xếp: Độ hiếm','Sort: Energy Cost':'Sắp xếp: Năng lượng','Sort: Element':'Sắp xếp: Nguyên tố','Sort: Name':'Sắp xếp: Tên',
  'All Elements':'Tất cả nguyên tố','All Rarities':'Tất cả độ hiếm','Filter by element':'Lọc theo nguyên tố','Filter by rarity':'Lọc theo độ hiếm',
  'No matching relics':'Không tìm thấy thẻ phù hợp','Try clearing your search query or switching to All Cards.':'Hãy xóa nội dung tìm kiếm hoặc chọn Tất cả thẻ.',
  'Common':'Thường','Rare':'Hiếm','Epic':'Sử thi','Legendary':'Huyền thoại','Mythic':'Thần thoại',
  'Fire':'Lửa','Water':'Nước','Nature':'Thiên nhiên','Lightning':'Sét','Earth':'Đất','Light':'Ánh sáng','Dark':'Bóng tối',
  'Card Effect':'Hiệu ứng thẻ','Inspect card ↗':'Xem chi tiết ↗','UNOWNED':'Chưa sở hữu',
  'Deck Forge':'Lò rèn bộ bài','Build any deck from 1 to 29 cards':'Xây dựng bộ bài từ 1 đến 29 lá','owned copies':'lá đang sở hữu',
  'New Deck':'Bộ bài mới','YOUR ARMORY':'KHO VŨ KHÍ','Saved Decks':'Bộ bài đã lưu','No decks forged yet':'Chưa có bộ bài nào',
  'Create your first deck to begin.':'Tạo bộ bài đầu tiên để bắt đầu.','Forge First Deck':'Rèn bộ bài đầu tiên','Delete Deck':'Xóa bộ bài',
  'Forge your first deck':'Rèn bộ bài đầu tiên','Choose any number of cards up to 29 from your owned collection.':'Chọn tối đa 29 lá từ bộ sưu tập của bạn.',
  'Create Deck':'Tạo bộ bài','DECK NAME':'TÊN BỘ BÀI','Copy limits: Common/Rare 3 · Epic 2 · Legendary/Mythic 1':'Giới hạn bản sao: Thường/Hiếm 3 · Sử thi 2 · Huyền thoại/Thần thoại 1',
  'READY TO PLAY':'SẴN SÀNG CHIẾN ĐẤU','slots remaining':'ô còn trống','Save Deck':'Lưu bộ bài','Save Draft':'Lưu bản nháp',
  'Cards in Deck':'Thẻ trong bộ bài','Your deck is empty. Add cards below.':'Bộ bài đang trống. Hãy thêm thẻ bên dưới.',
  'Owned Cards':'Thẻ đang sở hữu','Choose from cards you have collected.':'Chọn từ các thẻ bạn đã thu thập.','available':'có thể dùng',
  'Owned':'Sở hữu','In deck':'Trong bộ bài','All Types':'Tất cả loại',
  'The Gilded Exchange':'Thương hội Hoàng Kim','Trade resources and call new relics from beyond the veil':'Trao đổi tài nguyên và chiêu mộ thẻ bài mới',
  'Ember Coins':'Xu Lửa','Recruitment Tickets':'Vé chiêu mộ','Summoning Crystals':'Tinh thể triệu hồi','Card Shards':'Mảnh thẻ','Equipment Pieces':'Trang bị',
  'Cửa hàng':'Shop','Khu chiêu mộ':'Recruitment','Tất cả':'All','All wares':'Tất cả vật phẩm','Materials':'Nguyên liệu',
  'SOLD OUT':'HẾT HÀNG','LEFT':'CÒN LẠI','Sold Out':'Hết hàng','Purchase':'Mua','Not Enough':'Không đủ tiền',
  "Trade wisely, traveller.":"Hãy giao dịch khôn ngoan, lữ khách.","Useful supplies, sealed relic chests and recruitment materials. Stock refreshes daily.":"Vật phẩm hữu ích, rương di vật và nguyên liệu chiêu mộ. Hàng được làm mới mỗi ngày.",
  "Fate favours the bold.":"Vận mệnh ưu ái người dũng cảm.","Choose a recruitment gate and discover cards for your collection.":"Chọn cổng chiêu mộ để khám phá những lá bài mới.",
  'Chiêu mộ thường':'Standard Recruitment','Chiêu mộ cao cấp':'Premium Recruitment','Chiêu mộ giới hạn':'Limited Recruitment',
  'Event Recruitment':'Chiêu mộ sự kiện','Exclusive cards will only appear here during special events. This gate is reserved for future limited banners.':'Thẻ độc quyền chỉ xuất hiện tại đây trong các sự kiện đặc biệt. Cổng này dành cho banner giới hạn trong tương lai.',
  'COMING SOON':'SẮP RA MẮT','Standard Recruitment':'Chiêu mộ thường','Premium Recruitment':'Chiêu mộ cao cấp',
  'A balanced pool of the current catalogue. Spend Recruitment Tickets to summon.':'Bể thẻ cân bằng từ danh mục hiện tại. Dùng Vé chiêu mộ để triệu hồi.',
  'A higher chance of rare and powerful cards. Spend Summoning Crystals to summon.':'Tăng cơ hội nhận thẻ hiếm và mạnh. Dùng Tinh thể triệu hồi.',
  'Summon ×1':'Triệu hồi ×1','Summon ×10':'Triệu hồi ×10','Fate is choosing…':'Vận mệnh đang lựa chọn…',
  'Your cards are crossing the veil.':'Những lá bài đang băng qua màn sương.','Your recruited cards':'Thẻ vừa chiêu mộ',
  'Summoning…':'Đang triệu hồi…','SKIP':'BỎ QUA','CLAIM REWARDS':'NHẬN PHẦN THƯỞNG',
  'Recruitment is a local prototype. Summoned card IDs and quantities are saved in this browser; pity carry-over, event pools and server/account sync will be implemented in a later phase.':'Chiêu mộ hiện là bản thử nghiệm lưu trên trình duyệt. Cơ chế bảo hiểm, banner sự kiện và đồng bộ tài khoản sẽ được bổ sung sau.',
  'Prototype economy: browser-local saving only. Ember Coins are a starter test balance; Adventure rewards and account-wide saving are not connected yet.':'Kinh tế thử nghiệm: dữ liệu chỉ lưu trên trình duyệt. Xu Lửa là số dư để kiểm thử; thưởng Phiêu lưu và lưu tài khoản chưa được kết nối.',
  'Online Arena':'Đấu trường trực tuyến','Private multiplayer rooms':'Phòng chơi nhiều người riêng tư','Multiplayer lobby':'Sảnh chờ nhiều người chơi',
  'Create room':'Tạo phòng','Room code':'Mã phòng','Join room':'Vào phòng','Share this code with your friend.':'Chia sẻ mã này với bạn bè.',
  'You':'Bạn','Opponent':'Đối thủ','Host':'Chủ phòng','Ready':'Sẵn sàng','Waiting':'Đang chờ',
  'Both players ready. Battle integration pending.':'Cả hai người chơi đã sẵn sàng. Tích hợp trận đấu đang chờ hoàn tất.',
  'Waiting for players / readiness…':'Đang chờ người chơi / xác nhận sẵn sàng…','Not ready':'Chưa sẵn sàng','Leave room':'Rời phòng',
  'Connection failed':'Kết nối thất bại','No session token':'Không có mã phiên',
  'Your journey begins with nine cards':'Hành trình của bạn bắt đầu với chín lá bài',
  'Three sealed packs. Three cards in each. Open them to discover your first collection.':'Ba gói bài niêm phong, mỗi gói có ba lá. Mở chúng để khám phá bộ sưu tập đầu tiên.',
  'STARTER CARD PACKS':'GÓI BÀI KHỞI ĐẦU','YOUR NEW ACQUISITIONS':'THẺ BÀI MỚI NHẬN',
  'Open all three packs to continue.':'Mở cả ba gói để tiếp tục.','ENTER THE ETERNAL REALMS':'BƯỚC VÀO CÕI VĨNH HẰNG',
  'Each pack guarantees at least one Rare-or-better card. Your pulls are saved as soon as a pack opens.':'Mỗi gói đảm bảo ít nhất một thẻ Hiếm trở lên. Thẻ được lưu ngay khi mở gói.',
  'OPEN PACK · 3 CARDS':'MỞ GÓI · 3 THẺ','✓ OPENED · VIEW CARDS':'✓ ĐÃ MỞ · XEM THẺ',
  'View':'Xem','Open':'Mở','Restored':'Đã khôi phục'
};
const EN: Record<string,string> = Object.fromEntries(Object.entries(VI).map(([en,vi])=>[vi,en]));
const I18N_KEY = 'big-world-4-language';
type I18nValue = { language: Language; setLanguage: (language: Language) => void; t: (text: string) => string };
const I18nContext = createContext<I18nValue | null>(null);

export function LanguageProvider({children}:{children:ReactNode}):ReactElement {
  const [language,setLanguageState] = useState<Language>(() => {
    try { return window.localStorage.getItem(I18N_KEY)==='en' ? 'en' : 'vi'; } catch { return 'vi'; }
  });
  const setLanguage = (next:Language) => setLanguageState(next);
  useEffect(()=>{ try { window.localStorage.setItem(I18N_KEY,language); } catch { /* private browsing */ } },[language]);
  const value = useMemo<I18nValue>(()=>({
    language,setLanguage,
    t:(text:string)=>language==='vi' ? (VI[text] ?? text) : (EN[text] ?? text)
  }),[language]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
export function useI18n():I18nValue {
  const value=useContext(I18nContext);
  if(!value) throw new Error('useI18n must be used inside LanguageProvider');
  return value;
}
