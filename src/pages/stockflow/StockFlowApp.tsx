import React, { useState } from 'react';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Boxes,
  Layers,
  Users,
  Truck,
  TrendingUp,
  Receipt,
  FileText,
  CreditCard,
  BarChart3,
  Shield,
  Settings,
  Search,
  Plus,
  Trash2,
  Edit,
  Eye,
  Download,
  Printer,
  CheckCircle2,
  AlertTriangle,
  Menu,
  X,
  LogOut,
  Bell,
  RefreshCw,
  Wallet,
  DollarSign,
  ChevronRight,
  ArrowRight,
  Filter,
  Send,
  Building2,
  Calendar,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import {
  INITIAL_PRODUCTS,
  INITIAL_CUSTOMERS,
  INITIAL_SUPPLIERS,
  INITIAL_TRANSACTIONS,
  INITIAL_EXPENSES,
  INITIAL_USERS,
  Product,
  Customer,
  Supplier,
  SaleTransaction,
  Expense,
  StockFlowUser
} from './StockFlowData';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface StockFlowAppProps {
  initialRole?: 'admin' | 'manager' | 'cashier' | 'inventory';
  onBackToLanding: () => void;
}

export const StockFlowApp: React.FC<StockFlowAppProps> = ({
  initialRole = 'admin',
  onBackToLanding
}) => {
  // Navigation & Role State
  const [role, setRole] = useState<'admin' | 'manager' | 'cashier' | 'inventory'>(initialRole);
  const [activeTab, setActiveTab] = useState<string>(initialRole === 'cashier' ? 'pos' : 'dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // App Data State
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
  const [transactions, setTransactions] = useState<SaleTransaction[]>(INITIAL_TRANSACTIONS);
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [users, setUsers] = useState<StockFlowUser[]>(INITIAL_USERS);

  // POS State
  const [posCategory, setPosCategory] = useState<string>('All');
  const [posSearch, setPosSearch] = useState<string>('');
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([
    { product: INITIAL_PRODUCTS[0], quantity: 1 },
    { product: INITIAL_PRODUCTS[1], quantity: 2 }
  ]);
  const [posPaymentMethod, setPosPaymentMethod] = useState<'Cash' | 'Card' | 'Bank Transfer'>('Bank Transfer');
  const [posSelectedCustomer, setPosSelectedCustomer] = useState<string>('Emeka Stores');
  const [applyVat, setApplyVat] = useState(true);
  const [posDiscount, setPosDiscount] = useState<number>(10000);
  const [completedSaleModal, setCompletedSaleModal] = useState<SaleTransaction | null>(null);

  // Inventory & Product Filters
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('All');
  const [inventoryOnlyLowStock, setInventoryOnlyLowStock] = useState(false);

  // Modals State
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    sku: '',
    category: 'Computers & Laptops' as Product['category'],
    costPrice: 0,
    sellingPrice: 0,
    stock: 0,
    supplier: 'TechWorld Nigeria',
    minStockLevel: 5
  });

  const [showAddCustomerModal, setShowAddCustomerModal] = useState(false);
  const [newCustomer, setNewCustomer] = useState({ name: '', phone: '', email: '', address: '' });

  const [showAddSupplierModal, setShowAddSupplierModal] = useState(false);
  const [newSupplier, setNewSupplier] = useState({ company: '', contactPerson: '', phone: '', email: '', address: '' });

  const [showRecordExpenseModal, setShowRecordExpenseModal] = useState(false);
  const [newExpense, setNewExpense] = useState({
    title: '',
    category: 'Utilities' as Expense['category'],
    amount: 0,
    description: ''
  });

  const [selectedInvoice, setSelectedInvoice] = useState<SaleTransaction | null>(null);
  const [selectedCustomerProfile, setSelectedCustomerProfile] = useState<Customer | null>(null);

  // Toast Helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Cart Calculations
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.product.sellingPrice * item.quantity), 0);
  const cartTax = applyVat ? Math.round(cartSubtotal * 0.075) : 0;
  const cartTotal = Math.max(0, cartSubtotal - posDiscount + cartTax);

  // POS Add to Cart
  const handleAddToCart = (product: Product) => {
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.product.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
    showToast(`Added ${product.name} to cart`);
  };

  // POS Complete Sale
  const handleCompleteSale = () => {
    if (cart.length === 0) {
      showToast('Cannot checkout with an empty cart.');
      return;
    }

    const newInvoice: SaleTransaction = {
      id: `tx-${Date.now()}`,
      invoiceNumber: `INV-2026-00${transactions.length + 126}`,
      customerName: posSelectedCustomer || 'Walk-in Client',
      itemsCount: cart.reduce((acc, i) => acc + i.quantity, 0),
      items: cart.map(i => ({
        name: i.product.name,
        quantity: i.quantity,
        unitPrice: i.product.sellingPrice,
        total: i.product.sellingPrice * i.quantity
      })),
      subtotal: cartSubtotal,
      discount: posDiscount,
      tax: cartTax,
      totalAmount: cartTotal,
      paymentMethod: posPaymentMethod,
      status: 'Completed',
      date: new Date().toLocaleString([], { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }),
      cashier: role === 'cashier' ? 'Chiamaka N. (Cashier)' : 'Ikechukwu Uche (Admin)'
    };

    setTransactions([newInvoice, ...transactions]);
    setCompletedSaleModal(newInvoice);
    setCart([]);
    showToast(`Sale completed! Invoice #${newInvoice.invoiceNumber}`);
  };

  // Filtered Products
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(productSearch.toLowerCase()) || 
                          p.sku.toLowerCase().includes(productSearch.toLowerCase());
    const matchesCat = productCategoryFilter === 'All' || p.category === productCategoryFilter;
    const matchesLowStock = !inventoryOnlyLowStock || p.stock <= p.minStockLevel;
    return matchesSearch && matchesCat && matchesLowStock;
  });

  // Filtered POS Products
  const filteredPosProducts = products.filter(p => {
    const matchesCat = posCategory === 'All' || p.category === posCategory;
    const matchesSearch = p.name.toLowerCase().includes(posSearch.toLowerCase()) ||
                          p.sku.toLowerCase().includes(posSearch.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Low stock products count
  const lowStockCount = products.filter(p => p.stock <= p.minStockLevel).length;

  // Navigation Items
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pos', label: 'Point of Sale (POS)', icon: ShoppingCart, highlight: true },
    { id: 'products', label: 'Products', icon: Package, badge: products.length },
    { id: 'inventory', label: 'Inventory', icon: Boxes, alert: lowStockCount > 0 },
    { id: 'customers', label: 'Customers', icon: Users, badge: customers.length },
    { id: 'suppliers', label: 'Suppliers', icon: Truck, badge: suppliers.length },
    { id: 'sales', label: 'Sales & Orders', icon: TrendingUp },
    { id: 'invoices', label: 'Invoices', icon: FileText },
    { id: 'expenses', label: 'Expenses', icon: Wallet },
    { id: 'reports', label: 'Reports', icon: Receipt },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'users', label: 'Users & Roles', icon: Shield },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Sales Trends Data
  const salesOverviewData = [
    { day: 'Mon', revenue: 185000, target: 150000 },
    { day: 'Tue', revenue: 210000, target: 150000 },
    { day: 'Wed', revenue: 295000, target: 150000 },
    { day: 'Thu', revenue: 340000, target: 150000 },
    { day: 'Fri', revenue: 412000, target: 150000 },
    { day: 'Sat', revenue: 520000, target: 200000 },
    { day: 'Sun', revenue: 248500, target: 120000 },
  ];

  return (
    <div className="flex h-screen bg-[#070b13] text-slate-100 font-sans overflow-hidden">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-2.5 bg-emerald-500 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-2xl text-xs animate-bounce">
          <CheckCircle2 size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)} 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Main Sidebar */}
      <aside className={`
        fixed lg:static top-0 bottom-0 left-0 z-40
        w-64 bg-[#0a101d] border-r border-slate-800 flex flex-col justify-between
        transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div>
          {/* Logo Header */}
          <div className="h-16 px-5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-slate-950 font-black text-sm shadow-md shadow-emerald-500/20">
                S
              </div>
              <div>
                <span className="font-black text-sm tracking-tight text-white block">StockFlow Pro</span>
                <span className="text-[10px] text-emerald-400 font-mono">StockFlow Demo Store</span>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
              <X size={18} />
            </button>
          </div>

          {/* Role Status Tag */}
          <div className="px-4 py-2 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-400">Signed In As:</span>
            <span className="text-[10px] font-bold text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              {role}
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-0.5 overflow-y-auto max-h-[calc(100vh-210px)] text-xs">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center justify-between px-3 py-2 rounded-xl font-medium transition-all text-left cursor-pointer
                    ${isActive 
                      ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20' 
                      : item.highlight
                        ? 'text-emerald-400 hover:bg-slate-800/60'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={16} className={isActive ? 'text-slate-950' : item.highlight ? 'text-emerald-400' : 'text-slate-400'} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${
                      isActive ? 'bg-slate-950 text-white' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                  {item.alert && (
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Exit & Return */}
        <div className="p-3 border-t border-slate-800 bg-slate-900/60">
          <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 mb-2 text-xs">
            <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Store Currency</div>
            <div className="text-xs font-bold text-white mt-0.5">NGN (₦) Nigerian Naira</div>
          </div>

          <button
            onClick={onBackToLanding}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <LogOut size={14} />
            <span>Return to Landing Page</span>
          </button>
        </div>
      </aside>

      {/* Main App Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-16 bg-[#0a101d]/90 backdrop-blur-md border-b border-slate-800 px-4 sm:px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-slate-800 text-slate-300 cursor-pointer"
            >
              <Menu size={18} />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-white capitalize flex items-center gap-2">
                <span>{activeTab === 'pos' ? 'Point of Sale (POS)' : activeTab.replace('-', ' ')}</span>
                <span className="hidden sm:inline text-xs text-slate-400 font-normal">· StockFlow Pro</span>
              </h1>
            </div>
          </div>

          {/* Quick Role Switcher Pill */}
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-slate-900 border border-slate-800 p-1 rounded-xl text-xs">
              <span className="text-[10px] text-slate-400 px-2 hidden sm:inline">Role View:</span>
              {(['admin', 'manager', 'cashier', 'inventory'] as const).map(r => (
                <button
                  key={r}
                  onClick={() => {
                    setRole(r);
                    if (r === 'cashier') setActiveTab('pos');
                    showToast(`Switched active view to: ${r.toUpperCase()}`);
                  }}
                  className={`px-2.5 py-1 rounded-lg font-semibold capitalize transition-all cursor-pointer ${
                    role === r ? 'bg-emerald-500 text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="h-6 w-px bg-slate-800 hidden sm:block" />

            <button
              onClick={() => {
                setActiveTab('inventory');
                setInventoryOnlyLowStock(true);
                showToast('Filtered inventory to low-stock products.');
              }}
              className="relative p-2 rounded-xl bg-slate-900 border border-slate-800 text-amber-400 hover:bg-slate-800 transition-colors cursor-pointer"
              title={`${lowStockCount} items below minimum stock`}
            >
              <Bell size={16} />
              {lowStockCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-slate-950 font-black text-[9px] flex items-center justify-center">
                  {lowStockCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Global Low Stock Banner */}
        {lowStockCount > 0 && (
          <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 flex items-center justify-between text-xs text-amber-300">
            <div className="flex items-center gap-2">
              <AlertTriangle size={14} className="text-amber-400 shrink-0" />
              <span>
                <strong>Low Stock Notice:</strong> 27 products are below minimum reorder level.
              </span>
            </div>
            <button
              onClick={() => {
                setActiveTab('inventory');
                setInventoryOnlyLowStock(true);
              }}
              className="text-[11px] font-bold text-amber-400 hover:underline cursor-pointer"
            >
              View Low Stock Items →
            </button>
          </div>
        )}

        {/* Scrollable Viewport */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#070b13]">

          {/* TAB 1: MAIN DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Top KPI Statistics Cards in NGN ₦ */}
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
                <div className="bg-[#0b1323] border border-slate-800 p-4 rounded-2xl shadow-sm">
                  <div className="text-xs text-slate-400 mb-1">Today's Sales</div>
                  <div className="text-xl sm:text-2xl font-black text-white font-mono">₦248,500</div>
                  <div className="text-[10px] text-emerald-400 mt-1">42 Orders Logged</div>
                </div>
                <div className="bg-[#0b1323] border border-slate-800 p-4 rounded-2xl shadow-sm">
                  <div className="text-xs text-slate-400 mb-1">Total Revenue</div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">₦8,460,000</div>
                  <div className="text-[10px] text-slate-400 mt-1">September 2026</div>
                </div>
                <div className="bg-[#0b1323] border border-slate-800 p-4 rounded-2xl shadow-sm">
                  <div className="text-xs text-slate-400 mb-1">Catalog Products</div>
                  <div className="text-xl sm:text-2xl font-black text-white font-mono">1,248</div>
                  <div className="text-[10px] text-slate-400 mt-1">8 Active Categories</div>
                </div>
                <div className="bg-[#0b1323] border border-slate-800 p-4 rounded-2xl shadow-sm">
                  <div className="text-xs text-slate-400 mb-1">Low Stock Alerts</div>
                  <div className="text-xl sm:text-2xl font-black text-amber-400 font-mono">27</div>
                  <div className="text-[10px] text-amber-300 mt-1">Needs Reordering</div>
                </div>
                <div className="bg-[#0b1323] border border-slate-800 p-4 rounded-2xl shadow-sm">
                  <div className="text-xs text-slate-400 mb-1">Customers</div>
                  <div className="text-xl sm:text-2xl font-black text-blue-400 font-mono">486</div>
                  <div className="text-[10px] text-emerald-400 mt-1">18 VIP Accounts</div>
                </div>
                <div className="bg-[#0b1323] border border-slate-800 p-4 rounded-2xl shadow-sm">
                  <div className="text-xs text-slate-400 mb-1">Pending Orders</div>
                  <div className="text-xl sm:text-2xl font-black text-purple-400 font-mono">14</div>
                  <div className="text-[10px] text-slate-400 mt-1">Waybills in Transit</div>
                </div>
              </div>

              {/* Charts Grid */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Sales Overview Bar Chart */}
                <div className="bg-[#0b1323] border border-slate-800 p-5 rounded-2xl shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-white">Daily Sales Overview (NGN ₦)</h3>
                      <p className="text-xs text-slate-400">Past 7 Days Cash & Digital Inflow</p>
                    </div>
                    <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      Total: ₦2,210,500
                    </span>
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={salesOverviewData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                        <YAxis stroke="#64748b" fontSize={11} tickFormatter={(val) => `₦${val / 1000}k`} />
                        <Tooltip 
                          formatter={(value: any) => [`₦${Number(value).toLocaleString()}`, 'Revenue']}
                          contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '11px' }} 
                        />
                        <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} name="Actual Sales" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Sales by Category Pie */}
                <div className="bg-[#0b1323] border border-slate-800 p-5 rounded-2xl shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-white">Sales Distribution by Category</h3>
                      <p className="text-xs text-slate-400">Volume distribution across departments</p>
                    </div>
                    <span className="text-xs font-mono text-slate-400">Q3 2026</span>
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Laptops & PCs', value: 48 },
                            { name: 'Power & Charging', value: 22 },
                            { name: 'Office Supplies', value: 16 },
                            { name: 'Audio & Gadgets', value: 14 }
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={80}
                          dataKey="value"
                          label
                        >
                          <Cell fill="#10b981" />
                          <Cell fill="#0ea5e9" />
                          <Cell fill="#f59e0b" />
                          <Cell fill="#8b5cf6" />
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '11px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Recent Transactions Table */}
              <div className="bg-[#0b1323] border border-slate-800 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-white">Recent Store Transactions</h3>
                    <p className="text-xs text-slate-400">Latest completed point-of-sale invoices</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('sales')}
                    className="text-xs text-emerald-400 hover:underline font-semibold cursor-pointer"
                  >
                    View All Sales →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900/60 text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                      <tr>
                        <th className="py-2.5 px-3">Invoice #</th>
                        <th className="py-2.5 px-3">Customer</th>
                        <th className="py-2.5 px-3">Amount</th>
                        <th className="py-2.5 px-3">Payment</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-3">Date</th>
                        <th className="py-2.5 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {transactions.slice(0, 5).map(tx => (
                        <tr key={tx.id} className="hover:bg-slate-900/40">
                          <td className="py-2.5 px-3 font-mono text-emerald-400 font-bold">{tx.invoiceNumber}</td>
                          <td className="py-2.5 px-3 font-semibold text-white">{tx.customerName}</td>
                          <td className="py-2.5 px-3 font-mono text-slate-200">₦{tx.totalAmount.toLocaleString()}</td>
                          <td className="py-2.5 px-3 text-slate-300">{tx.paymentMethod}</td>
                          <td className="py-2.5 px-3">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              {tx.status}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-slate-400">{tx.date}</td>
                          <td className="py-2.5 px-3 text-right">
                            <button
                              onClick={() => setSelectedInvoice(tx)}
                              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-teal-300 font-semibold cursor-pointer"
                            >
                              View Invoice
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: POINT OF SALE (POS) SYSTEM */}
          {activeTab === 'pos' && (
            <div className="h-[calc(100vh-140px)] flex flex-col lg:flex-row gap-6">
              {/* Left / Center: Catalog Grid */}
              <div className="flex-1 flex flex-col min-w-0 bg-[#0b1323] border border-slate-800 rounded-2xl p-4 overflow-hidden">
                {/* Categories & Search */}
                <div className="space-y-3 mb-4 shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="relative flex-1">
                      <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="text"
                        placeholder="Scan barcode or search products (e.g. HP, Mouse, Cable)..."
                        value={posSearch}
                        onChange={e => setPosSearch(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 overflow-x-auto pb-1 text-xs">
                    {['All', 'Computers & Laptops', 'Mobile & Power', 'Audio & Gadgets', 'Office & Paper', 'Electrical'].map(c => (
                      <button
                        key={c}
                        onClick={() => setPosCategory(c)}
                        className={`whitespace-nowrap px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                          posCategory === c ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Product Cards Grid */}
                <div className="flex-1 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 pr-1">
                  {filteredPosProducts.map(p => (
                    <div
                      key={p.id}
                      onClick={() => handleAddToCart(p)}
                      className="bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-xl p-3 flex flex-col justify-between cursor-pointer transition-all hover:scale-[1.02] group"
                    >
                      <div className="aspect-[4/3] rounded-lg overflow-hidden mb-2 bg-slate-950">
                        <img 
                          src={p.image} 
                          alt={p.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white line-clamp-2 leading-tight">{p.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-1">{p.sku}</div>
                      </div>
                      <div className="mt-2 pt-2 border-t border-slate-800 flex items-center justify-between">
                        <div className="text-xs font-mono font-bold text-emerald-400">
                          ₦{p.sellingPrice.toLocaleString()}
                        </div>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                          p.stock <= p.minStockLevel ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {p.stock} left
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side: Current Cart & Checkout */}
              <div className="w-full lg:w-96 bg-[#0b1323] border border-slate-800 rounded-2xl p-4 flex flex-col justify-between shrink-0 shadow-xl">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <ShoppingCart size={18} className="text-emerald-400" />
                      <h3 className="text-sm font-bold text-white">Current Cart</h3>
                    </div>
                    <button
                      onClick={() => { setCart([]); showToast('Cart cleared'); }}
                      className="text-[11px] text-slate-400 hover:text-rose-400 cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>

                  {/* Customer Select in POS */}
                  <div className="py-2.5 border-b border-slate-800 text-xs">
                    <label className="text-slate-400 block mb-1 text-[10px]">Select Customer:</label>
                    <select
                      value={posSelectedCustomer}
                      onChange={e => setPosSelectedCustomer(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white"
                    >
                      <option value="Walk-in Client">Walk-in Client (Cash)</option>
                      {customers.map(c => (
                        <option key={c.id} value={c.name}>{c.name} ({c.status})</option>
                      ))}
                    </select>
                  </div>

                  {/* Cart Line Items */}
                  <div className="max-h-56 overflow-y-auto divide-y divide-slate-800/80 my-2 pr-1">
                    {cart.length === 0 ? (
                      <div className="py-12 text-center text-xs text-slate-500 italic">
                        Cart is empty. Click products on the left to add items.
                      </div>
                    ) : (
                      cart.map((item, idx) => (
                        <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                          <div className="flex-1 pr-2">
                            <div className="font-semibold text-white line-clamp-1">{item.product.name}</div>
                            <div className="text-[11px] text-emerald-400 font-mono">₦{item.product.sellingPrice.toLocaleString()}</div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => {
                                if (item.quantity > 1) {
                                  setCart(cart.map((c, i) => i === idx ? { ...c, quantity: c.quantity - 1 } : c));
                                } else {
                                  setCart(cart.filter((_, i) => i !== idx));
                                }
                              }}
                              className="w-6 h-6 rounded bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center font-bold"
                            >
                              -
                            </button>
                            <span className="w-5 text-center font-mono font-bold text-white">{item.quantity}</span>
                            <button
                              onClick={() => {
                                setCart(cart.map((c, i) => i === idx ? { ...c, quantity: c.quantity + 1 } : c));
                              }}
                              className="w-6 h-6 rounded bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center font-bold"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Totals & Payment Method */}
                <div className="border-t border-slate-800 pt-3 space-y-3">
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-slate-400">
                      <span>Subtotal:</span>
                      <span className="font-mono text-white">₦{cartSubtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-slate-400 items-center">
                      <span>Discount (₦):</span>
                      <input
                        type="number"
                        value={posDiscount}
                        onChange={e => setPosDiscount(Number(e.target.value))}
                        className="w-24 bg-slate-900 border border-slate-800 rounded px-2 py-0.5 text-right font-mono text-white text-xs"
                      />
                    </div>
                    <div className="flex justify-between text-slate-400 items-center">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={applyVat}
                          onChange={e => setApplyVat(e.target.checked)}
                          className="rounded bg-slate-900 border-slate-700"
                        />
                        <span>VAT (7.5%):</span>
                      </label>
                      <span className="font-mono text-white">₦{cartTax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-base font-black text-white pt-2 border-t border-slate-800">
                      <span>Total Amount:</span>
                      <span className="font-mono text-emerald-400">₦{cartTotal.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Payment Method Selector */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Payment Method:</span>
                    <div className="grid grid-cols-3 gap-1.5 text-xs">
                      {(['Cash', 'Card', 'Bank Transfer'] as const).map(pm => (
                        <button
                          key={pm}
                          type="button"
                          onClick={() => setPosPaymentMethod(pm)}
                          className={`py-1.5 px-2 rounded-lg font-bold text-[11px] transition-all cursor-pointer ${
                            posPaymentMethod === pm ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          {pm}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleCompleteSale}
                    disabled={cart.length === 0}
                    className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-black text-sm transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Complete Sale (₦{cartTotal.toLocaleString()})</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PRODUCT MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">Product Catalog Management</h2>
                  <p className="text-xs text-slate-400">Maintain SKU barcodes, selling prices, cost baselines, and vendor assignments.</p>
                </div>
                <button
                  onClick={() => setShowAddProductModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <Plus size={16} />
                  <span>Add Product</span>
                </button>
              </div>

              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-3 bg-[#0b1323] p-3 rounded-2xl border border-slate-800">
                <div className="relative flex-1">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search by product name or SKU..."
                    value={productSearch}
                    onChange={e => setProductSearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <select
                  value={productCategoryFilter}
                  onChange={e => setProductCategoryFilter(e.target.value)}
                  className="bg-slate-900 border border-slate-800 text-xs text-slate-200 rounded-xl px-3 py-2"
                >
                  <option value="All">All Categories</option>
                  <option value="Computers & Laptops">Computers & Laptops</option>
                  <option value="Mobile & Power">Mobile & Power</option>
                  <option value="Audio & Gadgets">Audio & Gadgets</option>
                  <option value="Office & Paper">Office & Paper</option>
                  <option value="Electrical">Electrical</option>
                </select>
              </div>

              {/* Products Table */}
              <div className="bg-[#0b1323] border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800 uppercase text-[10px] tracking-wider font-semibold">
                      <tr>
                        <th className="py-3 px-4">SKU</th>
                        <th className="py-3 px-4">Product Name</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Cost Price</th>
                        <th className="py-3 px-4">Selling Price</th>
                        <th className="py-3 px-4">Stock</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {filteredProducts.map(p => (
                        <tr key={p.id} className="hover:bg-slate-900/40">
                          <td className="py-3 px-4 font-mono text-emerald-400 font-bold">{p.sku}</td>
                          <td className="py-3 px-4 font-semibold text-white">{p.name}</td>
                          <td className="py-3 px-4 text-slate-400">{p.category}</td>
                          <td className="py-3 px-4 font-mono text-slate-400">₦{p.costPrice.toLocaleString()}</td>
                          <td className="py-3 px-4 font-mono text-emerald-400 font-bold">₦{p.sellingPrice.toLocaleString()}</td>
                          <td className="py-3 px-4 font-mono text-white font-bold">{p.stock}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              p.status === 'In Stock' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                              p.status === 'Low Stock' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                              'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            }`}>
                              {p.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex justify-end gap-1.5">
                              <button
                                onClick={() => showToast(`Edit modal opened for ${p.name}`)}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-300"
                              >
                                <Edit size={13} />
                              </button>
                              <button
                                onClick={() => {
                                  setProducts(products.filter(item => item.id !== p.id));
                                  showToast(`Deleted ${p.name}`);
                                }}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-900/40 text-rose-400"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: INVENTORY MANAGEMENT */}
          {activeTab === 'inventory' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">Stock Valuation & Inventory Control</h2>
                  <p className="text-xs text-slate-400">Warehouse balances, stock reconciliation, and supplier reorder alerts.</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setInventoryOnlyLowStock(!inventoryOnlyLowStock);
                      showToast(inventoryOnlyLowStock ? 'Showing all inventory items' : 'Filtered to low stock items');
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                      inventoryOnlyLowStock ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-300'
                    }`}
                  >
                    {inventoryOnlyLowStock ? 'Show All Products' : 'Filter Low Stock Only'}
                  </button>
                  <button
                    onClick={() => showToast('Stock-In Batch Reconciler opened')}
                    className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
                  >
                    Stock In
                  </button>
                </div>
              </div>

              {/* Inventory Metric Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#0b1323] border border-slate-800 p-4 rounded-2xl">
                  <div className="text-xs text-slate-400 mb-1">Total Stock Value</div>
                  <div className="text-2xl font-black text-white font-mono">₦14,820,000</div>
                  <div className="text-[10px] text-slate-400 mt-1">Based on Cost Price</div>
                </div>
                <div className="bg-[#0b1323] border border-slate-800 p-4 rounded-2xl">
                  <div className="text-xs text-slate-400 mb-1">Total Warehouse Items</div>
                  <div className="text-2xl font-black text-emerald-400 font-mono">1,248 Units</div>
                  <div className="text-[10px] text-slate-400 mt-1">Ready for Delivery</div>
                </div>
                <div className="bg-[#0b1323] border border-slate-800 p-4 rounded-2xl">
                  <div className="text-xs text-slate-400 mb-1">Low Stock Items</div>
                  <div className="text-2xl font-black text-amber-400 font-mono">{lowStockCount}</div>
                  <div className="text-[10px] text-amber-300 mt-1">Below Minimum Threshold</div>
                </div>
                <div className="bg-[#0b1323] border border-slate-800 p-4 rounded-2xl">
                  <div className="text-xs text-slate-400 mb-1">Out of Stock Items</div>
                  <div className="text-2xl font-black text-rose-400 font-mono">4</div>
                  <div className="text-[10px] text-rose-300 mt-1">Orders Pending Shipment</div>
                </div>
              </div>

              {/* Inventory Table */}
              <div className="bg-[#0b1323] border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                      <tr>
                        <th className="py-3 px-4">SKU</th>
                        <th className="py-3 px-4">Product Name</th>
                        <th className="py-3 px-4">Current Stock</th>
                        <th className="py-3 px-4">Min Reorder Level</th>
                        <th className="py-3 px-4">Supplier</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Last Updated</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {filteredProducts.map(p => (
                        <tr key={p.id} className="hover:bg-slate-900/40">
                          <td className="py-3 px-4 font-mono text-emerald-400 font-bold">{p.sku}</td>
                          <td className="py-3 px-4 font-semibold text-white">{p.name}</td>
                          <td className="py-3 px-4 font-mono font-bold text-white">{p.stock} Units</td>
                          <td className="py-3 px-4 font-mono text-slate-400">{p.minStockLevel} Units</td>
                          <td className="py-3 px-4 text-slate-300">{p.supplier}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              p.stock <= p.minStockLevel ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            }`}>
                              {p.stock <= p.minStockLevel ? 'Low Stock' : 'In Stock'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-400">{p.lastUpdated}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: CUSTOMER CRM */}
          {activeTab === 'customers' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">Customer Relationship Management (CRM)</h2>
                  <p className="text-xs text-slate-400">Track client order frequencies, outstanding credit, and contact information.</p>
                </div>
                <button
                  onClick={() => setShowAddCustomerModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <Plus size={16} />
                  <span>Add Customer</span>
                </button>
              </div>

              <div className="bg-[#0b1323] border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                      <tr>
                        <th className="py-3 px-4">Customer Name</th>
                        <th className="py-3 px-4">Phone Number</th>
                        <th className="py-3 px-4">Total Purchases (NGN)</th>
                        <th className="py-3 px-4">Outstanding</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Last Purchase</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {customers.map(c => (
                        <tr key={c.id} className="hover:bg-slate-900/40">
                          <td className="py-3 px-4 font-bold text-white">{c.name}</td>
                          <td className="py-3 px-4 font-mono text-slate-300">{c.phone}</td>
                          <td className="py-3 px-4 font-mono text-emerald-400 font-bold">₦{c.totalPurchases.toLocaleString()}</td>
                          <td className="py-3 px-4 font-mono text-amber-400">
                            {c.outstandingBalance > 0 ? `₦${c.outstandingBalance.toLocaleString()}` : '₦0'}
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              c.status === 'VIP' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'bg-blue-500/20 text-blue-300'
                            }`}>
                              {c.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-400">{c.lastPurchase}</td>
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => setSelectedCustomerProfile(c)}
                              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-teal-300 font-semibold cursor-pointer"
                            >
                              Profile
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: SUPPLIERS */}
          {activeTab === 'suppliers' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">Suppliers & Vendor Accounts</h2>
                  <p className="text-xs text-slate-400">Procurement channels, vendor contact persons, and payable ledger.</p>
                </div>
                <button
                  onClick={() => setShowAddSupplierModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <Plus size={16} />
                  <span>Add Supplier</span>
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-5">
                {suppliers.map(s => (
                  <div key={s.id} className="bg-[#0b1323] border border-slate-800 rounded-2xl p-5 flex flex-col justify-between shadow-sm">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded">
                          {s.status}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono">{s.productsSupplied} Products</span>
                      </div>
                      <h4 className="text-base font-bold text-white">{s.company}</h4>
                      <p className="text-xs text-slate-400 mt-1">Rep: <strong className="text-slate-300">{s.contactPerson}</strong></p>
                      
                      <div className="space-y-1.5 my-3 text-xs text-slate-300 border-t border-b border-slate-800 py-3">
                        <div className="flex items-center gap-2 text-slate-400">
                          <Phone size={13} className="text-emerald-400" />
                          <span>{s.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-400">
                          <Mail size={13} className="text-teal-400" />
                          <span>{s.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-400">
                          <MapPin size={13} className="text-amber-400" />
                          <span className="line-clamp-1">{s.address}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <span className="text-slate-400 text-[10px] block">Payable Balance:</span>
                        <strong className="font-mono text-amber-400 font-bold">₦{s.outstandingBalance.toLocaleString()}</strong>
                      </div>
                      <button
                        onClick={() => showToast(`Opening supplier invoice ledger for ${s.company}`)}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-300 text-xs font-semibold cursor-pointer"
                      >
                        Orders
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: SALES & INVOICES */}
          {(activeTab === 'sales' || activeTab === 'invoices') && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white">Sales & Invoice Management</h2>
                  <p className="text-xs text-slate-400">All completed client invoices, payment verification, and receipts.</p>
                </div>
                <button
                  onClick={() => setActiveTab('pos')}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <ShoppingCart size={15} />
                  <span>New Sale (POS)</span>
                </button>
              </div>

              <div className="bg-[#0b1323] border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                      <tr>
                        <th className="py-3 px-4">Invoice #</th>
                        <th className="py-3 px-4">Customer</th>
                        <th className="py-3 px-4">Items Count</th>
                        <th className="py-3 px-4">Total Amount (₦)</th>
                        <th className="py-3 px-4">Payment Method</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Date Logged</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {transactions.map(tx => (
                        <tr key={tx.id} className="hover:bg-slate-900/40">
                          <td className="py-3 px-4 font-mono text-emerald-400 font-bold">{tx.invoiceNumber}</td>
                          <td className="py-3 px-4 font-semibold text-white">{tx.customerName}</td>
                          <td className="py-3 px-4 text-slate-300 font-mono">{tx.itemsCount} Items</td>
                          <td className="py-3 px-4 font-mono font-bold text-white">₦{tx.totalAmount.toLocaleString()}</td>
                          <td className="py-3 px-4 text-slate-300">{tx.paymentMethod}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              {tx.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-400">{tx.date}</td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex justify-end gap-1.5">
                              <button
                                onClick={() => setSelectedInvoice(tx)}
                                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-teal-300 font-semibold cursor-pointer"
                              >
                                View
                              </button>
                              <button
                                onClick={() => {
                                  showToast(`Receipt generated for ${tx.invoiceNumber}`);
                                  setCompletedSaleModal(tx);
                                }}
                                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold cursor-pointer"
                              >
                                Receipt
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: EXPENSE MANAGEMENT */}
          {activeTab === 'expenses' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">Operational Expense Management</h2>
                  <p className="text-xs text-slate-400">Track fuel, utilities, transportation waybills, and facility costs.</p>
                </div>
                <button
                  onClick={() => setShowRecordExpenseModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <Plus size={16} />
                  <span>Record Expense</span>
                </button>
              </div>

              {/* Expense KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-[#0b1323] border border-slate-800 p-4 rounded-2xl">
                  <div className="text-xs text-slate-400 mb-1">Total Recorded Expenses</div>
                  <div className="text-2xl font-black text-rose-400 font-mono">
                    ₦{expenses.reduce((acc, e) => acc + e.amount, 0).toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">Direct Operational Inflow</div>
                </div>
                <div className="bg-[#0b1323] border border-slate-800 p-4 rounded-2xl">
                  <div className="text-xs text-slate-400 mb-1">This Month (September)</div>
                  <div className="text-2xl font-black text-white font-mono">₦680,000</div>
                  <div className="text-[10px] text-slate-400 mt-1">Power & Cargo Logistics</div>
                </div>
                <div className="bg-[#0b1323] border border-slate-800 p-4 rounded-2xl col-span-2 lg:col-span-1">
                  <div className="text-xs text-slate-400 mb-1">Fiscal Year-to-Date</div>
                  <div className="text-2xl font-black text-white font-mono">₦4,250,000</div>
                  <div className="text-[10px] text-emerald-400 mt-1">Within 15% Budget Limit</div>
                </div>
              </div>

              {/* Expense Table */}
              <div className="bg-[#0b1323] border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                      <tr>
                        <th className="py-3 px-4">Title / Purpose</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Amount (NGN)</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Recorded By</th>
                        <th className="py-3 px-4">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {expenses.map(e => (
                        <tr key={e.id} className="hover:bg-slate-900/40">
                          <td className="py-3 px-4 font-bold text-white">{e.title}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-teal-300">
                              {e.category}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-mono text-rose-400 font-bold">₦{e.amount.toLocaleString()}</td>
                          <td className="py-3 px-4 text-slate-400">{e.date}</td>
                          <td className="py-3 px-4 text-slate-300">{e.recordedBy}</td>
                          <td className="py-3 px-4 text-slate-400 max-w-xs truncate">{e.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: REPORTS & ANALYTICS */}
          {(activeTab === 'reports' || activeTab === 'analytics') && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">Business Intelligence & Financial Reports</h2>
                  <p className="text-xs text-slate-400">P&L summaries, inventory turnover rates, and customer acquisition charts.</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => showToast('Exported Sales & Inventory Report as CSV')}
                    className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download size={14} />
                    <span>Export CSV</span>
                  </button>
                  <button
                    onClick={() => {
                      window.print();
                    }}
                    className="px-3.5 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer size={14} />
                    <span>Print Report</span>
                  </button>
                </div>
              </div>

              {/* P&L Snapshot Card */}
              <div className="bg-[#0b1323] border border-slate-800 rounded-3xl p-6 shadow-sm">
                <h3 className="text-sm font-bold text-white mb-4">Q3 Profit & Loss Summary (September 2026)</h3>
                <div className="grid sm:grid-cols-4 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">Gross Revenue:</span>
                    <strong className="text-emerald-400 font-mono text-lg font-black">₦8,460,000</strong>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">Cost of Goods Sold (COGS):</span>
                    <strong className="text-slate-300 font-mono text-lg font-black">₦6,120,000</strong>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 text-[10px] block">Operating Expenses:</span>
                    <strong className="text-rose-400 font-mono text-lg font-black">₦680,000</strong>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40">
                    <span className="text-emerald-400 text-[10px] block font-bold">Net Profit Margin:</span>
                    <strong className="text-emerald-300 font-mono text-lg font-black">₦1,660,000 (19.6%)</strong>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 10: USER MANAGEMENT */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white">Store Team & Role Access</h2>
                  <p className="text-xs text-slate-400">Manage cashier authorizations, managers, and inventory access keys.</p>
                </div>
                <button
                  onClick={() => showToast('New User invitation modal opened')}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <Plus size={16} />
                  <span>Add Staff Account</span>
                </button>
              </div>

              <div className="bg-[#0b1323] border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                      <tr>
                        <th className="py-3 px-4">Name</th>
                        <th className="py-3 px-4">Role</th>
                        <th className="py-3 px-4">Email</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Last Login</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {users.map(u => (
                        <tr key={u.id} className="hover:bg-slate-900/40">
                          <td className="py-3 px-4 font-bold text-white">{u.name}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              {u.role}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-300 font-mono">{u.email}</td>
                          <td className="py-3 px-4">
                            <span className="text-emerald-400 font-semibold">{u.status}</span>
                          </td>
                          <td className="py-3 px-4 text-slate-400">{u.lastLogin}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 11: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="max-w-3xl space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white">StockFlow Pro Configuration</h2>
                <p className="text-xs text-slate-400">Business registration, VAT configuration, and thermal printer setup.</p>
              </div>

              <div className="bg-[#0b1323] border border-slate-800 rounded-2xl p-6 space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-white mb-3">Store Information</h3>
                  <div className="grid sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="text-slate-400 block mb-1">Business Name</label>
                      <input 
                        type="text" 
                        defaultValue="StockFlow Demo Store" 
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1">Abuja Physical Location</label>
                      <input 
                        type="text" 
                        defaultValue="Plot 42 Garki II Commercial Center, Abuja" 
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800">
                  <h3 className="text-sm font-bold text-white mb-3">Tax & Invoicing Rules</h3>
                  <div className="grid sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="text-slate-400 block mb-1">Default Currency</label>
                      <input 
                        type="text" 
                        disabled
                        value="NGN (₦) — Nigerian Naira" 
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-emerald-400 font-mono font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1">Nigeria VAT Rate</label>
                      <input 
                        type="text" 
                        defaultValue="7.5%" 
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end">
                  <button
                    onClick={() => showToast('Settings saved to database')}
                    className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL: TRANSACTION RECEIPT / SUCCESS (80mm Thermal Aesthetic) */}
      {completedSaleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-white text-slate-950 rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4 text-xs font-mono">
            <div className="text-center pb-3 border-b border-dashed border-slate-400">
              <div className="font-black text-sm uppercase tracking-wider">STOCKFLOW DEMO STORE</div>
              <div className="text-[10px] text-slate-600">Plot 42 Garki II, Abuja · +234 810 594 4894</div>
              <div className="text-[11px] font-bold text-slate-800 mt-1">RECEIPT: {completedSaleModal.invoiceNumber}</div>
              <div className="text-[10px] text-slate-500">{completedSaleModal.date}</div>
              <div className="text-[10px] text-slate-500">Cashier: {completedSaleModal.cashier}</div>
            </div>

            <div className="space-y-1.5 py-2 border-b border-dashed border-slate-400">
              <div className="text-[10px] text-slate-500 uppercase flex justify-between font-bold">
                <span>Item</span>
                <span>Qty x Price</span>
              </div>
              {completedSaleModal.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-[11px]">
                  <span className="truncate pr-2">{item.name}</span>
                  <span className="shrink-0">{item.quantity} x ₦{item.unitPrice.toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₦{completedSaleModal.subtotal.toLocaleString()}</span>
              </div>
              {completedSaleModal.discount > 0 && (
                <div className="flex justify-between text-rose-600">
                  <span>Discount:</span>
                  <span>-₦{completedSaleModal.discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>VAT (7.5%):</span>
                <span>₦{completedSaleModal.tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm font-black pt-1 border-t border-slate-300">
                <span>TOTAL PAID:</span>
                <span>₦{completedSaleModal.totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-600">
                <span>Payment Method:</span>
                <span className="font-bold">{completedSaleModal.paymentMethod}</span>
              </div>
            </div>

            <div className="text-center pt-2 text-[10px] text-slate-500">
              Thank you for your business! <br />
              Powered by StockFlow Pro · Uchetech Studiosng
            </div>

            <div className="pt-3 border-t border-slate-200 flex gap-2">
              <button
                onClick={() => {
                  window.print();
                }}
                className="flex-1 py-2 rounded-lg bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Printer size={13} />
                <span>Print</span>
              </button>
              <button
                onClick={() => setCompletedSaleModal(null)}
                className="flex-1 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs cursor-pointer"
              >
                New Sale
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: INVOICE VIEWER */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0b1323] border border-slate-700 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-5 text-xs">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">OFFICIAL INVOICE</span>
                <h3 className="text-lg font-bold text-white">{selectedInvoice.invoiceNumber}</h3>
              </div>
              <button onClick={() => setSelectedInvoice(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
              <div>
                <span className="text-slate-400 text-[10px] block">Billed To:</span>
                <strong className="text-white text-sm block">{selectedInvoice.customerName}</strong>
                <span className="text-slate-400 text-[11px]">Payment: {selectedInvoice.paymentMethod}</span>
              </div>
              <div className="sm:text-right">
                <span className="text-slate-400 text-[10px] block">Issued Date:</span>
                <span className="text-slate-200">{selectedInvoice.date}</span>
                <div className="mt-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    PAID IN FULL
                  </span>
                </div>
              </div>
            </div>

            <div className="border border-slate-800 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-slate-400 text-[10px] uppercase">
                  <tr>
                    <th className="py-2.5 px-3">Item Description</th>
                    <th className="py-2.5 px-3">Qty</th>
                    <th className="py-2.5 px-3">Unit Price</th>
                    <th className="py-2.5 px-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {selectedInvoice.items.map((it, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 px-3 text-white font-medium">{it.name}</td>
                      <td className="py-2.5 px-3 text-slate-300 font-mono">{it.quantity}</td>
                      <td className="py-2.5 px-3 text-slate-300 font-mono">₦{it.unitPrice.toLocaleString()}</td>
                      <td className="py-2.5 px-3 text-right text-emerald-400 font-mono font-bold">₦{it.total.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-slate-800">
              <span className="text-slate-400 font-mono">Total Paid: <strong className="text-emerald-400 text-base">₦{selectedInvoice.totalAmount.toLocaleString()}</strong></span>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    window.print();
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-white font-bold"
                >
                  Print PDF
                </button>
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ADD PRODUCT */}
      {showAddProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0b1323] border border-slate-700 rounded-3xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Add New Product</h3>
              <button onClick={() => setShowAddProductModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <form onSubmit={e => {
              e.preventDefault();
              const created: Product = {
                id: `prod-${Date.now()}`,
                sku: newProduct.sku || `SKU-${Date.now().toString().slice(-6)}`,
                name: newProduct.name,
                category: newProduct.category,
                costPrice: Number(newProduct.costPrice),
                sellingPrice: Number(newProduct.sellingPrice),
                stock: Number(newProduct.stock),
                minStockLevel: Number(newProduct.minStockLevel),
                status: Number(newProduct.stock) <= Number(newProduct.minStockLevel) ? 'Low Stock' : 'In Stock',
                supplier: newProduct.supplier,
                image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=400',
                lastUpdated: '2026-09-26'
              };
              setProducts([created, ...products]);
              setShowAddProductModal(false);
              showToast(`Added ${created.name} (${created.sku})`);
            }} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 block mb-1">Product Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Wireless Headset"
                  value={newProduct.name}
                  onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 block mb-1">SKU Code</label>
                  <input
                    type="text"
                    placeholder="e.g. HD-WL-01"
                    value={newProduct.sku}
                    onChange={e => setNewProduct({ ...newProduct, sku: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-slate-300 block mb-1">Category</label>
                  <select
                    value={newProduct.category}
                    onChange={e => setNewProduct({ ...newProduct, category: e.target.value as any })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="Computers & Laptops">Computers & Laptops</option>
                    <option value="Mobile & Power">Mobile & Power</option>
                    <option value="Audio & Gadgets">Audio & Gadgets</option>
                    <option value="Office & Paper">Office & Paper</option>
                    <option value="Electrical">Electrical</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 block mb-1">Cost Price (₦)</label>
                  <input
                    type="number"
                    required
                    value={newProduct.costPrice || ''}
                    onChange={e => setNewProduct({ ...newProduct, costPrice: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-slate-300 block mb-1">Selling Price (₦)</label>
                  <input
                    type="number"
                    required
                    value={newProduct.sellingPrice || ''}
                    onChange={e => setNewProduct({ ...newProduct, sellingPrice: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 block mb-1">Initial Stock</label>
                  <input
                    type="number"
                    required
                    value={newProduct.stock || ''}
                    onChange={e => setNewProduct({ ...newProduct, stock: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-slate-300 block mb-1">Min Alert Level</label>
                  <input
                    type="number"
                    value={newProduct.minStockLevel}
                    onChange={e => setNewProduct({ ...newProduct, minStockLevel: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>
              </div>
              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddProductModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: RECORD EXPENSE */}
      {showRecordExpenseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0b1323] border border-slate-700 rounded-3xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Record Operating Expense</h3>
              <button onClick={() => setShowRecordExpenseModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <form onSubmit={e => {
              e.preventDefault();
              const created: Expense = {
                id: `exp-${Date.now()}`,
                title: newExpense.title,
                category: newExpense.category,
                amount: Number(newExpense.amount),
                date: new Date().toISOString().split('T')[0],
                description: newExpense.description || 'General expenditure',
                recordedBy: role === 'admin' ? 'Admin' : 'Manager'
              };
              setExpenses([created, ...expenses]);
              setShowRecordExpenseModal(false);
              showToast(`Logged expense ₦${created.amount.toLocaleString()}`);
            }} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 block mb-1">Expense Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Generator Fueling"
                  value={newExpense.title}
                  onChange={e => setNewExpense({ ...newExpense, title: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 block mb-1">Amount (₦)</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 50000"
                    value={newExpense.amount || ''}
                    onChange={e => setNewExpense({ ...newExpense, amount: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="text-slate-300 block mb-1">Category</label>
                  <select
                    value={newExpense.category}
                    onChange={e => setNewExpense({ ...newExpense, category: e.target.value as any })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="Utilities">Utilities</option>
                    <option value="Rent">Rent</option>
                    <option value="Transportation">Transportation</option>
                    <option value="Salaries">Salaries</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-slate-300 block mb-1">Description / Notes</label>
                <textarea
                  rows={2}
                  value={newExpense.description}
                  onChange={e => setNewExpense({ ...newExpense, description: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>
              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowRecordExpenseModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold"
                >
                  Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
