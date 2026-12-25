// Nguồn dữ liệu duy nhất cho thiệp cưới Thảo Thanh & Tuấn Anh.

export interface Person {
  fullName: string;
  saintName?: string;
  short: string;
  role: string;
  father: string;
  mother: string;
  hometown: string;
}

export interface WeddingEvent {
  key: string;
  side: string;
  title: string;
  time?: string;
  reception?: string;
  date: string;
  weekday?: string;
  lunar?: string;
  venue: string;
  address: string;
  mapQuery: string;
  /** Link Google Maps chính xác (ưu tiên hơn mapQuery nếu có) */
  mapUrl?: string;
}

export const groom: Person = {
  fullName: 'Nguyễn Tuấn Anh',
  short: 'Tuấn Anh',
  role: 'Chú rể',
  father: 'Ông Nguyễn Văn Tùng',
  mother: 'Bà Đào Thị Thủy',
  hometown: 'Thôn Cự Nẫm, Xã Bố Trạch, Tỉnh Quảng Trị',
};

export const bride: Person = {
  fullName: 'Nguyễn Thảo Thanh',
  short: 'Thảo Thanh',
  role: 'Cô dâu',
  father: 'Ông Nguyễn Thanh Hùng',
  mother: 'Bà Nguyễn Thị Thảo',
  hometown: 'TDP 10, Phường Mũi Né, Tỉnh Lâm Đồng',
};

export const monogram = 'T&TA';

export const verse = {
  text: 'Hạnh phúc không nằm ở những điều lớn lao, mà ở việc tìm thấy một người bình dị để cùng nhau đi qua mọi mùa nắng mưa của cuộc đời.',
  ref: 'Thảo Thanh & Tuấn Anh · 2027',
};

// Ngày cưới chính (Lễ Vu Quy nhà gái) — dùng cho đếm ngược
export const weddingDateISO = '2027-01-09T11:00:00+07:00';
export const weddingDateLabel = '09 · 01 · 2027';

export const events: WeddingEvent[] = [
  {
    key: 'vuquy',
    side: 'Nhà gái · Lâm Đồng',
    title: 'Lễ Vu Quy',
    time: '11:00',
    date: '09.01.2027',
    weekday: 'Thứ Bảy',
    lunar: 'Nhằm ngày 02 tháng 12 năm Bính Ngọ',
    venue: 'Tư gia nhà gái',
    address: 'TDP 10, Phường Mũi Né, Tỉnh Lâm Đồng',
    mapQuery: 'TDP 10, Phường Mũi Né, Lâm Đồng',
    mapUrl: 'https://maps.app.goo.gl/YNGwQmDxbRv9ABDaA',
  },
  {
    key: 'tiecgai',
    side: 'Nhà gái · Lâm Đồng',
    title: 'Tiệc Nhà Gái',
    time: '17:30',
    reception: 'Đón khách từ 17:00',
    date: '09.01.2027',
    weekday: 'Thứ Bảy',
    venue: 'Nhà hàng Hoàng Phát 2',
    address: '281B Nguyễn Đình Chiểu, Phường Mũi Né, Tỉnh Lâm Đồng',
    mapQuery: 'Nhà hàng Hoàng Phát 2, 281B Nguyễn Đình Chiểu, Mũi Né',
    mapUrl: 'https://maps.app.goo.gl/USk35H8b6VYmiKjQ8',
  },
  {
    key: 'tanhon',
    side: 'Nhà trai · Quảng Trị',
    title: 'Lễ Tân Hôn',
    time: '09:00',
    date: '19.01.2027',
    weekday: 'Thứ Ba',
    lunar: 'Nhằm ngày 12 tháng 12 năm Bính Ngọ',
    venue: 'Tư gia nhà trai',
    address: 'Thôn Cự Nẫm, Xã Bố Trạch, Tỉnh Quảng Trị',
    mapQuery: 'Cự Nẫm, Bố Trạch, Quảng Trị',
  },
  {
    key: 'tiectrai',
    side: 'Nhà trai · Quảng Trị',
    title: 'Tiệc Nhà Trai',
    time: '11:00',
    date: '19.01.2027',
    weekday: 'Thứ Ba',
    lunar: 'Nhằm ngày 12 tháng 12 năm Bính Ngọ',
    venue: 'Tư gia nhà trai',
    address: 'Thôn Cự Nẫm, Xã Bố Trạch, Tỉnh Quảng Trị',
    mapQuery: 'Cự Nẫm, Bố Trạch, Quảng Trị',
  },
];

export const photos = {
  classic: [
    '/assets/thanh/HIN06703.jpeg',
    '/assets/thanh/HIN06026.jpeg',
    '/assets/thanh/HIN06152.jpeg',
    '/assets/thanh/HIN06462.jpeg',
    '/assets/thanh/HIN05961.jpeg',
    '/assets/thanh/HIN06111.jpeg',
    '/assets/thanh/HIN05433.jpeg',
  ],
  classicWide: ['/assets/thanh/HIN05707.jpeg'],
  brideSolo: '/assets/thanh/HIN05045.jpeg',
  groomSolo: '/assets/thanh/HIN05242.jpeg',
  editorial: [
    '/assets/thanh/HIN07994.jpeg',
    '/assets/thanh/HIN07354.jpeg',
    '/assets/thanh/HIN07809.jpeg',
    '/assets/thanh/HIN07275.jpeg',
    '/assets/thanh/HIN07765.jpeg',
  ],
  editorialWide: [
    '/assets/thanh/HIN07671.jpeg',
    '/assets/thanh/HIN07086.jpeg',
    '/assets/thanh/HIN05707.jpeg',
  ],
  mono: [
    '/assets/thanh/HIN07363.jpeg',
    '/assets/thanh/HIN07373.jpeg',
  ],
  monoWide: [
    '/assets/thanh/HIN05433.jpeg',
    '/assets/thanh/HIN07671.jpeg',
  ],
};
