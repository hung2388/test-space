/* ==========================================================================
   ShuttleSlot Flagship — Configuration & Authentic Brand Data (Spec 04 v4.0)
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
  3: 175,
  4: 190,
  5: 195,
  6: 180,
  7: 175,
  8: 190,
  9: 180,
  10: 170,
  11: 185,
  12: 180,
  13: 190,
  14: 175,
  15: 185,
  16: 180,
};

export const VENUES = [
  {
    id: 'hn-hbt',
    branchId: 1,
    code: 'HN-HBT',
    name: 'ShuttleSlot Bách Khoa',
    district: 'Hai Bà Trưng · Hà Nội',
    city: 'Hà Nội',
    coords: '21.0055° N · 105.8431° E',
    courtsTotal: 8,
    breakdown: '05 STD · 02 VIP · 01 PRO',
    hoursWeekday: 'T2–T6: 06:00 – 22:00',
    hoursWeekend: 'T7–CN: 05:00 – 23:00',
    highlight: 'Tổ hợp trọng điểm trung tâm Thủ đô với sân Competition chuẩn giải đấu.',
    image: 'assets/images/court-competition.jpg',
    bookingPath: '/booking.html?branch_id=1',
  },
  {
    id: 'hn-cg',
    branchId: 2,
    code: 'HN-CG',
    name: 'ShuttleSlot Cầu Giấy',
    district: 'Cầu Giấy · Hà Nội',
    city: 'Hà Nội',
    coords: '21.0362° N · 105.7906° E',
    courtsTotal: 6,
    breakdown: '04 STD · 02 VIP',
    hoursWeekday: 'T2–T6: 06:00 – 22:00',
    hoursWeekend: 'T7–CN: 05:00 – 23:00',
    highlight: 'Điểm hẹn rực lửa của các CLB văn phòng & tay vợt trẻ phía Tây Thủ đô.',
    image: 'assets/images/court-standard.jpg',
    bookingPath: '/booking.html?branch_id=2',
  },
  {
    id: 'hcm-q7',
    branchId: 3,
    code: 'HCM-Q7',
    name: 'ShuttleSlot Phú Mỹ Hưng',
    district: 'Quận 7 · TP. Hồ Chí Minh',
    city: 'TP. Hồ Chí Minh',
    coords: '10.7295° N · 106.7218° E',
    courtsTotal: 6,
    breakdown: '03 STD · 02 VIP · 01 PRO',
    hoursWeekday: 'T2–T6: 06:00 – 22:00',
    hoursWeekend: 'T7–CN: 05:00 – 23:00',
    highlight: 'Chuẩn mực thi đấu & phong cách sống thể thao tại Nam Sài Gòn.',
    image: 'assets/images/court-vip.jpg',
    bookingPath: '/booking.html?branch_id=3',
  },
];

export const VIDEO_SPRITES = {
  s01Lights: 'assets/videos/scene-01-lights-on.mp4',
  s03Spin: 'assets/videos/scene-03-spin.mp4',
  s06MatStep: 'assets/videos/scene-06-mat-step.mp4',
  s09Racket: 'assets/videos/scene-09-racket.mp4',
  s10Lounge: 'assets/videos/scene-10-lounge.mp4',
  s15Aura: 'assets/videos/scene-15-aura.mp4',
};

export function getAppUrl(path = '/booking.html') {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${APP_BASE_URL}${clean}`;
}
