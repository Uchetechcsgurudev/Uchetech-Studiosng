export interface Product {
  id: string;
  sku: string;
  name: string;
  category: 'Computers & Laptops' | 'Mobile & Power' | 'Audio & Gadgets' | 'Office & Paper' | 'Electrical';
  sellingPrice: number;
  costPrice: number;
  stock: number;
  minStockLevel: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  supplier: string;
  image: string;
  lastUpdated: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  totalPurchases: number;
  lastPurchase: string;
  status: 'Active' | 'VIP' | 'Inactive';
  address: string;
  outstandingBalance: number;
  invoicesCount: number;
}

export interface Supplier {
  id: string;
  company: string;
  contactPerson: string;
  phone: string;
  email: string;
  productsSupplied: number;
  outstandingBalance: number;
  status: 'Active' | 'Pending';
  address: string;
}

export interface SaleTransaction {
  id: string;
  invoiceNumber: string;
  customerName: string;
  itemsCount: number;
  items: { name: string; quantity: number; unitPrice: number; total: number }[];
  subtotal: number;
  discount: number;
  tax: number;
  totalAmount: number;
  paymentMethod: 'Cash' | 'Card' | 'Bank Transfer';
  status: 'Completed' | 'Pending' | 'Cancelled' | 'Refunded';
  date: string;
  cashier: string;
}

export interface Expense {
  id: string;
  title: string;
  category: 'Rent' | 'Transportation' | 'Utilities' | 'Marketing' | 'Salaries' | 'Maintenance' | 'Other';
  amount: number;
  date: string;
  description: string;
  recordedBy: string;
}

export interface StockFlowUser {
  id: string;
  name: string;
  email: string;
  role: 'Administrator' | 'Manager' | 'Cashier' | 'Inventory Officer';
  status: 'Active' | 'Suspended';
  lastLogin: string;
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    sku: 'HP-LAP-15-I5',
    name: 'HP Laptop 15 (Intel Core i5, 16GB RAM, 512GB SSD)',
    category: 'Computers & Laptops',
    sellingPrice: 485000,
    costPrice: 420000,
    stock: 8,
    minStockLevel: 5,
    status: 'In Stock',
    supplier: 'TechWorld Nigeria',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=400',
    lastUpdated: '2026-09-24'
  },
  {
    id: 'prod-2',
    sku: 'LOG-M185-WL',
    name: 'Logitech M185 Wireless Optical Mouse',
    category: 'Computers & Laptops',
    sellingPrice: 9500,
    costPrice: 6800,
    stock: 42,
    minStockLevel: 15,
    status: 'In Stock',
    supplier: 'Digital Supply Hub',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=400',
    lastUpdated: '2026-09-25'
  },
  {
    id: 'prod-3',
    sku: 'KBD-USB-ERG',
    name: 'USB Ergonomic Office Keyboard with Number Pad',
    category: 'Computers & Laptops',
    sellingPrice: 12000,
    costPrice: 8500,
    stock: 24,
    minStockLevel: 10,
    status: 'In Stock',
    supplier: 'Digital Supply Hub',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=400',
    lastUpdated: '2026-09-22'
  },
  {
    id: 'prod-4',
    sku: 'ORA-PB-20000',
    name: 'Oraimo 20000mAh Dual Fast Charge Power Bank',
    category: 'Mobile & Power',
    sellingPrice: 28500,
    costPrice: 22000,
    stock: 14,
    minStockLevel: 20,
    status: 'Low Stock',
    supplier: 'Prime Distributors',
    image: 'https://images.unsplash.com/photo-1609592424368-8094916a2444?auto=format&fit=crop&q=80&w=400',
    lastUpdated: '2026-09-26'
  },
  {
    id: 'prod-5',
    sku: 'ZLT-SPK-S32',
    name: 'Zealot S32 Portable Bluetooth Speaker (Bass Boost)',
    category: 'Audio & Gadgets',
    sellingPrice: 18500,
    costPrice: 13500,
    stock: 18,
    minStockLevel: 8,
    status: 'In Stock',
    supplier: 'Prime Distributors',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=400',
    lastUpdated: '2026-09-20'
  },
  {
    id: 'prod-6',
    sku: 'CHG-65W-TYPEC',
    name: '65W GaN Fast Charger with Dual Type-C Cable',
    category: 'Mobile & Power',
    sellingPrice: 16000,
    costPrice: 11000,
    stock: 6,
    minStockLevel: 15,
    status: 'Low Stock',
    supplier: 'Prime Distributors',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&q=80&w=400',
    lastUpdated: '2026-09-26'
  },
  {
    id: 'prod-7',
    sku: 'SND-USB-64GB',
    name: 'SanDisk Ultra 64GB USB 3.0 Flash Drive',
    category: 'Computers & Laptops',
    sellingPrice: 7500,
    costPrice: 5200,
    stock: 55,
    minStockLevel: 25,
    status: 'In Stock',
    supplier: 'Digital Supply Hub',
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&q=80&w=400',
    lastUpdated: '2026-09-21'
  },
  {
    id: 'prod-8',
    sku: 'HP-LSR-P1102',
    name: 'HP LaserJet Pro Mono Office Printer',
    category: 'Office & Paper',
    sellingPrice: 195000,
    costPrice: 165000,
    stock: 3,
    minStockLevel: 4,
    status: 'Low Stock',
    supplier: 'TechWorld Nigeria',
    image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=400',
    lastUpdated: '2026-09-25'
  },
  {
    id: 'prod-9',
    sku: 'DBL-A4-80GSM',
    name: 'Double A A4 Copy Paper 80gsm (Box of 5 Reams)',
    category: 'Office & Paper',
    sellingPrice: 32000,
    costPrice: 26500,
    stock: 38,
    minStockLevel: 15,
    status: 'In Stock',
    supplier: 'Prime Distributors',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&q=80&w=400',
    lastUpdated: '2026-09-23'
  },
  {
    id: 'prod-10',
    sku: 'EXT-6WAY-SURGE',
    name: '6-Way Heavy Duty Extension Box with Surge Protector',
    category: 'Electrical',
    sellingPrice: 14500,
    costPrice: 10200,
    stock: 22,
    minStockLevel: 10,
    status: 'In Stock',
    supplier: 'Digital Supply Hub',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400',
    lastUpdated: '2026-09-18'
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Emeka Stores',
    phone: '+234 803 456 7890',
    email: 'emeka.stores@biz.ng',
    totalPurchases: 1850000,
    lastPurchase: '2026-09-26',
    status: 'VIP',
    address: 'Shop 14, UTC Commercial Complex, Area 10, Garki, Abuja',
    outstandingBalance: 0,
    invoicesCount: 12
  },
  {
    id: 'cust-2',
    name: 'Bright Ventures Ltd',
    phone: '+234 810 234 5671',
    email: 'procurement@brightventures.ng',
    totalPurchases: 2420000,
    lastPurchase: '2026-09-24',
    status: 'VIP',
    address: 'Plot 418, Constitution Avenue, Central Business District, Abuja',
    outstandingBalance: 120000,
    invoicesCount: 8
  },
  {
    id: 'cust-3',
    name: 'Amaka Enterprise',
    phone: '+234 802 888 1122',
    email: 'amaka.enterprise@gmail.com',
    totalPurchases: 940000,
    lastPurchase: '2026-09-25',
    status: 'Active',
    address: 'Suit 4B, Wuse 2 Plaza, Aminu Kano Crescent, Abuja',
    outstandingBalance: 0,
    invoicesCount: 6
  },
  {
    id: 'cust-4',
    name: 'Uche Retail Solutions',
    phone: '+234 814 999 3344',
    email: 'retail@uchetechstudiosng.com.ng',
    totalPurchases: 1450000,
    lastPurchase: '2026-09-22',
    status: 'Active',
    address: 'Banex Plaza, VOB Block, Wuse 2, Abuja',
    outstandingBalance: 0,
    invoicesCount: 9
  },
  {
    id: 'cust-5',
    name: 'Prime Office Supplies',
    phone: '+234 805 777 6655',
    email: 'orders@primeoffices.ng',
    totalPurchases: 800000,
    lastPurchase: '2026-09-18',
    status: 'Active',
    address: 'Garki Model Market, Block C, Abuja',
    outstandingBalance: 45000,
    invoicesCount: 5
  }
];

export const INITIAL_SUPPLIERS: Supplier[] = [
  {
    id: 'sup-1',
    company: 'TechWorld Nigeria Ltd',
    contactPerson: 'Alhaji Bashir Mohammed',
    phone: '+234 803 111 2233',
    email: 'sales@techworldng.com',
    productsSupplied: 24,
    outstandingBalance: 450000,
    status: 'Active',
    address: 'Computer Village, Ikeja, Lagos (Abuja Depot: Idu Industrial Area)'
  },
  {
    id: 'sup-2',
    company: 'Prime Distributors Abuja',
    contactPerson: 'Chief Kevin Okeke',
    phone: '+234 802 444 8899',
    email: 'kevin@primedist.com.ng',
    productsSupplied: 48,
    outstandingBalance: 180000,
    status: 'Active',
    address: 'Warehouse 9, Dei-Dei Building Materials Market, Abuja'
  },
  {
    id: 'sup-3',
    company: 'Digital Supply Hub',
    contactPerson: 'Mrs. Stella Adeleke',
    phone: '+234 810 555 7711',
    email: 'orders@digitalsupplyhub.ng',
    productsSupplied: 32,
    outstandingBalance: 0,
    status: 'Active',
    address: 'Plot 120, Jabi Commercial District, Abuja'
  }
];

export const INITIAL_TRANSACTIONS: SaleTransaction[] = [
  {
    id: 'tx-1',
    invoiceNumber: 'INV-2026-00125',
    customerName: 'Emeka Stores',
    itemsCount: 3,
    items: [
      { name: 'HP Laptop 15 (Core i5)', quantity: 1, unitPrice: 485000, total: 485000 },
      { name: 'Logitech M185 Mouse', quantity: 2, unitPrice: 9500, total: 19000 }
    ],
    subtotal: 504000,
    discount: 10000,
    tax: 37050,
    totalAmount: 531050,
    paymentMethod: 'Bank Transfer',
    status: 'Completed',
    date: '2026-09-26 11:42 AM',
    cashier: 'Ikechukwu Uche (Admin)'
  },
  {
    id: 'tx-2',
    invoiceNumber: 'INV-2026-00124',
    customerName: 'Amaka Enterprise',
    itemsCount: 5,
    items: [
      { name: 'Oraimo 20000mAh Power Bank', quantity: 3, unitPrice: 28500, total: 85500 },
      { name: '65W Fast Charger', quantity: 2, unitPrice: 16000, total: 32000 }
    ],
    subtotal: 117500,
    discount: 0,
    tax: 8812,
    totalAmount: 126312,
    paymentMethod: 'Card',
    status: 'Completed',
    date: '2026-09-26 10:15 AM',
    cashier: 'Chiamaka N. (Cashier)'
  },
  {
    id: 'tx-3',
    invoiceNumber: 'INV-2026-00123',
    customerName: 'Walk-in Client',
    itemsCount: 1,
    items: [
      { name: 'SanDisk 64GB Flash Drive', quantity: 2, unitPrice: 7500, total: 15000 }
    ],
    subtotal: 15000,
    discount: 0,
    tax: 1125,
    totalAmount: 16125,
    paymentMethod: 'Cash',
    status: 'Completed',
    date: '2026-09-26 09:30 AM',
    cashier: 'Chiamaka N. (Cashier)'
  },
  {
    id: 'tx-4',
    invoiceNumber: 'INV-2026-00122',
    customerName: 'Bright Ventures Ltd',
    itemsCount: 10,
    items: [
      { name: 'Double A A4 Copy Paper (Box)', quantity: 5, unitPrice: 32000, total: 160000 },
      { name: '6-Way Extension Box', quantity: 4, unitPrice: 14500, total: 58000 }
    ],
    subtotal: 218000,
    discount: 8000,
    tax: 15750,
    totalAmount: 225750,
    paymentMethod: 'Bank Transfer',
    status: 'Completed',
    date: '2026-09-25 04:45 PM',
    cashier: 'Ikechukwu Uche (Admin)'
  }
];

export const INITIAL_EXPENSES: Expense[] = [
  {
    id: 'exp-1',
    title: 'Showroom Generator Diesel Refill (100 Litres)',
    category: 'Utilities',
    amount: 135000,
    date: '2026-09-24',
    description: '100 Litres AGO for central backup power during grid outage.',
    recordedBy: 'Admin'
  },
  {
    id: 'exp-2',
    title: 'Inter-State Logistics: Lagos to Abuja Cargo',
    category: 'Transportation',
    amount: 45000,
    date: '2026-09-22',
    description: 'Waybill delivery of HP printers & accessories from Ikeja.',
    recordedBy: 'Inventory Officer'
  },
  {
    id: 'exp-3',
    title: 'Monthly High-Speed Fiber Internet Subscription',
    category: 'Utilities',
    amount: 40000,
    date: '2026-09-20',
    description: 'Office optical fiber link renewal.',
    recordedBy: 'Admin'
  },
  {
    id: 'exp-4',
    title: 'Showroom Security & Service Charge Q3',
    category: 'Rent',
    amount: 150000,
    date: '2026-09-15',
    description: 'Quarterly facility management fee.',
    recordedBy: 'Admin'
  }
];

export const INITIAL_USERS: StockFlowUser[] = [
  {
    id: 'usr-1',
    name: 'Ikechukwu Uche Jemimah',
    email: 'admin@stockflow.local',
    role: 'Administrator',
    status: 'Active',
    lastLogin: 'Just now'
  },
  {
    id: 'usr-2',
    name: 'Chinedu Eze',
    email: 'manager@stockflow.local',
    role: 'Manager',
    status: 'Active',
    lastLogin: '2 hours ago'
  },
  {
    id: 'usr-3',
    name: 'Chiamaka Nnamdi',
    email: 'cashier@stockflow.local',
    role: 'Cashier',
    status: 'Active',
    lastLogin: 'Today, 08:30 AM'
  },
  {
    id: 'usr-4',
    name: 'Tunde Bakare',
    email: 'inventory@stockflow.local',
    role: 'Inventory Officer',
    status: 'Active',
    lastLogin: 'Yesterday'
  }
];
