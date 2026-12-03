import type { ChickenProduct, QuotationItem, Transaction } from '../types';

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrC5bDPG4SyOuyDV-hMTMJBwLCUBtiyaE5-zu5bzWtZeYTt7tdJwhtimxp4vZ-31avsUya4F5dbdMmQL-Z3Gjqnm2q7BCZRGy6bJCKQ9X58nx5ZX3jYLwH8L67HvRpLsTcsLsr5Q7BNaCvRuJmCttOtTrXmAC3DLyx_13g4QRvwVSAftntAohw_hbsxBfrCqgx3RzY5V8iRJ9QXSKs3Jr_A5wn4QC914fOaGAK7RL_iffhwR4IGQCSI1mAFT';

export const LEDGER_CATEGORIES = [
  'ขายส่งชิ้นส่วนไก่สด',
  'ขายไก่ย่างเขาสวนกวาง',
  'ขายไก่ขุนไหว้เจ้า',
  'ต้นทุนรับซื้อไก่สด',
  'ค่าขนส่ง/น้ำมันรถห้องเย็น',
  'ค่าบรรจุภัณฑ์/น้ำแข็ง',
  'ค่าแรง/อื่นๆ',
] as const;

export const DEFAULT_TXS: Transaction[] = [
  {
    id: 'tx-1',
    date: '2026-12-02',
    type: 'income',
    category: 'ขายส่งชิ้นส่วนไก่สด',
    note: 'ตลาดโชคอำนวย (อกลอกหนัง 120 กก.)',
    amount: 10080,
  },
  {
    id: 'tx-2',
    date: '2026-12-02',
    type: 'income',
    category: 'ขายไก่ย่างเขาสวนกวาง',
    note: 'ร้านส้มตำบางใหญ่ (หมักหนีบไม้ 20 ตัว)',
    amount: 2200,
  },
  {
    id: 'tx-3',
    date: '2026-12-01',
    type: 'expense',
    category: 'ค่าขนส่ง/น้ำมันรถห้องเย็น',
    note: 'เติมน้ำมันรถส่งของ สายบางพลี',
    amount: 1850,
  },
  {
    id: 'tx-4',
    date: '2026-12-01',
    type: 'income',
    category: 'ขายส่งชิ้นส่วนไก่สด',
    note: 'GO WHOLESALE (สะโพก + น่อง 200 กก.)',
    amount: 17500,
  },
];

export const PRODUCTS: ChickenProduct[] = [
  { id: '01', th: 'อกติดหนัง', en: 'Chicken Breast (Skin-On)', my: 'ကြက်ရင်ပုံ (အရေခွံပါ)', protein: 22, packKg: 5, priceKg: 74 },
  { id: '02', th: 'อกลอกหนัง', en: 'Skinless Chicken Breast', my: 'ကြက်ရင်ပုံ (အရေခွံခွာ)', protein: 24, packKg: 5, priceKg: 84 },
  { id: '03', th: 'สันใน', en: 'Chicken Tenderloin', my: 'ကြက်အတွင်းသား', protein: 25, packKg: 5, priceKg: 89 },
  { id: '04', th: 'ปีกเต็ม', en: 'Whole Chicken Wing', my: 'ကြက်တောင်ပံအပြည့်', protein: 19, packKg: 5, priceKg: 90 },
  { id: '05', th: 'ปีกบน', en: 'Wing Drumette', my: 'ကြက်တောင်ပံအပေါ်ပိုင်း', protein: 19, packKg: 5, priceKg: 79 },
  { id: '06', th: 'ปีกกลาง', en: 'Mid-Joint Wing', my: 'ကြက်တောင်ပံအလယ်ပိုင်း', protein: 19, packKg: 5, priceKg: 123 },
  { id: '07', th: 'ปีกปลาย', en: 'Wing Tip & Mid', my: 'ကြက်တောင်ပံအဖျား', protein: 17, packKg: 5, priceKg: 103 },
  { id: '08', th: 'ปลายปีก', en: 'Chicken Wing Tip', my: 'ကြက်တောင်ပံဖျား', protein: 16, packKg: 5, priceKg: 17 },
  { id: '09', th: 'น่องติดสะโพก', en: 'Whole Leg Quarter', my: 'ကြက်ပေါင်တစ်ခြမ်း', protein: 19, packKg: 5, priceKg: 87 },
  { id: '10', th: 'น่อง', en: 'Chicken Drumstick', my: 'ကြက်ပေါင်', protein: 19, packKg: 5, priceKg: 82 },
  { id: '11', th: 'สะโพก', en: 'Chicken Thigh', my: 'ကြက်တင်ပါး', protein: 18, packKg: 5, priceKg: 93 },
  { id: '12', th: 'โครง', en: 'Chicken Carcass / Frame', my: 'ကြက်ရိုး', protein: 15, packKg: 5, priceKg: 20 },
  { id: '13', th: 'ขาซี (A/AA)', en: 'Chicken Feet Grade A/AA', my: 'ကြက်ခြေထောက် (A/AA)', protein: 18, packKg: 5, priceKg: 47 },
  { id: '14', th: 'ข้อ (สั้น/เต็ม)', en: 'Chicken Joint / Knee', my: 'ကြက်အဆစ်', protein: 16, packKg: 5, priceKg: 57 },
  { id: '15', th: 'ขาบี', en: 'Chicken Feet Grade B', my: 'ကြက်ခြေထောက် (B)', protein: 19, packKg: 5, priceKg: 45 },
];

export const DEFAULT_QUOTE_ITEMS: QuotationItem[] = [
  { name: 'T-C4/5/6', pack: '10 KG', size: 'Unsize', price: 63 },
  { name: 'T-เนื้ออกเดี่ยว 5KG/ถุง', pack: '5 KG', size: 'Unsize', price: 74 },
  { name: 'T-เนื้ออกเดี่ยวลอกหนัง 5KG/ถุง', pack: '5 KG', size: 'Unsize', price: 84 },
  { name: 'T-สันใน 5KG/ถุง', pack: '5 KG', size: 'Unsize', price: 89 },
  { name: 'T-ปีกบน 5KG/ถุง', pack: '5 KG', size: 'Unsize', price: 79 },
  { name: 'T-ปีกปลาย 5KG/ถุง', pack: '5 KG', size: 'Unsize', price: 103 },
  { name: 'T-ปีกเต็ม 5KG/ถุง', pack: '5 KG', size: 'Unsize', price: 90 },
  { name: 'T-ปีกกลาง 5KG/ถุง', pack: '5 KG', size: 'Unsize', price: 123 },
  { name: 'T-ปลายปีก 5KG/ถุง', pack: '5 KG', size: 'Unsize', price: 17 },
  { name: 'T-น่อง 5KG/ถุง', pack: '5 KG', size: 'Unsize', price: 82 },
  { name: 'T-สะโพก 5KG/ถุง', pack: '5 KG', size: 'Unsize', price: 93 },
  { name: 'T-น่องติดสะโพก 5KG/ถุง (M)', pack: '5 KG', size: 'Unsize', price: 87 },
  { name: 'T-น่องติดสะโพกคัดไซส์ 5KG/ถุง (S/M/L/XL)', pack: '5 KG', size: '200-450 g/pcs.', price: 90 },
  { name: 'T-น่องติดสะโพกสับ 5KG/ถุง (M)', pack: '5 KG', size: 'Unsize', price: 90 },
  { name: 'T-ขาซี 5KG/ถุง', pack: '5 KG', size: 'Unsize', price: 47 },
  { name: 'T-ขาซี (ตัดเล็บ) 5KG/ถุง', pack: '5 KG', size: 'Unsize', price: 58 },
  { name: 'T-ข้อสั้น 5KG/ถุง', pack: '5 KG', size: 'Unsize', price: 57 },
  { name: 'T-โครง 5KG/ถุง', pack: '5 KG', size: 'Unsize', price: 20 },
  { name: 'T-เครื่องในผ่า (คัดใหญ่)', pack: '5 KG', size: 'Unsize', price: 56 },
  { name: 'T-เครื่องในผ่า', pack: '5 KG', size: 'Unsize', price: 55 },
  { name: 'T-ไก่สับแกง', pack: '5 KG', size: 'Unsize', price: 63 },
  { name: 'ไก่ย่างเขาสวนกวางผ่าอก (ไม่หมัก) ไซส์ 6-7-8-9', pack: '10 ตัว', size: 'ตามไซส์', price: 80 },
  { name: 'ไก่ย่างเขาสวนกวางตัดหัว/ตัดขา (ไม่หมัก) ไซส์ 6-7', pack: '10 ตัว', size: 'ตามไซส์', price: 90 },
  { name: 'ไก่ย่างเขาสวนกวาง (หมักหนีบไม้) ไซส์ 6-7-8-9', pack: '5 ตัว', size: 'ตามไซส์', price: 110 },
  { name: 'ไก่ย่างเขาสวนกวาง (หมักไม่หนีบไม้) ไซส์ 7', pack: '10 ตัว', size: 'ตามไซส์', price: 120 },
];
