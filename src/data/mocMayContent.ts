export interface HeroSlideItem {
  id: number;
  desktopImage: string;
  mobileImage: string;
  alt: string;
  eyebrow: string;
  lines: { text: string; bold?: boolean }[];
  description: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface HighlightItem {
  id: number;
  image: string;
  alt: string;
  title: string;
  captionLines: string[];
}

export interface VenueSlideItem {
  id: number;
  name: string;
  image: string;
  alt: string;
}

export interface IngredientPillarItem {
  id: number;
  code: string;
  originTag: string;
  image: string;
  alt: string;
  title: string;
  subtitle: string;
  description: string;
  chefNote: string;
  pairedDishIds: string[];
}

export interface FamilyComboItem {
  id: string;
  badge: string;
  name: string;
  servingLabel: string;
  description: string;
  coverImage: string;
  items: { dishId: string; quantity: number }[];
}

export type MenuCategoryId =
  | 'all'
  | 'mon-lau'
  | 'mon-kho'
  | 'mon-xao'
  | 'mon-canh-goi'
  | 'an-nhe-trai-cay'
  | 'nuoc-uong';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
}

export interface MenuDish {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  categoryLabel: string;
  price: number | null; // null = "Liên hệ"
  image: string;
  featured?: boolean;
  shortNote?: string;
}

export interface StoryItem {
  id: number;
  title: string;
  paragraphs: string[];
  author: string;
}

export const MOC_MAY_ASSETS = {
  logo: 'https://mocmaychay.vn/thumbs/100x100x1/upload/photo/2026/10/05/logo-1791175776.webp',
  favicon:
    'https://mocmaychay.vn/upload/photo/2026/10/29/17898276116265138608734310055970g7245618833906941695h-1793245058.jpg',
  ogImage:
    'https://mocmaychay.vn/thumbs/2048x1536x1/upload/seopage/2026/11/02/179326728314243840810207152201334384081020715220133h-1793626089.webp',
  philosophyImage:
    'https://mocmaychay.vn/upload/file/img17930051236681793005205907.jpg',
  footerBackdrop:
    'https://mocmaychay.vn/thumbs/1920x870x1/upload/news/2026/10/29/179326728314243840810207152201334384081020715220133h-1793272385.webp',
  socialIcons: {
    facebook: 'https://mocmaychay.vn/thumbs/50x50x2/upload/photo/2026/10/05/fb-1791175813.webp',
    zalo: 'https://mocmaychay.vn/thumbs/50x50x2/upload/photo/2026/10/05/zalo-1791175822.webp',
    tiktok: 'https://mocmaychay.vn/thumbs/50x50x2/upload/photo/2026/10/05/tiktok-1791175829.webp',
  },
};

export const MOC_MAY_CONTACT = {
  brandName: 'MỘC MÂY - ẨM THỰC CHAY',
  shortName: 'Mộc Mây Chay',
  address: 'Số 96, Đường Hùng Vương (nối dài), Phường Long An, Tỉnh Tây Ninh',
  phoneDisplay: '0985 749 443',
  phoneRaw: '0985749443',
  phoneHref: 'tel:0985749443',
  email: 'mocmaychay@gmail.com',
  website: 'mocmaychay.vn',
  mapUrl: 'https://maps.app.goo.gl/NrAY9gtBqH5b6eHU6',
  mapUrlIntro: 'https://maps.app.goo.gl/sAnDQmRxyK8AuWDu9',
  facebookUrl: 'https://www.facebook.com/mocmayamthucchaytanan',
  zaloUrl: 'https://zalo.me/0985749443',
  tiktokUrl: 'https://www.tiktok.com/@moc.may.am.thuc.chay',
};

export const HERO_SLIDES: HeroSlideItem[] = [
  {
    id: 1,
    desktopImage:
      'https://mocmaychay.vn/thumbs/1600x667x1/upload/photo/2026/10/30/nhk04420-1793371649.webp',
    mobileImage:
      'https://mocmaychay.vn/thumbs/1600x667x1/upload/photo/2026/10/30/nhk04420-1793371649.webp',
    alt: 'Mộc Mây Chay – Nấu ăn như ở nhà',
    eyebrow: 'MỘC MÂY CHAY',
    lines: [
      { text: 'Nấu ăn như ở nhà', bold: true },
      { text: 'Ăn lành, sống nhẹ, an nhiên', bold: false },
    ],
    description: ['Chậm một chút, ăn một bữa thật ngon, và để lòng mình nhẹ lại.'],
    ctaLabel: 'Khám phá thực đơn',
    ctaHref: '#thuc-don',
  },
  {
    id: 2,
    desktopImage:
      'https://mocmaychay.vn/thumbs/1600x667x1/upload/photo/2026/10/30/img20261030205331-1793368448.webp',
    mobileImage:
      'https://mocmaychay.vn/thumbs/1600x667x1/upload/photo/2026/10/30/img20261030205331-1793368448.webp',
    alt: 'Tinh hoa ẩm thực chay từ nông sản Việt',
    eyebrow: 'TỪ ĐẤT LÀNH ĐẾN BÀN ĂN',
    lines: [
      { text: 'Thanh lành từ những', bold: false },
      { text: 'điều gần gũi nhất', bold: true },
    ],
    description: ['Nguyên liệu lành từ thiên nhiên. Hương vị dịu dàng cho tâm hồn sống chậm.'],
    ctaLabel: 'Đặt món online',
    ctaHref: '#thuc-don',
  },
  {
    id: 3,
    desktopImage:
      'https://mocmaychay.vn/thumbs/1920x870x1/upload/news/2026/10/29/179326728314243840810207152201334384081020715220133h-1793272385.webp',
    mobileImage:
      'https://mocmaychay.vn/thumbs/1920x870x1/upload/news/2026/10/29/179326728314243840810207152201334384081020715220133h-1793272385.webp',
    alt: 'Không gian Mộc Mây Chay bình yên giữa lòng phố thị',
    eyebrow: 'KHÔNG GIAN MỘC MÂY',
    lines: [
      { text: 'Một khoảng lặng', bold: false },
      { text: 'giữa lòng phố thị', bold: true },
    ],
    description: ['Số 96 Đường Hùng Vương (nối dài), Phường Long An, Tỉnh Tây Ninh'],
    ctaLabel: 'Xem không gian',
    ctaHref: '#khong-gian',
  },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 1,
    image:
      'https://mocmaychay.vn/thumbs/340x465x1/upload/news/2026/10/26/8572322191221132571115052578740485422224933252n-1792999018.webp',
    alt: 'Món ăn Mộc Mây Chay',
    title: 'Món ăn thanh lành',
    captionLines: ['Giữ trọn vị ngọt nguyên bản', 'từ rau củ & nấm tươi'],
  },
  {
    id: 2,
    image:
      'https://mocmaychay.vn/thumbs/340x465x1/upload/news/2026/10/05/intro-3-1791186425.webp',
    alt: 'Nguyên liệu nông sản Việt',
    title: 'Nông sản bản địa',
    captionLines: ['Gạo nông sản, nấm Việt,', 'sen Việt thuần khiết'],
  },
  {
    id: 3,
    image:
      'https://mocmaychay.vn/thumbs/340x465x1/upload/news/2026/10/29/179326748351743840810207152201334384081020715220133o-1793271947.webp',
    alt: 'Không gian ấm cúng Mộc Mây',
    title: 'Không gian an yên',
    captionLines: ['Thiết kế tối giản,', 'ấm cúng & gần thiên nhiên'],
  },
  {
    id: 4,
    image:
      'https://mocmaychay.vn/thumbs/340x465x1/upload/news/2026/10/29/179265223745343840810207152201334384081020715220133h-1793272072.webp',
    alt: 'Trải nghiệm dùng bữa tại Mộc Mây',
    title: 'Nấu ăn như ở nhà',
    captionLines: ['Nơi sum vầy gia đình', '& những cuộc hẹn dịu dàng'],
  },
];

export const VENUE_SLIDES: VenueSlideItem[] = [
  {
    id: 1,
    name: 'Mặt tiền Mộc Mây Chay',
    image: 'https://mocmaychay.vn/upload/file/ben-ngoai-moc-may.webp',
    alt: 'Bên ngoài nhà hàng Mộc Mây Chay',
  },
  {
    id: 2,
    name: 'Sảnh chính ấm cúng',
    image: 'https://mocmaychay.vn/upload/filemanager/files/2026-10-25-1793243059.webp',
    alt: 'Không gian sảnh chính bên trong Mộc Mây Chay',
  },
  {
    id: 3,
    name: 'Góc bàn gỗ mộc mạc',
    image:
      'https://mocmaychay.vn/thumbs/1024x455x1/upload/news/2026/10/29/179326827620543840810207152201334384081020715220133h-1793268438.webp',
    alt: 'Góc bàn gỗ tối giản Mộc Mây Chay',
  },
  {
    id: 4,
    name: 'Không gian thưởng trà & sum vầy',
    image:
      'https://mocmaychay.vn/thumbs/1920x870x1/upload/news/2026/10/29/179326832687543840810207152201334384081020715220133h-1793272516.webp',
    alt: 'Không gian yên bình Mộc Mây Chay',
  },
];

export const INGREDIENT_PILLARS: IngredientPillarItem[] = [
  {
    id: 1,
    code: '01',
    originTag: 'Phù sa đồng bằng',
    image: 'https://mocmaychay.vn/thumbs/420x545x1/upload/news/2026/10/05/material-1-1791181993.webp',
    alt: 'Gạo Nông Sản Việt',
    title: 'Gạo Nông Sản',
    subtitle: 'Dẻo thơm thuần khiết từ đất Việt',
    description:
      'Hạt gạo được chọn lọc từ những cánh đồng phù sa màu mỡ, giữ trọn độ dẻo bùi và hương thơm đồng nội, nâng niu từng chén cơm chay ấm nóng như bữa cơm nhà.',
    chefNote: 'Hợp vị nhất cùng các món kho tộ đậm đà & canh chua thanh vị Nam Bộ.',
    pairedDishIds: ['mit-kho-to', 'rau-cu-luoc-kho-quet', 'canh-chua'],
  },
  {
    id: 2,
    code: '02',
    originTag: 'Nông trại nấm sạch',
    image: 'https://mocmaychay.vn/thumbs/420x545x1/upload/news/2026/10/05/material-2-1791182005.webp',
    alt: 'Nấm Việt tươi ngon',
    title: 'Nấm Việt',
    subtitle: 'Tinh túy ngọt lành từ thiên nhiên',
    description:
      'Nấm đùi gà, nấm đông cô và các loại nấm tươi bản địa mang lại vị ngọt thanh tự nhiên mà không cần gia vị cầu kỳ, tạo chiều sâu cho các món kho, xào và nước dùng lẩu.',
    chefNote: 'Thu hoạch tươi mỗi sáng để giữ độ giòn mọng & hậu ngọt tự nhiên.',
    pairedDishIds: ['chan-nam-kho-sa', 'bi-nu-xao-nam-dui-ga', 'lau-duong-sinh'],
  },
  {
    id: 3,
    code: '03',
    originTag: 'Đầm sen bản địa',
    image: 'https://mocmaychay.vn/thumbs/420x545x1/upload/news/2026/10/05/material-3-1791182018.webp',
    alt: 'Sen Việt thanh mát',
    title: 'Sen Việt',
    subtitle: 'Bùi thơm, thanh mát & an tịnh',
    description:
      'Từ ngó sen giòn mát, hạt sen bùi dịu đến lá sen ướp hương cơm hấp, mỗi thành phần từ sen và thảo mộc miền sông nước đều gợi nhắc sự thanh tịnh, nhẹ nhàng cho thực khách muốn sống chậm.',
    chefNote: 'Thanh lọc vị giác, nhẹ bụng cho bữa trưa an yên hoặc buổi tối sum vầy.',
    pairedDishIds: ['goi-rau-ma-kho-qua', 'dau-phu-bam-nam-xao-xuc-banh-da', 'tra-vai-hoa-hong'],
  },
];

export const FAMILY_COMBOS: FamilyComboItem[] = [
  {
    id: 'mam-an-nhien-2-nguoi',
    badge: 'Bán chạy cho cặp đôi',
    name: 'Mâm Cơm Nhà An Nhiên',
    servingLabel: 'Gợi ý 2 người · 4 món tròn vị',
    description:
      'Bữa cơm nhà ấm bụng với vị đậm của Mít Kho Tộ, vị giòn ngọt của Bí Nụ Xào Nấm Đùi Gà, bát Canh Chua thanh nhẹ và 2 phần Sữa Chua Nhà Làm tráng miệng.',
    coverImage:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/21/00662a2b7b2efb70a23f-1792570695.webp',
    items: [
      { dishId: 'mit-kho-to', quantity: 1 },
      { dishId: 'bi-nu-xao-nam-dui-ga', quantity: 1 },
      { dishId: 'canh-chua', quantity: 1 },
      { dishId: 'sua-chua-nha-lam', quantity: 2 },
    ],
  },
  {
    id: 'mam-sum-vay-3-4-nguoi',
    badge: 'Đậm vị bếp nhà',
    name: 'Mâm Sum Vầy Mộc Mây',
    servingLabel: 'Gợi ý 3 – 4 người · 4 món đặc sắc',
    description:
      'Kết hợp hài hòa giữa khai vị Chả Giò giòn rụm, Gỏi Rau Má Khổ Qua thanh mát, Chân Nấm Kho Sả thơm lừng và Rau Củ Luộc Kho Quẹt chuẩn vị quê hương.',
    coverImage:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/21/3e3b8c94dc915ccf0580-1792570804.webp',
    items: [
      { dishId: 'cha-gio', quantity: 1 },
      { dishId: 'goi-rau-ma-kho-qua', quantity: 1 },
      { dishId: 'chan-nam-kho-sa', quantity: 1 },
      { dishId: 'rau-cu-luoc-kho-quet', quantity: 1 },
    ],
  },
  {
    id: 'mam-lau-duong-sinh-doan-vien',
    badge: 'Tiệc gia đình',
    name: 'Mâm Lẩu Dưỡng Sinh Đoàn Viên',
    servingLabel: 'Gợi ý 4 – 5 người · Lẩu & món ăn kèm',
    description:
      'Nồi Lẩu Dưỡng Sinh thảo mộc nghi ngút khói dùng kèm Đậu Phụ Bằm Nấm Xào Xúc Bánh Đa và 2 ly Trà Đào Cam Sả tươi mát cho buổi tối quây quần.',
    coverImage:
      'https://mocmaychay.vn/watermarks/700x700x1/upload/product/2026/10/29/55bff14c-c753-46e1-bd7d-514e386b58cc-1793238511.webp',
    items: [
      { dishId: 'lau-duong-sinh', quantity: 1 },
      { dishId: 'dau-phu-bam-nam-xao-xuc-banh-da', quantity: 1 },
      { dishId: 'tra-dao-cam-sa', quantity: 2 },
    ],
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'all', label: 'Tất cả món' },
  { id: 'mon-lau', label: 'Món lẩu' },
  { id: 'mon-kho', label: 'Món kho' },
  { id: 'mon-xao', label: 'Món xào' },
  { id: 'mon-canh-goi', label: 'Canh, Gỏi & Món chính' },
  { id: 'an-nhe-trai-cay', label: 'Ăn nhẹ & Trái cây' },
  { id: 'nuoc-uong', label: 'Nước uống' },
];

export const MENU_DISHES: MenuDish[] = [
  // Món lẩu
  {
    id: 'lau-duong-sinh',
    name: 'Lẩu Dưỡng Sinh',
    category: 'mon-lau',
    categoryLabel: 'Món lẩu',
    price: 286000,
    featured: true,
    shortNote: 'Nước dùng rau củ & thảo mộc thanh ngọt',
    image:
      'https://mocmaychay.vn/watermarks/700x700x1/upload/product/2026/10/29/55bff14c-c753-46e1-bd7d-514e386b58cc-1793238511.webp',
  },
  {
    id: 'lau-thai',
    name: 'Lẩu Thái',
    category: 'mon-lau',
    categoryLabel: 'Món lẩu',
    price: null,
    shortNote: 'Chua cay dịu nhẹ từ sả, riềng & nấm tươi',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/21/dec0b601e404645a3d15-1792571554.webp',
  },

  // Món kho
  {
    id: 'chan-nam-kho-sa',
    name: 'Chân Nấm Kho Sả',
    category: 'mon-kho',
    categoryLabel: 'Món kho',
    price: 86000,
    featured: true,
    shortNote: 'Đậm đà hương sả thơm, ăn cùng cơm nóng',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/8a184040-114c-474b-90c4-e50567a7eb11-1793238205.webp',
  },
  {
    id: 'mit-kho-to',
    name: 'Mít Kho Tộ',
    category: 'mon-kho',
    categoryLabel: 'Món kho',
    price: 49000,
    featured: true,
    shortNote: 'Mít non kho tộ mềm bùi chuẩn vị cơm nhà',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/21/00662a2b7b2efb70a23f-1792570695.webp',
  },
  {
    id: 'rau-cu-luoc-kho-quet',
    name: 'Rau Củ Luộc Kho Quẹt',
    category: 'mon-kho',
    categoryLabel: 'Món kho',
    price: 86000,
    shortNote: 'Rau củ theo mùa chấm kho quẹt nấm đậm vị',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/21/3e3b8c94dc915ccf0580-1792570804.webp',
  },

  // Món xào
  {
    id: 'bi-nu-xao-nam-dui-ga',
    name: 'Bí Nụ Xào Nấm Đùi Gà',
    category: 'mon-xao',
    categoryLabel: 'Món xào',
    price: 68000,
    featured: true,
    shortNote: 'Bí nụ giòn ngọt xào nấm đùi gà tươi',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/f614eeca-f0e8-4c5c-948f-ae79d284b780-1793238776.webp',
  },
  {
    id: 'dau-phu-bam-nam-xao-xuc-banh-da',
    name: 'Đậu Phụ Bằm Nấm Xào Xúc Bánh Đa',
    category: 'mon-xao',
    categoryLabel: 'Món xào',
    price: 68000,
    featured: true,
    shortNote: 'Thơm béo đậu phụ nấm bằm kèm bánh đa giòn',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/21/a4b0933bc03e4060192f-1792571220.webp',
  },
  {
    id: 'tien-vua-xao',
    name: 'Tiến Vua Xào',
    category: 'mon-xao',
    categoryLabel: 'Món xào',
    price: null,
    shortNote: 'Rau tiến vua giòn sần sật thanh mát',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/21/c94de3bfb0ba30e469ab-1792571309.webp',
  },

  // Canh, Gỏi & Món chính
  {
    id: 'goi-rau-ma-kho-qua',
    name: 'Gỏi Rau Má Khổ Qua',
    category: 'mon-canh-goi',
    categoryLabel: 'Canh, Gỏi & Món chính',
    price: 86000,
    featured: true,
    shortNote: 'Thanh mát, hài hòa vị đắng dịu & chua ngọt',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/5e20c933-a322-4ad5-b032-0b6e1ae84802-1793238987.webp',
  },
  {
    id: 'cha-gio',
    name: 'Chả Giò Mộc Mây',
    category: 'mon-canh-goi',
    categoryLabel: 'Canh, Gỏi & Món chính',
    price: 59000,
    shortNote: 'Vỏ giòn rụm, nhân củ quả & nấm thơm bùi',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/21/af0fe18ab18f31d1689e-1792570774.webp',
  },
  {
    id: 'canh-chua',
    name: 'Canh Chua',
    category: 'mon-canh-goi',
    categoryLabel: 'Canh, Gỏi & Món chính',
    price: 49000,
    shortNote: 'Hương vị Nam Bộ thanh nhẹ, thơm ngò gai',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/21/7db4d5d384d604885dc7-1792570658.webp',
  },
  {
    id: 'pho-chay-bua-sang',
    name: 'Phở Chay Bữa Sáng',
    category: 'mon-canh-goi',
    categoryLabel: 'Canh, Gỏi & Món chính',
    price: 41000,
    shortNote: 'Nước dùng ninh rau củ & thảo mộc tự nhiên',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/695a57eb-e443-4777-802b-9eaa3d0be720-1793242574.webp',
  },
  {
    id: 'hoanh-thanh-moc-may',
    name: 'Hoành Thánh Mộc Mây',
    category: 'mon-canh-goi',
    categoryLabel: 'Canh, Gỏi & Món chính',
    price: 39000,
    shortNote: 'Vỏ mỏng mềm, nước dùng ngọt thanh',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/0b4ea5d7-2160-40c5-8827-ed5bf41b030a-1793238847.webp',
  },
  {
    id: 'com-hap-la-sen',
    name: 'Cơm Hấp Lá Sen',
    category: 'mon-canh-goi',
    categoryLabel: 'Canh, Gỏi & Món chính',
    price: null,
    featured: true,
    shortNote: 'Gạo dẻo hạt sen gói lá sen ủ thơm dịu',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/26/8572322191221132571115052578740485422224933252n-1792999337.webp',
  },
  {
    id: 'ca-ri-xanh',
    name: 'Cà Ri Xanh',
    category: 'mon-canh-goi',
    categoryLabel: 'Canh, Gỏi & Món chính',
    price: null,
    shortNote: 'Béo nhẹ nước cốt dừa & rau củ tươi',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/21/390ec1a593a013fe4ab1-1792571679.webp',
  },
  {
    id: 'goi-ngo-sen',
    name: 'Gỏi Ngó Sen',
    category: 'mon-canh-goi',
    categoryLabel: 'Canh, Gỏi & Món chính',
    price: null,
    shortNote: 'Ngó sen giòn mát trộn rau thơm & đậu phộng',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/21/a7926eb33eb6bee8e7a7-1792571042.webp',
  },
  {
    id: 'cuon-rau',
    name: 'Cuốn Rau Mộc Mây',
    category: 'mon-canh-goi',
    categoryLabel: 'Canh, Gỏi & Món chính',
    price: null,
    shortNote: 'Rau sống tươi cuộn chặt kèm sốt chấm riêng',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/22/img3947-1792661508.webp',
  },
  {
    id: 'mien-tron',
    name: 'Miến Trộn',
    category: 'mon-canh-goi',
    categoryLabel: 'Canh, Gỏi & Món chính',
    price: null,
    shortNote: 'Miến dai trộn nấm mèo, rau củ & sốt mè',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/21/e6e5f9e8a9ed29b370fc-1792571079.webp',
  },

  // Ăn nhẹ & Trái cây
  {
    id: 'dua-luoi-ha-uyen',
    name: 'Dưa Lưới Hạ Uyển Loại Đặc Biệt',
    category: 'an-nhe-trai-cay',
    categoryLabel: 'Ăn nhẹ & Trái cây',
    price: 86000,
    shortNote: 'Giòn ngọt & thơm hương sữa tự nhiên',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/8faaa36c-5381-4e05-8eeb-09366558c66a-1793242730.webp',
  },
  {
    id: 'xoai-cat-hoa-loc',
    name: 'Xoài Cát Hoà Lộc',
    category: 'an-nhe-trai-cay',
    categoryLabel: 'Ăn nhẹ & Trái cây',
    price: 86000,
    shortNote: 'Chín cây ngọt đậm, thịt mịn thơm lừng',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/0a4f46d9-084f-4f3f-9b93-a039bf1f2014-1793239417.webp',
  },
  {
    id: 'pudding-sua-dau-nanh',
    name: 'Pudding Sữa Đậu Nành Caramel',
    category: 'an-nhe-trai-cay',
    categoryLabel: 'Ăn nhẹ & Trái cây',
    price: 49000,
    shortNote: 'Mịn tan béo nhẹ từ sữa đậu nành thuần thực vật',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/89bd21a1-a3fa-45a2-925b-0c0f10fe4a9c-1793242805.webp',
  },
  {
    id: 'mousse-chanh-vang',
    name: 'Mousse Chanh Vàng',
    category: 'an-nhe-trai-cay',
    categoryLabel: 'Ăn nhẹ & Trái cây',
    price: 39000,
    shortNote: 'Chua dịu mát lành, thơm vỏ chanh vàng',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/eb8050d0-ac99-4c5e-94d7-dd51500e63e0-1793242765.webp',
  },
  {
    id: 'sua-chua-nha-lam',
    name: 'Sữa Chua Nhà Làm Mộc Mây',
    category: 'an-nhe-trai-cay',
    categoryLabel: 'Ăn nhẹ & Trái cây',
    price: 13000,
    shortNote: 'Ủ lên men tự nhiên, mịn nhẹ thanh mát',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/6657c605-7cb7-4662-9aa9-d5d552814855-1793242644.webp',
  },

  // Nước uống
  {
    id: 'tra-dao-cam-sa',
    name: 'Trà Đào Cam Sả',
    category: 'nuoc-uong',
    categoryLabel: 'Nước uống',
    price: 49000,
    shortNote: 'Trà thanh hương sả tươi, cam vàng & đào giòn',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/43e9b4bc-d0b5-4e63-9817-33959f7d6ad4-1793242692.webp',
  },
  {
    id: 'tra-vai-hoa-hong',
    name: 'Trà Vải Hoa Hồng',
    category: 'nuoc-uong',
    categoryLabel: 'Nước uống',
    price: 49000,
    shortNote: 'Hương hoa hồng dịu dàng hòa cùng vải thiều',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/22c11da3-9e58-46e2-9251-e5c67fd7711e-1793239295.webp',
  },
  {
    id: 'soda-chanh-sa-tuoi',
    name: 'Soda Chanh Sả Tươi',
    category: 'nuoc-uong',
    categoryLabel: 'Nước uống',
    price: 39000,
    shortNote: 'Sảng khoái, giải nhiệt từ chanh & sả tươi',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/9d77fec2-9ede-4a45-ab07-518e9968e292-1793239342.webp',
  },
  {
    id: 'bac-xiu',
    name: 'Bạc Xỉu',
    category: 'nuoc-uong',
    categoryLabel: 'Nước uống',
    price: 39000,
    shortNote: 'Sữa béo dịu hòa quyện cà phê rang mộc',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/d63ee737-2082-4c03-9756-1260ea34e10c-1793239196.webp',
  },
  {
    id: 'nau-da',
    name: 'Nâu Đá',
    category: 'nuoc-uong',
    categoryLabel: 'Nước uống',
    price: 31000,
    shortNote: 'Cà phê sữa truyền thống đậm đà vừa vặn',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/df7b2470-a1c6-4f13-a040-8df2a8345cc0-1793239218.webp',
  },
  {
    id: 'den-da',
    name: 'Đen Đá',
    category: 'nuoc-uong',
    categoryLabel: 'Nước uống',
    price: 22000,
    shortNote: 'Cà phê đen nguyên chất rang vừa',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/62a43752-1529-4a96-ab85-ebe0b8410e21-1793239164.webp',
  },
  {
    id: 'sprite',
    name: 'Sprite',
    category: 'nuoc-uong',
    categoryLabel: 'Nước uống',
    price: 22000,
    shortNote: 'Ướp lạnh dùng kèm món ăn',
    image:
      'https://mocmaychay.vn/watermarks/400x400x1/upload/product/2026/10/29/d31ce9c8-23b5-4749-b748-a5e44b884ee8-1793242617.webp',
  },
];

export const PHILOSOPHY_PARAGRAPHS: string[] = [
  'MỘC MÂY ra đời từ mong muốn ấy – nơi hương rau củ tươi xanh, vị nấm ngọt lành, những bữa ăn chay mộc mạc mang đến cảm giác bình yên, như một nét chấm phá nhẹ nhàng cho những ai yêu thích ẩm thực chay Tân An.',
  'Có những điều đẹp đẽ bắt đầu từ sự giản đơn. Một chút thanh lành của rau củ, hương thơm dịu nhẹ của nguyên liệu tự nhiên, cùng sự chăm chút trong từng cách nêm nếm, để mỗi món chay không chỉ trọn vẹn vị ngon mà còn giữ lại nét tinh khôi vốn có của đất trời.',
  'Không chỉ đơn thuần là nhà hàng chay, MỘC MÂY mong trở thành chốn dừng chân bình yên. Nơi bạn thưởng thức bữa ăn thanh lành, nhấp ngụm trà thơm và nhẹ nhàng cảm nhận nhịp thời gian trôi chậm.',
];

export const STORIES: StoryItem[] = [
  {
    id: 1,
    title: '01 · Bữa cơm gia đình',
    paragraphs: [
      'Cùng người thân tận hưởng một bữa ăn thanh lành và những câu chuyện bình dị sau một ngày bận rộn.',
      'Từ nồi Lẩu Dưỡng Sinh bốc khói nghi ngút, thố Mít Kho Tộ đậm đà đến đĩa Rau Củ Luộc Kho Quẹt, mỗi món ăn tại Mộc Mây đều được nấu như ở nhà – nhẹ bụng, ấm lòng và trọn vẹn sự sum vầy.',
    ],
    author: 'Khoảnh khắc Mộc Mây · Tân An',
  },
  {
    id: 2,
    title: '02 · Gặp gỡ bạn bè',
    paragraphs: [
      'Thêm một lựa chọn dịu dàng cho những cuộc hẹn muốn tìm sự gần gũi, yên tĩnh và nhẹ nhàng giữa phố thị.',
      'Trong ánh đèn vàng ấm trên nền gỗ mộc, bạn có thể nhâm nhi ly Trà Đào Cam Sả hoặc Trà Vải Hoa Hồng, chia sẻ đĩa Đậu Phụ Bằm Nấm Xào Xúc Bánh Đa và chậm rãi trò chuyện.',
    ],
    author: 'Góc tản mạn · Mộc Mây Chay',
  },
  {
    id: 3,
    title: '03 · Yêu thích món chay',
    paragraphs: [
      'Khám phá những trải nghiệm ẩm thực chay gần gũi theo sở thích riêng của bạn – từ bữa sáng Phở Chay nhẹ nhàng đến thực đơn trưa tối đủ đầy dinh dưỡng.',
      'Mộc Mây giữ trọn hương vị nguyên bản của Gạo Nông Sản, Nấm Việt và Sen Việt để bất kỳ ai, dù ăn chay trường hay mới làm quen, đều cảm thấy dễ chịu và vừa miệng.',
    ],
    author: 'Tinh hoa Ẩm thực Chay · Mộc Mây',
  },
  {
    id: 4,
    title: 'Đôi dòng tản mạn · Sống chậm',
    paragraphs: [
      'Một chút bình yên, một chút dịu dàng, để lòng mình nhẹ lại giữa những ngày vội vã.',
      'Mỗi món ăn tại Mộc Mây là một chút bình yên được gửi gắm vào trong bữa cơm, để giữa những bộn bề thường nhật, ta có thể ngồi xuống và dành cho mình một khoảng lặng thật êm.',
    ],
    author: 'Mộc Mây – Đường Hùng Vương, Long An',
  },
];

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')}đ`;
}
