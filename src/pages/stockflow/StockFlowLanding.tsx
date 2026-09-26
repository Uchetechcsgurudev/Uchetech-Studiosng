import React, { useState } from 'react';
import { 
  Boxes, 
  ShoppingCart, 
  TrendingUp, 
  Users, 
  Truck, 
  BarChart4, 
  Receipt, 
  Bell, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Smartphone, 
  Layers, 
  ExternalLink,
  Info,
  DollarSign,
  PackageCheck,
  FileSpreadsheet
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface StockFlowLandingProps {
  onLaunchDemo: (role?: 'admin' | 'manager' | 'cashier' | 'inventory') => void;
  onOpenLogin: () => void;
}

export const StockFlowLanding: React.FC<StockFlowLandingProps> = ({ onLaunchDemo, onOpenLogin }) => {
  const [showAboutModal, setShowAboutModal] = useState(false);

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Top Banner Navigation */}
      <header className="sticky top-0 z-40 bg-[#090d16]/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-emerald-500/20">
              <Boxes size={22} className="text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xl tracking-tight text-white">StockFlow Pro</span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  POS & Inventory
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Know Your Stock. Control Your Sales. Grow Your Business.</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#pos-system" className="hover:text-emerald-400 transition-colors">Point of Sale</a>
            <a href="#inventory" className="hover:text-emerald-400 transition-colors">Inventory Control</a>
            <a href="#invoices-receipts" className="hover:text-emerald-400 transition-colors">Invoicing & Receipts</a>
            <a href="#reports-analytics" className="hover:text-emerald-400 transition-colors">Reports & Analytics</a>
            <button 
              onClick={() => setShowAboutModal(true)} 
              className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20 cursor-pointer"
            >
              <Info size={13} />
              About Project
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenLogin()}
              className="text-xs font-semibold text-slate-300 hover:text-white px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Demo Sign In
            </button>
            <button
              onClick={() => onLaunchDemo('admin')}
              className="px-4 py-2 text-xs font-bold rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all shadow-md shadow-emerald-500/20 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Launch Demo</span>
              <ArrowRight size={14} />
            </button>
            <Link 
              to="/portfolio" 
              className="text-xs text-slate-400 hover:text-white px-2 py-1 hidden sm:block border-l border-slate-800 pl-3"
            >
              Back to Portfolio
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.15),rgba(255,255,255,0))]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs font-medium text-emerald-400 mb-8">
            <PackageCheck size={14} className="text-emerald-400" />
            <span>Modern Business ERP for Nigerian SMEs & Retailers</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.08] max-w-5xl mx-auto mb-6 text-balance">
            Complete Control Over Your <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-400">
              Inventory & Sales.
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-300 mb-10 leading-relaxed text-balance">
            StockFlow Pro helps businesses manage products, inventory, sales, customers, suppliers and business performance from one centralized platform.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <button
              onClick={() => onLaunchDemo('admin')}
              className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all shadow-xl shadow-emerald-500/25 flex items-center gap-2 group cursor-pointer"
            >
              <span>Launch Demo System</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onLaunchDemo('cashier')}
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-all flex items-center gap-2 cursor-pointer"
            >
              <ShoppingCart size={16} className="text-emerald-400" />
              <span>Open Cashier POS Mode</span>
            </button>
            <button
              onClick={() => onLaunchDemo('inventory')}
              className="px-6 py-3.5 rounded-xl bg-slate-800/50 hover:bg-slate-800 text-slate-300 font-semibold text-sm border border-slate-800 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Boxes size={16} className="text-blue-400" />
              <span>Inventory Officer View</span>
            </button>
          </div>

          {/* Quick Real-Time Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-slate-800/80 text-left">
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
              <div className="text-xs text-slate-400 font-medium">Today's Sales (NGN)</div>
              <div className="text-2xl font-black text-white font-mono">₦248,500</div>
              <div className="text-[10px] text-emerald-400 mt-1">42 Transactions Logged</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
              <div className="text-xs text-slate-400 font-medium">Total Monthly Revenue</div>
              <div className="text-2xl font-black text-emerald-400 font-mono">₦8,460,000</div>
              <div className="text-[10px] text-slate-400 mt-1">+18.4% Month-on-Month</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
              <div className="text-xs text-slate-400 font-medium">Catalog Products</div>
              <div className="text-2xl font-black text-white font-mono">1,248</div>
              <div className="text-[10px] text-slate-400 mt-1">Across 8 Categories</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
              <div className="text-xs text-slate-400 font-medium">Low Stock Alert Items</div>
              <div className="text-2xl font-black text-amber-400 font-mono">27</div>
              <div className="text-[10px] text-amber-300 mt-1">Action Recommended</div>
            </div>
          </div>
        </div>

        {/* Visual Mockup Container */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="rounded-2xl border border-slate-700/80 bg-slate-900/90 shadow-2xl p-2 sm:p-4 backdrop-blur-xl">
            {/* Top Mockup Browser Bar */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800 mb-3 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 font-mono text-[11px] text-slate-300 bg-slate-800 px-3 py-1 rounded-md">
                  https://app.stockflow.local/pos
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] text-emerald-400 font-medium">Store: StockFlow Demo Store (Abuja)</span>
              </div>
            </div>

            {/* Inner POS Mockup Visual */}
            <div className="bg-[#0b1323] rounded-xl p-4 sm:p-6 border border-slate-800">
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white">Touch-Optimized POS Terminal</h3>
                    <span className="text-xs text-emerald-400 font-mono">Cashier: Chiamaka N.</span>
                  </div>
                  
                  {/* Sample Product Cards Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                      { name: 'HP Laptop 15 Core i5', price: '₦485,000', stock: '8 in stock' },
                      { name: 'Logitech M185 Mouse', price: '₦9,500', stock: '42 in stock' },
                      { name: 'Oraimo 20000mAh Power Bank', price: '₦28,500', stock: '14 in stock (Low)' },
                      { name: 'Zealot S32 Bluetooth Speaker', price: '₦18,500', stock: '18 in stock' },
                      { name: '65W GaN Fast Charger', price: '₦16,000', stock: '6 in stock (Low)' },
                      { name: 'Double A A4 Copy Paper', price: '₦32,000', stock: '38 in stock' },
                    ].map((p, i) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition-colors">
                        <div className="text-xs font-bold text-white line-clamp-1">{p.name}</div>
                        <div className="text-sm font-mono font-bold text-emerald-400 mt-1">{p.price}</div>
                        <div className="text-[10px] text-slate-400 mt-1">{p.stock}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Side Cart Preview */}
                <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs font-bold text-white">
                      <span>Current Cart (3 Items)</span>
                      <span className="text-emerald-400">Emeka Stores</span>
                    </div>

                    <div className="space-y-2 py-3 text-xs border-b border-slate-800">
                      <div className="flex justify-between">
                        <span className="text-slate-300">1x HP Laptop 15 i5</span>
                        <span className="font-mono text-white">₦485,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">2x Logitech M185 Mouse</span>
                        <span className="font-mono text-white">₦19,000</span>
                      </div>
                    </div>

                    <div className="py-3 space-y-1.5 text-xs">
                      <div className="flex justify-between text-slate-400">
                        <span>Subtotal:</span>
                        <span className="font-mono text-white">₦504,000</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>VAT (7.5%):</span>
                        <span className="font-mono text-white">₦37,800</span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-slate-800">
                        <span>Total Due:</span>
                        <span className="font-mono text-emerald-400">₦541,800</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onLaunchDemo('admin')}
                    className="w-full py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-4"
                  >
                    <span>Test POS & Print Receipt</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Modules Grid */}
      <section className="py-24 border-t border-slate-800/80 bg-[#070b13]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest font-bold text-emerald-400">Enterprise Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-2 mb-4 tracking-tight">
              Built for Fast-Moving African Commerce
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Every feature in StockFlow Pro is engineered around the daily cashflow, multi-payment realities (Cash, POS Cards, Bank Transfers), and stock auditing needs of retail and wholesale businesses.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div id="pos-system" className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-5">
                <ShoppingCart size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">High-Speed Point of Sale</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Barcode scan ready, touch-screen friendly, with split payment support (Cash, Card, Transfer), discounts, and thermal receipt printing.
              </p>
            </div>

            <div id="inventory" className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center mb-5">
                <Boxes size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Inventory & Stock Tracking</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Real-time stock valuation, SKU tracking, stock adjustments for damages/reconciliation, and multi-location transfers.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-5">
                <Bell size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Low Stock Alerts</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Automated threshold monitoring warns inventory managers before critical products stock out, preventing lost sales.
              </p>
            </div>

            <div id="invoices-receipts" className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-5">
                <Receipt size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Invoices & Receipts</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Generate professional printable customer invoices (INV-2026-XXXX) and 80mm thermal receipts with store branding.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-5">
                <Users size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Customer CRM & Credit</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Keep complete customer purchase histories, track outstanding credit balances, and reward high-value repeat VIP buyers.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center mb-5">
                <Truck size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Supplier Purchase Orders</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Manage vendor catalogs, restock shipments, and reconcile payable balances with suppliers in Lagos, Abuja, or Onitsha.
              </p>
            </div>

            <div id="reports-analytics" className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-5">
                <BarChart4 size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Financial Reports & P&L</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Daily sales audits, gross profit calculations, expense tracking, and exportable CSV reports for accountants.
              </p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/40 transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-5">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">User Roles & Audit Trail</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Granular permission gates for Administrators, Managers, Cashiers, and Inventory Officers to eliminate inventory shrinkage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#05080e] py-12 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              S
            </div>
            <div>
              <div className="text-white font-bold">StockFlow Pro by Uchetech Studiosng</div>
              <p className="text-[11px] text-slate-500">Know Your Stock. Control Your Sales. Grow Your Business.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button onClick={() => setShowAboutModal(true)} className="hover:text-white transition-colors cursor-pointer">
              About Project
            </button>
            <button onClick={() => onLaunchDemo('admin')} className="hover:text-white transition-colors cursor-pointer">
              Admin Demo
            </button>
            <button onClick={() => onLaunchDemo('cashier')} className="hover:text-white transition-colors cursor-pointer">
              POS Cashier Demo
            </button>
            <Link to="/portfolio" className="text-emerald-400 hover:underline">
              Uchetech Portfolio
            </Link>
          </div>

          <div className="text-slate-500 text-[11px]">
            © 2026 Uchetech Studiosng · Demonstration Platform
          </div>
        </div>
      </footer>

      {/* About Project Modal */}
      {showAboutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0b1323] border border-slate-700 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative text-left">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                  <Info size={18} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">About StockFlow Pro</h3>
                  <div className="text-[10px] text-emerald-400 font-mono">Portfolio Demonstration Project</div>
                </div>
              </div>
              <button 
                onClick={() => setShowAboutModal(false)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
              <p>
                <strong>StockFlow Pro</strong> is a demonstration inventory and point-of-sale platform created by <strong>Uchetech Studiosng</strong> to explore modern business management software for small and medium-sized businesses.
              </p>
              
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="text-[11px] font-bold text-slate-200">Technologies Used:</div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-emerald-300 border border-slate-700 text-[10px]">React</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-emerald-300 border border-slate-700 text-[10px]">TypeScript</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-emerald-300 border border-slate-700 text-[10px]">Tailwind CSS</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-emerald-300 border border-slate-700 text-[10px]">Modern Web Architecture</span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-emerald-300 border border-slate-700 text-[10px]">Recharts</span>
                </div>
              </div>

              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                <div className="text-[11px] font-bold text-slate-200 mb-1">Project Categories:</div>
                <div className="text-slate-400 text-[11px]">
                  Business Software · POS · Inventory Management · CRM · Business Automation · Analytics
                </div>
              </div>

              <div className="text-[11px] text-slate-400 italic">
                Notice: StockFlow Pro is a portfolio demonstration. All client, inventory, and transaction figures are fictional and engineered strictly to showcase software capability.
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => {
                  setShowAboutModal(false);
                  onLaunchDemo('admin');
                }}
                className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
              >
                Launch Demonstration System
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
