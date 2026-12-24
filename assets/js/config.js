/* ==========================================================================
   ShuttleSlot Flagship — Configuration & Authentic Brand Data (Spec 04 v5.5)
   17-Scene Zero-Photoshop · Zero GPS Coords Display · Auto-Upgrade Assets
   ========================================================================== */

function resolveAppBaseUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const custom = params.get('app_url');
    if (custom && /^https?:\/\//i.test(custom)) {
      return custom.replace(/\/+$/, '');
    }
  } catch {
    // fallback below
  }
  return 'http://127.0.0.1:8000';
}

export const APP_BASE_URL = resolveAppBaseUrl();
export const OPEN_APP_IN_NEW_TAB = true;

export const SCENE_HEIGHTS = {
  1: 180,
  2: 185,
  3: 180,
  4: 190,
  5: 195,
  6: 180,
  7: 180,
  8: 180,
  9: 190,
  10: 185,
  11: 180,
  12: 260,
  13: 180,
  14: 190,
  15: 180,
  16: 195,
  17: 185,
};

export const VENUES = [
  {
    id: 'hn-hbt',
    branchId: 1,
    code: 'HN-HBT',
    name: 'ShuttleSlot Bách Khoa',
    areaBadge: 'KHU VỰC LÊ THANH NGHỊ · HAI BÀ TRƯNG',
    district: 'Khu vực Lê Thanh Nghị · Hai Bà Trưng, Hà Nội',
    city: 'Hà Nội',
    courtsTotal: 8,
    breakdown: '05 STD · 02 VIP · 01 PRO',
    hoursWeekday: 'T2–T6: 06:00 – 22:00',
    hoursWeekend: 'T7–CN: 05:00 – 23:00',
    highlight: 'Ngay gần Bách Khoa, có sân thi đấu.',
    bookingPath: '/booking.html?branch_id=1',
  },
  {
    id: 'hn-cg',
    branchId: 2,
    code: 'HN-CG',
    name: 'ShuttleSlot Cầu Giấy',
    areaBadge: 'KHU VỰC TRẦN THÁI TÔNG · CẦU GIẤY',
    district: 'Khu vực Trần Thái Tông · Cầu Giấy, Hà Nội',
    city: 'Hà Nội',
    courtsTotal: 6,
    breakdown: '04 STD · 02 VIP',
    hoursWeekday: 'T2–T6: 06:00 – 22:00',
    hoursWeekend: 'T7–CN: 05:00 – 23:00',
    highlight: 'Hợp với CLB văn phòng và người chơi phía Tây.',
    bookingPath: '/booking.html?branch_id=2',
  },
  {
    id: 'hcm-q7',
    branchId: 3,
    code: 'HCM-Q7',
    name: 'ShuttleSlot Phú Mỹ Hưng',
    areaBadge: 'KHU ĐÔ THỊ PHÚ MỸ HƯNG · QUẬN 7',
    district: 'Khu đô thị Phú Mỹ Hưng · Quận 7, TP.HCM',
    city: 'TP. Hồ Chí Minh',
    courtsTotal: 6,
    breakdown: '03 STD · 02 VIP · 01 PRO',
    hoursWeekday: 'T2–T6: 06:00 – 22:00',
    hoursWeekend: 'T7–CN: 05:00 – 23:00',
    highlight: 'Có sân thi đấu và phòng VIP ở Quận 7.',
    bookingPath: '/booking.html?branch_id=3',
  },
];

export const VIDEO_SPRITES = {
  s01Lights: 'assets/videos/scene-01-lights-on.mp4',
  s03Spin: 'assets/videos/scene-03-spin.mp4',
  s11DrinkBar: 'assets/videos/scene-11-drink-bar.mp4',
  s17HandGrip: 'assets/videos/scene-17-hand-grip.mp4',
};

export function getAppUrl(path = '/booking.html') {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${APP_BASE_URL}${clean}`;
}
