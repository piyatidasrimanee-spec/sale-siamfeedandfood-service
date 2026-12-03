import type { LangCode } from '../types';

export interface TranslationDict {
  brandName: string;
  brandSub: string;
  navLedger: string;
  navProducts: string;
  navQuotation: string;
  navLedgerShort: string;
  navProductsShort: string;
  navQuotationShort: string;
  signInBtn: string;
  // Ledger
  ledgerTitle: string;
  ledgerDesc: string;
  localSaved: string;
  kpiIncome: string;
  kpiExpense: string;
  kpiBalance: string;
  formTitle: string;
  typeIncome: string;
  typeExpense: string;
  labelDate: string;
  labelCategory: string;
  labelNote: string;
  notePlaceholder: string;
  labelAmount: string;
  btnSave: string;
  filterAll: string;
  searchTxPlaceholder: string;
  colDate: string;
  colDetail: string;
  colType: string;
  colAmount: string;
  colAction: string;
  emptyLedger: string;
  // Catalog
  catalogTitle: string;
  catalogDesc: string;
  searchProdPlaceholder: string;
  cartTitle: string;
  customerLabel: string;
  customerPlaceholder: string;
  discountBannerText: string;
  totalWeight: string;
  subtotalLabel: string;
  discountLabel: string;
  totalAmount: string;
  btnRecordIncome: string;
  btnMakeQuote: string;
  protein: string;
  per100g: string;
  bag: string;
  add: string;
  unitKg: string;
  defaultCustomer: string;
  emptyCartText: string;
  viewPosterBtn: string;
  galleryTitle: string;
  galleryDesc: string;
  closePreview: string;
  // Quotation
  quoteTitle: string;
  quoteDesc: string;
  btnSaveQuote: string;
  btnPrintQuote: string;
  docBadge: string;
  lblCustomer: string;
  lblPeriod: string;
  lblDocDate: string;
  tierBanner: string;
  tier100Badge: string;
  tier200Badge: string;
  colItem: string;
  colPack: string;
  colSize: string;
  colPrice: string;
  termsTitle: string;
  quoteSavedMsg: string;
  // Auth
  backToApp: string;
  authTitle: string;
  authDesc: string;
  emailLabel: string;
  btnGoogleSignIn: string;
  signOut: string;
  authConnectedNote: string;
}

export const I18N: Record<LangCode, TranslationDict> = {
  th: {
    brandName: 'บริษัท ไก่นำโชค จำกัด',
    brandSub: 'Siam Feed & Food • sale-feed-sg',
    navLedger: 'รายรับ-รายจ่าย',
    navProducts: 'เลือกซื้อสินค้า',
    navQuotation: 'ใบเสนอราคา',
    navLedgerShort: 'รายรับ-จ่าย',
    navProductsShort: 'สั่งซื้อสินค้า',
    navQuotationShort: 'ใบเสนอราคา',
    signInBtn: 'Gmail Sync',
    ledgerTitle: 'บันทึกรายรับ-รายจ่าย',
    ledgerDesc: 'บันทึกยอดขายเนื้อไก่และค่าใช้จ่ายประจำวัน เก็บในเครื่องอัตโนมัติและซิงค์ขึ้น Firebase (sale-feed-sg)',
    localSaved: 'บันทึกในเครื่องแล้ว',
    kpiIncome: 'รายรับรวม (Income)',
    kpiExpense: 'รายจ่ายรวม (Expense)',
    kpiBalance: 'กำไรสุทธิ (Net Balance)',
    formTitle: 'เพิ่มรายการใหม่',
    typeIncome: 'รายรับ',
    typeExpense: 'รายจ่าย',
    labelDate: 'วันที่',
    labelCategory: 'หมวดหมู่',
    labelNote: 'รายละเอียด / ลูกค้า',
    notePlaceholder: 'เช่น ร้านข้าวมันไก่เจ๊พร (50 กก.)',
    labelAmount: 'จำนวนเงิน (บาท)',
    btnSave: 'บันทึกรายการ',
    filterAll: 'ทั้งหมด',
    searchTxPlaceholder: 'ค้นหารายการ...',
    colDate: 'วันที่',
    colDetail: 'รายการ',
    colType: 'ประเภท',
    colAmount: 'จำนวนเงิน',
    colAction: 'จัดการ',
    emptyLedger: 'ไม่พบรายการที่ตรงกับเงื่อนไข',
    catalogTitle: 'เลือกซื้อสินค้าชิ้นส่วนไก่นำโชค',
    catalogDesc: 'อ้างอิงข้อมูลชิ้นส่วนไก่สดโปรตีนสูง 15 รายการจาก price.jpg และราคาขายส่งมาตรฐาน',
    searchProdPlaceholder: 'ค้นหาชิ้นส่วนไก่...',
    cartTitle: 'รายการสั่งซื้อ',
    customerLabel: 'ชื่อลูกค้า / ร้านค้า',
    customerPlaceholder: 'เช่น ร้านข้าวมันไก่เจ๊พร',
    discountBannerText: 'ส่วนลดปริมาณ: 100+ kg ลด 5% • 200+ kg ลด 7%',
    totalWeight: 'น้ำหนักรวม',
    subtotalLabel: 'ราคาก่อนส่วนลด',
    discountLabel: 'ส่วนลดตามปริมาณ',
    totalAmount: 'ยอดรวมสุทธิ',
    btnRecordIncome: 'บันทึกรายรับเข้าบัญชี',
    btnMakeQuote: 'นำไปสร้างใบเสนอราคา',
    protein: 'โปรตีน',
    per100g: 'ก./100ก.',
    bag: 'ถุง (5 กก.)',
    add: 'เพิ่มลงตะกร้า',
    unitKg: 'กก.',
    defaultCustomer: 'ลูกค้าทั่วไป',
    emptyCartText: 'ยังไม่มีสินค้าในตะกร้า',
    viewPosterBtn: 'ดูโปสเตอร์ (price.jpg)',
    galleryTitle: 'ภาพสินค้าและโปรโมชันแนะนำ',
    galleryDesc: 'คลิกที่ภาพเพื่อดูรายละเอียดขนาดเต็ม',
    closePreview: 'ปิดหน้าต่าง',
    quoteTitle: 'สร้างใบเสนอราคา (ต้นแบบ เสนอราคา 69)',
    quoteDesc: 'ปรับแก้ราคาและเงื่อนไขสำหรับลูกค้า พร้อมบันทึกเก็บในเครื่องและซิงค์ขึ้น Firebase',
    btnSaveQuote: 'บันทึกใบเสนอราคา',
    btnPrintQuote: 'พิมพ์เอกสาร',
    docBadge: 'ประกาศราคาชิ้นส่วนไก่ชำแหละ',
    lblCustomer: 'เรียน / ชื่อลูกค้า',
    lblPeriod: 'รอบราคาที่มีผลบังคับใช้',
    lblDocDate: 'วันที่ออกเอกสาร',
    tierBanner: 'ช่วงราคาส่วนลดตามปริมาณการสั่งซื้อ:',
    tier100Badge: 'ซื้อ 100 kg ขึ้นไป ลด 5%',
    tier200Badge: 'ซื้อ 200 kg ขึ้นไป ลด 7%',
    colItem: 'รายการสินค้า',
    colPack: 'Packaging',
    colSize: 'ไซส์',
    colPrice: 'ราคาปกติ (บาท/กก.)',
    termsTitle: 'หมายเหตุและเงื่อนไขการสั่งซื้อ:',
    quoteSavedMsg: 'บันทึกใบเสนอราคาลงในเครื่องเรียบร้อยแล้ว (ข้อมูลไม่หายเมื่อปิด-เปิดใหม่)',
    backToApp: 'กลับหน้าหลัก',
    authTitle: 'เข้าสู่ระบบด้วย Gmail',
    authDesc: 'เชื่อมต่อบัญชี Google เพื่อซิงค์ข้อมูลรายรับ-รายจ่ายและใบเสนอราคาไปยัง Firebase',
    emailLabel: 'บัญชี Gmail',
    btnGoogleSignIn: 'เข้าสู่ระบบด้วย Gmail (sale-feed-sg)',
    signOut: 'ออกจากระบบ',
    authConnectedNote: 'เชื่อมต่อกับ Firebase project: sale-feed-sg และบันทึกข้อมูลในเครื่องแล้ว',
  },
  en: {
    brandName: 'Kai Num Chok Co., Ltd.',
    brandSub: 'Siam Feed & Food • sale-feed-sg',
    navLedger: 'Income & Expense',
    navProducts: 'Order Products',
    navQuotation: 'Quotations',
    navLedgerShort: 'Ledger',
    navProductsShort: 'Products',
    navQuotationShort: 'Quote',
    signInBtn: 'Gmail Sync',
    ledgerTitle: 'Income & Expense Ledger',
    ledgerDesc: 'Track daily poultry sales and expenses with automatic local persistence and Firebase (sale-feed-sg) sync.',
    localSaved: 'Saved Locally',
    kpiIncome: 'Total Income',
    kpiExpense: 'Total Expense',
    kpiBalance: 'Net Balance',
    formTitle: 'New Entry',
    typeIncome: 'Income',
    typeExpense: 'Expense',
    labelDate: 'Date',
    labelCategory: 'Category',
    labelNote: 'Description / Customer',
    notePlaceholder: 'e.g. Jae Porn Chicken Rice (50 kg)',
    labelAmount: 'Amount (THB)',
    btnSave: 'Save Entry',
    filterAll: 'All',
    searchTxPlaceholder: 'Search entries...',
    colDate: 'Date',
    colDetail: 'Description',
    colType: 'Type',
    colAmount: 'Amount',
    colAction: 'Action',
    emptyLedger: 'No matching entries found',
    catalogTitle: 'Fresh Chicken Cuts Catalog',
    catalogDesc: '15 high-protein chicken cuts from price.jpg with standard wholesale bag pricing.',
    searchProdPlaceholder: 'Search chicken cuts...',
    cartTitle: 'Current Order',
    customerLabel: 'Customer / Shop Name',
    customerPlaceholder: 'e.g. Jae Porn Chicken Rice',
    discountBannerText: 'Volume discount: 100+ kg 5% off • 200+ kg 7% off',
    totalWeight: 'Total Weight',
    subtotalLabel: 'Subtotal',
    discountLabel: 'Volume Discount',
    totalAmount: 'Net Total',
    btnRecordIncome: 'Record as Income',
    btnMakeQuote: 'Build Quotation',
    protein: 'Protein',
    per100g: 'g/100g',
    bag: 'Bag (5 kg)',
    add: 'Add Bag',
    unitKg: 'kg',
    defaultCustomer: 'Walk-in Customer',
    emptyCartText: 'No items in order yet',
    viewPosterBtn: 'View Price Poster',
    galleryTitle: 'Product Showcase & Promotions',
    galleryDesc: 'Click any image to view full details',
    closePreview: 'Close',
    quoteTitle: 'Quotation Builder (Template 69)',
    quoteDesc: 'Edit wholesale chicken prices and customer terms, saved locally and synced to Firebase.',
    btnSaveQuote: 'Save Quotation',
    btnPrintQuote: 'Print / PDF',
    docBadge: 'Wholesale Chicken Price Quotation',
    lblCustomer: 'Customer Name',
    lblPeriod: 'Effective Period',
    lblDocDate: 'Issue Date',
    tierBanner: 'Volume purchase discount tiers:',
    tier100Badge: 'Order 100+ kg: 5% off',
    tier200Badge: 'Order 200+ kg: 7% off',
    colItem: 'Product Item',
    colPack: 'Packaging',
    colSize: 'Size',
    colPrice: 'Price (THB/kg)',
    termsTitle: 'Terms & Conditions:',
    quoteSavedMsg: 'Quotation saved locally (persists across browser restarts).',
    backToApp: 'Back to Ledger',
    authTitle: 'Sign in with Gmail',
    authDesc: 'Connect your Google account to sync ledger entries and quotations to Firebase.',
    emailLabel: 'Gmail Address',
    btnGoogleSignIn: 'Sign in with Gmail (sale-feed-sg)',
    signOut: 'Sign out',
    authConnectedNote: 'Connected to Firebase project: sale-feed-sg with local persistence enabled.',
  },
  my: {
    brandName: 'Kai Num Chok Co., Ltd.',
    brandSub: 'Siam Feed & Food • sale-feed-sg',
    navLedger: 'ဝင်ငွေ-ထွက်ငွေ',
    navProducts: 'ကြက်သားမှာယူရန်',
    navQuotation: 'ဈေးနှုန်းလွှာ',
    navLedgerShort: 'စာရင်း',
    navProductsShort: 'ကုန်ပစ္စည်း',
    navQuotationShort: 'ဈေးနှုန်း',
    signInBtn: 'Gmail ချိတ်ဆက်',
    ledgerTitle: 'နေ့စဉ် ဝင်ငွေနှင့် ထွက်ငွေ စာရင်း',
    ledgerDesc: 'ကြက်သားအရောင်းနှင့် ကုန်ကျစရိတ်များကို စက်ထဲတွင် သိမ်းဆည်းပြီး Firebase (sale-feed-sg) သို့ ချိတ်ဆက်ပါ။',
    localSaved: 'စက်ထဲတွင် သိမ်းပြီး',
    kpiIncome: 'စုစုပေါင်း ဝင်ငွေ',
    kpiExpense: 'စုစုပေါင်း ထွက်ငွေ',
    kpiBalance: 'အသားတင် အမြတ်',
    formTitle: 'စာရင်းအသစ်ထည့်ရန်',
    typeIncome: 'ဝင်ငွေ',
    typeExpense: 'ထွက်ငွေ',
    labelDate: 'ရက်စွဲ',
    labelCategory: 'အမျိုးအစား',
    labelNote: 'အကြောင်းအရာ / ဖောက်သည်',
    notePlaceholder: 'ဥပမာ - ကြက်ဆီထမင်းဆိုင် (50 kg)',
    labelAmount: 'ငွေပမာဏ (ဘတ်)',
    btnSave: 'စာရင်းသိမ်းမည်',
    filterAll: 'အားလုံး',
    searchTxPlaceholder: 'စာရင်းရှာဖွေရန်...',
    colDate: 'ရက်စွဲ',
    colDetail: 'အကြောင်းအရာ',
    colType: 'အမျိုးအစား',
    colAmount: 'ပမာဏ',
    colAction: 'လုပ်ဆောင်ချက်',
    emptyLedger: 'ကိုက်ညီသော စာရင်းမရှိပါ',
    catalogTitle: 'ကြက်သားအစိတ်အပိုင်းများ မှာယူရန်',
    catalogDesc: 'price.jpg မှ ပရိုတင်းမြင့် ကြက်သား ၁၅ မျိုးနှင့် လက်ကားဈေးနှုန်းများ။',
    searchProdPlaceholder: 'ကြက်သားအမျိုးအစား ရှာရန်...',
    cartTitle: 'မှာယူမှုစာရင်း',
    customerLabel: 'ဖောက်သည် / ဆိုင်အမည်',
    customerPlaceholder: 'ဥပမာ - ကြက်ဆီထမင်းဆိုင်',
    discountBannerText: 'အရေအတွက်လျှော့ဈေး: 100+ kg 5% • 200+ kg 7%',
    totalWeight: 'စုစုပေါင်း အလေးချိန်',
    subtotalLabel: 'လျှော့ဈေးမတိုင်မီ',
    discountLabel: 'ပမာဏအလိုက် လျှော့ဈေး',
    totalAmount: 'စုစုပေါင်း ကျသင့်ငွေ',
    btnRecordIncome: 'ဝင်ငွေစာရင်းသွင်းမည်',
    btnMakeQuote: 'ဈေးနှုန်းလွှာပြုလုပ်မည်',
    protein: 'ပရိုတင်း',
    per100g: 'g/100g',
    bag: 'အိတ် (5 kg)',
    add: 'ခြင်းထဲထည့်',
    unitKg: 'ကီလို',
    defaultCustomer: 'ပုံမှန်ဖောက်သည်',
    emptyCartText: 'မှာယူထားသော ပစ္စည်းမရှိသေးပါ',
    viewPosterBtn: 'ဈေးနှုန်းပိုစတာကြည့်ရန်',
    galleryTitle: 'ကုန်ပစ္စည်းဓာတ်ပုံများနှင့် ပရိုမိုးရှင်းများ',
    galleryDesc: 'ပုံအပြည့်ကြည့်ရန် နှိပ်ပါ',
    closePreview: 'ပိတ်မည်',
    quoteTitle: 'ဈေးနှုန်းလွှာ ပြုလုပ်ရန် (ပုံစံ 69)',
    quoteDesc: 'ဖောက်သည်အတွက် ကြက်သားဈေးနှုန်းများကို ပြင်ဆင်ပြီး စက်ထဲတွင် သိမ်းဆည်းပါ။',
    btnSaveQuote: 'ဈေးနှုန်းလွှာ သိမ်းမည်',
    btnPrintQuote: 'ပရင့်ထုတ်ရန်',
    docBadge: 'ကြက်သားအစိတ်အပိုင်း ဈေးနှုန်းလွှာ',
    lblCustomer: 'ဖောက်သည်အမည်',
    lblPeriod: 'အကျုံးဝင်သည့်ရက်',
    lblDocDate: 'ထုတ်ပေးသည့်ရက်',
    tierBanner: 'မှာယူမှုပမာဏအလိုက် လျှော့ဈေးနှုန်းထားများ:',
    tier100Badge: '100 kg အထက် 5% လျှော့',
    tier200Badge: '200 kg အထက် 7% လျှော့',
    colItem: 'ကုန်ပစ္စည်းအမည်',
    colPack: 'ထုပ်ပိုးမှု',
    colSize: 'အရွယ်အစား',
    colPrice: 'ဈေးနှုန်း (ဘတ်/ကီလို)',
    termsTitle: 'စည်းကမ်းချက်များ:',
    quoteSavedMsg: 'ဈေးနှုန်းလွှာကို စက်ထဲတွင် သိမ်းဆည်းပြီးပါပြီ။',
    backToApp: 'ပင်မစာမျက်နှာသို့',
    authTitle: 'Gmail ဖြင့် ဝင်ရောက်ရန်',
    authDesc: 'စာရင်းများနှင့် ဈေးနှုန်းလွှာများကို Firebase သို့ ချိတ်ဆက်သိမ်းဆည်းပါ။',
    emailLabel: 'Gmail လိပ်စာ',
    btnGoogleSignIn: 'Gmail ဖြင့် ဝင်မည် (sale-feed-sg)',
    signOut: 'ထွက်မည်',
    authConnectedNote: 'Firebase project: sale-feed-sg နှင့် ချိတ်ဆက်ပြီး စက်ထဲတွင် သိမ်းဆည်းထားပါသည်။',
  },
};
