import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem, MenuCategory } from '../types';
import { MENU_CATEGORIES, CAFE_INFO, CAFE_LOGO } from '../data/cafeData';
import {
  Lock,
  Unlock,
  KeyRound,
  X,
  Plus,
  Edit2,
  Trash2,
  Check,
  AlertCircle,
  Search,
  Flame,
  Sparkles,
  TrendingUp,
  Percent,
  RefreshCw,
  LogOut,
  Sliders,
  DollarSign,
  Eye,
  EyeOff,
  Image as ImageIcon,
  CheckCircle2,
  HelpCircle,
  Layers,
  ArrowUpDown,
  UtensilsCrossed
} from 'lucide-react';

interface OwnerPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  menuItems: MenuItem[];
  onUpdateMenuItem: (updatedItem: MenuItem) => void;
  onAddMenuItem: (newItem: MenuItem) => void;
  onDeleteMenuItem: (id: string) => void;
  onBulkUpdatePrices: (percentageOrFixed: { type: 'percent' | 'fixed'; value: number }) => void;
  onResetMenuToDefault: () => void;
  isOwnerAuthenticated: boolean;
  setIsOwnerAuthenticated: (authenticated: boolean) => void;
}

const DEFAULT_PASSWORD_KEY = 'glitters_cafe_owner_password';
const DEFAULT_PASSWORD = 'glitters123';

export const OwnerPortalModal: React.FC<OwnerPortalModalProps> = ({
  isOpen,
  onClose,
  menuItems,
  onUpdateMenuItem,
  onAddMenuItem,
  onDeleteMenuItem,
  onBulkUpdatePrices,
  onResetMenuToDefault,
  isOwnerAuthenticated,
  setIsOwnerAuthenticated,
}) => {
  // Password State
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [passwordChangeSuccess, setPasswordChangeSuccess] = useState(false);

  // Active Tab: 'menu' | 'add' | 'bulk' | 'settings'
  const [activeTab, setActiveTab] = useState<'menu' | 'add' | 'bulk' | 'settings'>('menu');

  // Search & Filter in Owner View
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filterAvailability, setFilterAvailability] = useState<'all' | 'available' | 'soldout'>('all');

  // Inline Quick Price Edit state: { itemId: string, price: number } | null
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [quickPriceVal, setQuickPriceVal] = useState<number>(0);

  // Edit Item Modal State (full editor)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  // Add Item Form State
  const initialNewItem: Partial<MenuItem> = {
    name: '',
    marathiName: '',
    description: '',
    price: 149,
    category: 'coffee-hot',
    isVeg: true,
    isBestseller: false,
    isChefSpecial: false,
    spicyLevel: 0,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
  };
  const [newItemData, setNewItemData] = useState<Partial<MenuItem>>(initialNewItem);
  const [addFormSuccess, setAddFormSuccess] = useState(false);

  // Bulk Price Adjust state
  const [bulkType, setBulkType] = useState<'percent' | 'fixed'>('percent');
  const [bulkValue, setBulkValue] = useState<number>(10);
  const [bulkSuccessMsg, setBulkSuccessMsg] = useState('');

  // Confirmation dialogs
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  // Current Saved Password
  const currentSavedPassword = useMemo(() => {
    try {
      return localStorage.getItem(DEFAULT_PASSWORD_KEY) || DEFAULT_PASSWORD;
    } catch {
      return DEFAULT_PASSWORD;
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim() === currentSavedPassword) {
      setIsOwnerAuthenticated(true);
      setAuthError('');
      setPasswordInput('');
    } else {
      setAuthError('Incorrect owner password. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsOwnerAuthenticated(false);
    setPasswordInput('');
    setActiveTab('menu');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPasswordInput.trim().length < 4) {
      setAuthError('Password must be at least 4 characters long.');
      return;
    }
    try {
      localStorage.setItem(DEFAULT_PASSWORD_KEY, newPasswordInput.trim());
      setPasswordChangeSuccess(true);
      setNewPasswordInput('');
      setIsChangingPassword(false);
      setTimeout(() => setPasswordChangeSuccess(false), 3000);
    } catch (e) {
      setAuthError('Failed to save new password.');
    }
  };

  // Quick Price Save
  const handleSaveQuickPrice = (item: MenuItem) => {
    if (quickPriceVal > 0) {
      onUpdateMenuItem({
        ...item,
        price: quickPriceVal,
      });
    }
    setEditingPriceId(null);
  };

  // Toggle Availability
  const handleToggleAvailability = (item: MenuItem) => {
    const isCurrentlyAvailable = item.isAvailable !== false;
    onUpdateMenuItem({
      ...item,
      isAvailable: !isCurrentlyAvailable,
    });
  };

  // Toggle Badges
  const handleToggleBadge = (item: MenuItem, badge: 'bestseller' | 'special') => {
    if (badge === 'bestseller') {
      onUpdateMenuItem({
        ...item,
        isBestseller: !item.isBestseller,
      });
    } else {
      onUpdateMenuItem({
        ...item,
        isChefSpecial: !item.isChefSpecial,
      });
    }
  };

  // Add Item Submit
  const handleAddNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemData.name || !newItemData.price) {
      return;
    }

    const generatedId = `item-${Date.now()}`;
    const itemToCreate: MenuItem = {
      id: generatedId,
      name: newItemData.name.trim(),
      marathiName: newItemData.marathiName?.trim() || undefined,
      description: newItemData.description?.trim() || '',
      price: Number(newItemData.price),
      category: (newItemData.category || 'coffee-hot') as MenuItem['category'],
      isVeg: !!newItemData.isVeg,
      isBestseller: !!newItemData.isBestseller,
      isChefSpecial: !!newItemData.isChefSpecial,
      spicyLevel: (newItemData.spicyLevel || 0) as 0 | 1 | 2 | 3,
      image: newItemData.image?.trim() || 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
      isAvailable: true,
    };

    onAddMenuItem(itemToCreate);
    setAddFormSuccess(true);
    setNewItemData(initialNewItem);
    setTimeout(() => {
      setAddFormSuccess(false);
      setActiveTab('menu');
    }, 1500);
  };

  // Save Full Edit
  const handleSaveFullEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    onUpdateMenuItem(editingItem);
    setEditingItem(null);
  };

  // Bulk Price Apply
  const handleApplyBulkPrices = () => {
    if (!bulkValue || isNaN(bulkValue)) return;
    onBulkUpdatePrices({ type: bulkType, value: Number(bulkValue) });
    setBulkSuccessMsg(
      bulkType === 'percent'
        ? `Adjusted all prices by ${bulkValue > 0 ? '+' : ''}${bulkValue}% successfully!`
        : `Adjusted all prices by ${bulkValue > 0 ? '+' : ''}₹${bulkValue} successfully!`
    );
    setTimeout(() => {
      setBulkSuccessMsg('');
      setActiveTab('menu');
    }, 2000);
  };

  // Filtered Menu Items
  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      const isItemAvailable = item.isAvailable !== false;
      const matchesAvail =
        filterAvailability === 'all' ||
        (filterAvailability === 'available' && isItemAvailable) ||
        (filterAvailability === 'soldout' && !isItemAvailable);

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.marathiName && item.marathiName.toLowerCase().includes(q)) ||
        item.description.toLowerCase().includes(q);

      return matchesCat && matchesAvail && matchesSearch;
    });
  }, [menuItems, selectedCategory, filterAvailability, searchQuery]);

  // Summary statistics
  const stats = useMemo(() => {
    const total = menuItems.length;
    const vegCount = menuItems.filter((i) => i.isVeg).length;
    const nonVegCount = total - vegCount;
    const soldOutCount = menuItems.filter((i) => i.isAvailable === false).length;
    const avgPrice = total > 0 ? Math.round(menuItems.reduce((acc, i) => acc + i.price, 0) / total) : 0;
    return { total, vegCount, nonVegCount, soldOutCount, avgPrice };
  }, [menuItems]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        id="owner-portal-modal-overlay"
        className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-5xl bg-[#120d09] border border-[#d4af37]/35 rounded-3xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh]"
        >
          {/* Modal Header */}
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-[#1a120b] via-[#221811] to-[#1a120b] shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full p-[1.5px] bg-gradient-to-br from-[#f3e5ab] via-[#d4af37] to-[#8a6b18] shrink-0 overflow-hidden shadow-md">
                <img
                  src={CAFE_LOGO}
                  alt="The Glitters Cafe Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-serif flex items-center gap-2">
                  <span>Owner Operations Portal</span>
                  {isOwnerAuthenticated && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-900/60 text-emerald-400 border border-emerald-500/40 text-xs font-sans font-medium flex items-center gap-1">
                      <Check className="w-3 h-3" /> Live Mode
                    </span>
                  )}
                </h3>
                <p className="text-xs text-[#baa998] font-light">
                  Direct live control over cafe prices, dishes, availability & combos
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isOwnerAuthenticated && (
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-xl bg-[#221811] hover:bg-rose-950/60 border border-white/10 hover:border-rose-500/40 text-xs text-[#baa998] hover:text-rose-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                  title="Lock & Log Out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Log Out</span>
                </button>
              )}

              <button
                id="close-owner-modal-btn"
                onClick={onClose}
                className="p-2 rounded-xl bg-[#221811] hover:bg-[#2e2017] border border-white/10 text-[#baa998] hover:text-white transition-colors cursor-pointer"
                title="Close Portal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body: Login View OR Authenticated Control Panel */}
          {!isOwnerAuthenticated ? (
            /* PASSWORD AUTHENTICATION SCREEN */
            <div className="p-6 sm:p-10 flex flex-col items-center justify-center max-w-md mx-auto my-6 text-center">
              <div className="w-16 h-16 rounded-3xl bg-[#241a12] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] shadow-xl shadow-[#d4af37]/10 mb-5">
                <Lock className="w-8 h-8" />
              </div>

              <h4 className="text-2xl font-bold text-white font-serif mb-2">
                Owner & Staff Login
              </h4>
              <p className="text-xs sm:text-sm text-[#baa998] mb-6 leading-relaxed">
                Enter your secure owner passkey to access live menu editor, update item prices, and toggle out-of-stock items.
              </p>

              {/* Password Form */}
              <form onSubmit={handleLogin} className="w-full space-y-4 text-left">
                <div>
                  <label className="block text-xs font-semibold text-[#ded3c5] mb-1.5 uppercase tracking-wider font-serif">
                    Owner Password
                  </label>
                  <div className="relative">
                    <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#a89582]" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={passwordInput}
                      onChange={(e) => {
                        setPasswordInput(e.target.value);
                        setAuthError('');
                      }}
                      placeholder="Enter owner passkey"
                      autoFocus
                      required
                      className="w-full pl-10 pr-10 py-3 rounded-xl bg-[#1a120c] border border-[#d4af37]/30 text-white placeholder-[#6e5d4f] focus:outline-none focus:border-[#d4af37] text-sm shadow-inner font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a89582] hover:text-white"
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {authError && (
                  <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-600/40 text-xs text-rose-300 flex items-center gap-2 animate-shake">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{authError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e5c158] to-[#b8860b] text-black font-bold text-sm hover:brightness-110 shadow-lg shadow-[#d4af37]/20 transition-all cursor-pointer flex items-center justify-center gap-2 font-serif"
                >
                  <Unlock className="w-4 h-4" />
                  <span>Unlock Management Console</span>
                </button>
              </form>

              {/* Password Hint Helper */}
              <div className="mt-6 p-3.5 rounded-2xl bg-[#1c140d] border border-white/5 text-xs text-[#a89582] flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#d4af37]" />
                  <span>Default Passkey:</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPasswordInput('glitters123')}
                  className="px-2.5 py-1 rounded bg-[#2a1e15] border border-[#d4af37]/30 text-[#d4af37] font-mono font-bold hover:bg-[#d4af37] hover:text-black transition-colors cursor-pointer"
                >
                  glitters123
                </button>
              </div>
            </div>
          ) : (
            /* AUTHENTICATED OWNER CONTROL PANEL */
            <div className="flex-1 flex flex-col overflow-hidden">
              
              {/* Top Navigation Tabs & Quick Stats */}
              <div className="px-6 pt-4 pb-3 border-b border-white/10 bg-[#17100b] shrink-0 space-y-4">
                
                {/* Statistics Highlights */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#1e150e] border border-white/5">
                    <span className="text-[#8c7b6c] block">Total Dishes</span>
                    <span className="text-base font-bold text-white font-serif">{stats.total}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#1e150e] border border-white/5">
                    <span className="text-emerald-400 block">Pure Veg</span>
                    <span className="text-base font-bold text-emerald-400 font-serif">{stats.vegCount}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#1e150e] border border-white/5">
                    <span className="text-rose-400 block">Non-Veg</span>
                    <span className="text-base font-bold text-rose-400 font-serif">{stats.nonVegCount}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#1e150e] border border-white/5">
                    <span className="text-[#d4af37] block">Avg. Price</span>
                    <span className="text-base font-bold text-[#d4af37] font-serif">₹{stats.avgPrice}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#1e150e] border border-white/5 col-span-2 sm:col-span-1">
                    <span className="text-amber-400 block">Sold Out Today</span>
                    <span className="text-base font-bold text-amber-400 font-serif">{stats.soldOutCount}</span>
                  </div>
                </div>

                {/* Sub Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#120d09] border border-white/10 text-xs">
                    <button
                      onClick={() => setActiveTab('menu')}
                      className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                        activeTab === 'menu'
                          ? 'bg-[#d4af37] text-black font-bold shadow-md'
                          : 'text-[#baa998] hover:text-white'
                      }`}
                    >
                      <UtensilsCrossed className="w-3.5 h-3.5" />
                      <span>Live Menu & Prices ({menuItems.length})</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('add')}
                      className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                        activeTab === 'add'
                          ? 'bg-[#d4af37] text-black font-bold shadow-md'
                          : 'text-[#baa998] hover:text-white'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add New Dish</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('bulk')}
                      className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                        activeTab === 'bulk'
                          ? 'bg-[#d4af37] text-black font-bold shadow-md'
                          : 'text-[#baa998] hover:text-white'
                      }`}
                    >
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>Bulk Price Tool</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('settings')}
                      className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                        activeTab === 'settings'
                          ? 'bg-[#d4af37] text-black font-bold shadow-md'
                          : 'text-[#baa998] hover:text-white'
                      }`}
                    >
                      <Sliders className="w-3.5 h-3.5" />
                      <span>Owner Settings</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setResetConfirmOpen(true)}
                      className="px-3 py-1.5 rounded-xl bg-[#241a12] hover:bg-[#332316] border border-[#d4af37]/30 text-xs text-[#baa998] hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
                      title="Reset menu to default seed items"
                    >
                      <RefreshCw className="w-3 h-3 text-[#d4af37]" />
                      <span className="hidden sm:inline">Reset Default Menu</span>
                    </button>
                  </div>
                </div>

              </div>

              {/* Tab Content 1: Live Menu Items & Quick Price Table */}
              {activeTab === 'menu' && (
                <div className="flex-1 flex flex-col overflow-hidden p-6">
                  
                  {/* Search and Filters Bar */}
                  <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between pb-4 border-b border-white/5">
                    {/* Search */}
                    <div className="relative flex-1 max-w-sm">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8c7b6c]" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search item to edit price or details..."
                        className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#1a120c] border border-white/10 text-xs text-white placeholder-[#6e5d4f] focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>

                    {/* Category Filter Dropdown */}
                    <div className="flex items-center gap-2">
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="px-3 py-2 rounded-xl bg-[#1a120c] border border-white/10 text-xs text-[#ded3c5] focus:outline-none focus:border-[#d4af37]"
                      >
                        <option value="all">All Categories ({menuItems.length})</option>
                        {MENU_CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      </select>

                      <select
                        value={filterAvailability}
                        onChange={(e) => setFilterAvailability(e.target.value as any)}
                        className="px-3 py-2 rounded-xl bg-[#1a120c] border border-white/10 text-xs text-[#ded3c5] focus:outline-none focus:border-[#d4af37]"
                      >
                        <option value="all">All Statuses</option>
                        <option value="available">Available Only</option>
                        <option value="soldout">Sold Out Only</option>
                      </select>
                    </div>
                  </div>

                  {/* Table View of Menu Items */}
                  <div className="flex-1 overflow-y-auto mt-4 pr-1 space-y-2.5">
                    {filteredItems.length === 0 ? (
                      <div className="text-center py-12 text-[#8c7b6c] text-xs">
                        No menu items matching your search criteria.
                      </div>
                    ) : (
                      filteredItems.map((item) => {
                        const isAvailable = item.isAvailable !== false;
                        const isEditingPrice = editingPriceId === item.id;

                        return (
                          <div
                            key={item.id}
                            className={`p-3 sm:p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                              isAvailable
                                ? 'bg-[#18110b] border-white/10 hover:border-[#d4af37]/40'
                                : 'bg-[#140e0a] border-amber-900/30 opacity-75'
                            }`}
                          >
                            {/* Item Left: Image & Name */}
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={item.image}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                className="w-12 h-12 rounded-xl object-cover border border-white/10 shrink-0 bg-[#241a12]"
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span
                                    className={`w-3.5 h-3.5 rounded-sm flex items-center justify-center border shrink-0 ${
                                      item.isVeg ? 'border-emerald-500' : 'border-rose-500'
                                    }`}
                                    title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                                  >
                                    <span
                                      className={`w-1.5 h-1.5 rounded-full ${
                                        item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'
                                      }`}
                                    />
                                  </span>

                                  <h5 className="text-sm font-bold text-white truncate font-serif">
                                    {item.name}
                                  </h5>

                                  {item.marathiName && (
                                    <span className="text-[11px] text-[#baa998] italic hidden md:inline">
                                      ({item.marathiName})
                                    </span>
                                  )}

                                  {item.isBestseller && (
                                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold flex items-center gap-0.5 border border-amber-500/30">
                                      <Flame className="w-2.5 h-2.5" /> Best
                                    </span>
                                  )}

                                  {item.isChefSpecial && (
                                    <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-bold flex items-center gap-0.5 border border-purple-500/30">
                                      <Sparkles className="w-2.5 h-2.5" /> Chef
                                    </span>
                                  )}

                                  {!isAvailable && (
                                    <span className="px-2 py-0.5 rounded-full bg-rose-950/80 text-rose-300 text-[10px] font-bold border border-rose-600/40">
                                      Sold Out Today
                                    </span>
                                  )}
                                </div>

                                <p className="text-[11px] text-[#8c7b6c] truncate mt-0.5 font-light max-w-md">
                                  {item.description}
                                </p>
                              </div>
                            </div>

                            {/* Item Right: Price Editor & Actions */}
                            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/5">
                              
                              {/* Price Edit Control */}
                              <div className="flex items-center gap-1.5 bg-[#120d09] px-2.5 py-1.5 rounded-xl border border-[#d4af37]/30">
                                <span className="text-xs text-[#d4af37] font-bold">₹</span>
                                {isEditingPrice ? (
                                  <div className="flex items-center gap-1">
                                    <input
                                      type="number"
                                      value={quickPriceVal}
                                      onChange={(e) => setQuickPriceVal(Number(e.target.value))}
                                      onKeyDown={(e) => {
                                        if (e.key === 'Enter') handleSaveQuickPrice(item);
                                        if (e.key === 'Escape') setEditingPriceId(null);
                                      }}
                                      autoFocus
                                      className="w-16 px-1.5 py-0.5 rounded bg-black text-white text-xs font-bold text-center border border-[#d4af37] focus:outline-none"
                                    />
                                    <button
                                      onClick={() => handleSaveQuickPrice(item)}
                                      className="p-1 rounded bg-emerald-600 text-white hover:bg-emerald-500 text-xs cursor-pointer"
                                      title="Save Price"
                                    >
                                      <Check className="w-3 h-3" />
                                    </button>
                                    <button
                                      onClick={() => setEditingPriceId(null)}
                                      className="p-1 rounded bg-[#241a12] text-[#baa998] hover:text-white text-xs cursor-pointer"
                                      title="Cancel"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => {
                                      setEditingPriceId(item.id);
                                      setQuickPriceVal(item.price);
                                    }}
                                    className="flex items-center gap-1 text-sm font-bold text-white hover:text-[#d4af37] transition-colors cursor-pointer"
                                    title="Click to edit price"
                                  >
                                    <span>{item.price}</span>
                                    <Edit2 className="w-3 h-3 text-[#baa998] opacity-60 hover:opacity-100 ml-0.5" />
                                  </button>
                                )}
                              </div>

                              {/* Availability Switch */}
                              <button
                                onClick={() => handleToggleAvailability(item)}
                                className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer flex items-center gap-1 ${
                                  isAvailable
                                    ? 'bg-emerald-950/40 text-emerald-300 border-emerald-600/30 hover:bg-emerald-900/60'
                                    : 'bg-rose-950/40 text-rose-300 border-rose-600/30 hover:bg-rose-900/60'
                                }`}
                                title="Toggle In-Stock / Out of Stock"
                              >
                                <span>{isAvailable ? 'In Stock' : 'Sold Out'}</span>
                              </button>

                              {/* Full Edit Modal Trigger */}
                              <button
                                onClick={() => setEditingItem({ ...item })}
                                className="p-2 rounded-xl bg-[#241a12] hover:bg-[#332316] border border-white/10 text-[#baa998] hover:text-white transition-colors cursor-pointer"
                                title="Edit full item details"
                              >
                                <Edit2 className="w-3.5 h-3.5 text-[#d4af37]" />
                              </button>

                              {/* Delete Item */}
                              <button
                                onClick={() => setDeleteConfirmId(item.id)}
                                className="p-2 rounded-xl bg-[#241a12] hover:bg-rose-950/60 border border-white/10 hover:border-rose-500/40 text-[#baa998] hover:text-rose-300 transition-colors cursor-pointer"
                                title="Delete item from menu"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>

                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                </div>
              )}

              {/* Tab Content 2: Add New Menu Item Form */}
              {activeTab === 'add' && (
                <div className="flex-1 overflow-y-auto p-6 max-w-2xl mx-auto w-full">
                  <div className="mb-6 pb-3 border-b border-white/10">
                    <h4 className="text-xl font-bold text-white font-serif">Add New Menu Item</h4>
                    <p className="text-xs text-[#baa998]">
                      Create a new signature coffee, beverage, pasta, or starter for The Glitters Cafe menu.
                    </p>
                  </div>

                  {addFormSuccess && (
                    <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-sm text-emerald-300 flex items-center gap-2 mb-6 animate-in fade-in">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      <span>New menu item has been added successfully to the live menu!</span>
                    </div>
                  )}

                  <form onSubmit={handleAddNewItem} className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div>
                        <label className="block font-semibold text-[#ded3c5] mb-1">
                          Dish / Drink Name (English) *
                        </label>
                        <input
                          type="text"
                          required
                          value={newItemData.name || ''}
                          onChange={(e) => setNewItemData({ ...newItemData, name: e.target.value })}
                          placeholder="e.g. Hazelnut Frappe Gold"
                          className="w-full p-2.5 rounded-xl bg-[#1a120c] border border-white/10 text-white placeholder-[#6e5d4f] focus:outline-none focus:border-[#d4af37]"
                        />
                      </div>

                      {/* Marathi / Regional Name */}
                      <div>
                        <label className="block font-semibold text-[#ded3c5] mb-1">
                          Marathi / Hindi Name (Optional)
                        </label>
                        <input
                          type="text"
                          value={newItemData.marathiName || ''}
                          onChange={(e) => setNewItemData({ ...newItemData, marathiName: e.target.value })}
                          placeholder="e.g. हेझलनट फ्रॅपे"
                          className="w-full p-2.5 rounded-xl bg-[#1a120c] border border-white/10 text-white placeholder-[#6e5d4f] focus:outline-none focus:border-[#d4af37]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Category */}
                      <div>
                        <label className="block font-semibold text-[#ded3c5] mb-1">
                          Category *
                        </label>
                        <select
                          value={newItemData.category || 'coffee-hot'}
                          onChange={(e) => setNewItemData({ ...newItemData, category: e.target.value as any })}
                          className="w-full p-2.5 rounded-xl bg-[#1a120c] border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                        >
                          {MENU_CATEGORIES.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Price */}
                      <div>
                        <label className="block font-semibold text-[#ded3c5] mb-1">
                          Price in ₹ (INR) *
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#d4af37] font-bold">₹</span>
                          <input
                            type="number"
                            required
                            min="1"
                            value={newItemData.price || ''}
                            onChange={(e) => setNewItemData({ ...newItemData, price: Number(e.target.value) })}
                            placeholder="149"
                            className="w-full pl-7 pr-3 py-2.5 rounded-xl bg-[#1a120c] border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                          />
                        </div>
                      </div>

                      {/* Dietary Type */}
                      <div>
                        <label className="block font-semibold text-[#ded3c5] mb-1">
                          Dietary Preference *
                        </label>
                        <div className="flex items-center gap-3 pt-2">
                          <label className="flex items-center gap-1.5 cursor-pointer text-emerald-400 font-medium">
                            <input
                              type="radio"
                              name="dietary"
                              checked={newItemData.isVeg === true}
                              onChange={() => setNewItemData({ ...newItemData, isVeg: true })}
                              className="accent-emerald-500"
                            />
                            <span>Pure Veg</span>
                          </label>
                          <label className="flex items-center gap-1.5 cursor-pointer text-rose-400 font-medium">
                            <input
                              type="radio"
                              name="dietary"
                              checked={newItemData.isVeg === false}
                              onChange={() => setNewItemData({ ...newItemData, isVeg: false })}
                              className="accent-rose-500"
                            />
                            <span>Non-Veg</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block font-semibold text-[#ded3c5] mb-1">
                        Ingredients & Flavor Description
                      </label>
                      <textarea
                        rows={2}
                        value={newItemData.description || ''}
                        onChange={(e) => setNewItemData({ ...newItemData, description: e.target.value })}
                        placeholder="Freshly pulled double espresso shot with steamed whole milk and velvety foam..."
                        className="w-full p-2.5 rounded-xl bg-[#1a120c] border border-white/10 text-white placeholder-[#6e5d4f] focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>

                    {/* Image URL with Preview */}
                    <div>
                      <label className="block font-semibold text-[#ded3c5] mb-1">
                        Photo Image URL
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="url"
                          value={newItemData.image || ''}
                          onChange={(e) => setNewItemData({ ...newItemData, image: e.target.value })}
                          placeholder="https://images.unsplash.com/..."
                          className="flex-1 p-2.5 rounded-xl bg-[#1a120c] border border-white/10 text-white placeholder-[#6e5d4f] focus:outline-none focus:border-[#d4af37]"
                        />
                        {newItemData.image && (
                          <img
                            src={newItemData.image}
                            alt="Preview"
                            className="w-10 h-10 rounded-xl object-cover border border-white/10"
                          />
                        )}
                      </div>
                    </div>

                    {/* Badges & Flags */}
                    <div className="p-3.5 rounded-2xl bg-[#18110b] border border-white/5 space-y-2">
                      <span className="text-[11px] font-semibold text-[#a89582] block uppercase tracking-wider">
                        Special Badges & Highlights
                      </span>
                      <div className="flex flex-wrap gap-4">
                        <label className="flex items-center gap-2 cursor-pointer text-amber-300">
                          <input
                            type="checkbox"
                            checked={!!newItemData.isBestseller}
                            onChange={(e) => setNewItemData({ ...newItemData, isBestseller: e.target.checked })}
                            className="accent-amber-500 w-4 h-4"
                          />
                          <span className="flex items-center gap-1">
                            <Flame className="w-3.5 h-3.5" /> Bestseller Dish
                          </span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer text-purple-300">
                          <input
                            type="checkbox"
                            checked={!!newItemData.isChefSpecial}
                            onChange={(e) => setNewItemData({ ...newItemData, isChefSpecial: e.target.checked })}
                            className="accent-purple-500 w-4 h-4"
                          />
                          <span className="flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5" /> Chef's Special
                          </span>
                        </label>
                      </div>
                    </div>

                    {/* Submit button */}
                    <div className="pt-4 flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveTab('menu')}
                        className="px-5 py-2.5 rounded-xl bg-[#241a12] text-[#baa998] hover:text-white transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e5c158] to-[#b8860b] text-black font-bold text-xs hover:brightness-110 shadow-lg shadow-[#d4af37]/20 transition-all cursor-pointer flex items-center gap-2 font-serif"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Publish Dish to Menu</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Tab Content 3: Bulk Price Tool */}
              {activeTab === 'bulk' && (
                <div className="flex-1 overflow-y-auto p-6 max-w-xl mx-auto w-full">
                  <div className="mb-6 pb-3 border-b border-white/10">
                    <h4 className="text-xl font-bold text-white font-serif flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-[#d4af37]" />
                      <span>Bulk Price Adjustment Tool</span>
                    </h4>
                    <p className="text-xs text-[#baa998]">
                      Quickly update all menu item prices together (e.g. seasonal revision or promotional discount).
                    </p>
                  </div>

                  {bulkSuccessMsg && (
                    <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-sm text-emerald-300 flex items-center gap-2 mb-6 animate-in fade-in">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      <span>{bulkSuccessMsg}</span>
                    </div>
                  )}

                  <div className="space-y-6 text-xs">
                    {/* Mode Selector */}
                    <div>
                      <label className="block font-semibold text-[#ded3c5] mb-2 uppercase tracking-wider">
                        Adjustment Type
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setBulkType('percent')}
                          className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                            bulkType === 'percent'
                              ? 'bg-[#d4af37] text-black border-[#d4af37] font-bold shadow-md'
                              : 'bg-[#1a120c] text-[#ded3c5] border-white/10 hover:border-white/20'
                          }`}
                        >
                          <Percent className="w-4 h-4 mx-auto mb-1" />
                          <span>Percentage (% Change)</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setBulkType('fixed')}
                          className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                            bulkType === 'fixed'
                              ? 'bg-[#d4af37] text-black border-[#d4af37] font-bold shadow-md'
                              : 'bg-[#1a120c] text-[#ded3c5] border-white/10 hover:border-white/20'
                          }`}
                        >
                          <DollarSign className="w-4 h-4 mx-auto mb-1" />
                          <span>Fixed Amount (±₹ Change)</span>
                        </button>
                      </div>
                    </div>

                    {/* Value Input */}
                    <div>
                      <label className="block font-semibold text-[#ded3c5] mb-1.5">
                        {bulkType === 'percent'
                          ? 'Percentage adjustment (e.g. 10 for +10%, or -5 for -5% discount)'
                          : 'Amount to add/subtract in ₹ (e.g. 10 for +₹10, or -20 for -₹20)'}
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          value={bulkValue}
                          onChange={(e) => setBulkValue(Number(e.target.value))}
                          placeholder={bulkType === 'percent' ? '10' : '10'}
                          className="w-full p-3 rounded-xl bg-[#1a120c] border border-white/10 text-white font-mono text-sm focus:outline-none focus:border-[#d4af37]"
                        />
                      </div>
                    </div>

                    {/* Simulation Preview */}
                    <div className="p-4 rounded-2xl bg-[#18110b] border border-white/5 space-y-2">
                      <span className="text-[11px] font-semibold text-[#a89582] block uppercase tracking-wider">
                        Example Price Transformations
                      </span>
                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div className="p-2 rounded bg-[#120d09]">
                          <span className="text-[#8c7b6c] block text-[10px]">₹100 Item</span>
                          <span className="font-bold text-[#d4af37]">
                            → ₹{bulkType === 'percent' ? Math.round(100 * (1 + bulkValue / 100)) : 100 + bulkValue}
                          </span>
                        </div>
                        <div className="p-2 rounded bg-[#120d09]">
                          <span className="text-[#8c7b6c] block text-[10px]">₹200 Item</span>
                          <span className="font-bold text-[#d4af37]">
                            → ₹{bulkType === 'percent' ? Math.round(200 * (1 + bulkValue / 100)) : 200 + bulkValue}
                          </span>
                        </div>
                        <div className="p-2 rounded bg-[#120d09]">
                          <span className="text-[#8c7b6c] block text-[10px]">₹350 Item</span>
                          <span className="font-bold text-[#d4af37]">
                            → ₹{bulkType === 'percent' ? Math.round(350 * (1 + bulkValue / 100)) : 350 + bulkValue}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Apply Button */}
                    <button
                      onClick={handleApplyBulkPrices}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#e5c158] to-[#b8860b] text-black font-bold text-sm hover:brightness-110 shadow-lg shadow-[#d4af37]/20 transition-all cursor-pointer flex items-center justify-center gap-2 font-serif"
                    >
                      <Check className="w-4 h-4" />
                      <span>Apply Revision Across All {menuItems.length} Dishes</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Tab Content 4: Settings & Change Password */}
              {activeTab === 'settings' && (
                <div className="flex-1 overflow-y-auto p-6 max-w-md mx-auto w-full">
                  <div className="mb-6 pb-3 border-b border-white/10">
                    <h4 className="text-xl font-bold text-white font-serif flex items-center gap-2">
                      <KeyRound className="w-5 h-5 text-[#d4af37]" />
                      <span>Owner Portal Passkey</span>
                    </h4>
                    <p className="text-xs text-[#baa998]">
                      Change the master password used to access this owner management panel.
                    </p>
                  </div>

                  {passwordChangeSuccess && (
                    <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-300 flex items-center gap-2 mb-6">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Password changed successfully and saved to this browser!</span>
                    </div>
                  )}

                  <form onSubmit={handleChangePassword} className="space-y-4 text-xs">
                    <div>
                      <label className="block font-semibold text-[#ded3c5] mb-1.5">
                        New Passkey (min 4 characters)
                      </label>
                      <input
                        type="text"
                        required
                        value={newPasswordInput}
                        onChange={(e) => setNewPasswordInput(e.target.value)}
                        placeholder="Enter new passkey"
                        className="w-full p-3 rounded-xl bg-[#1a120c] border border-white/10 text-white font-mono focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#d4af37] text-black font-bold text-xs hover:bg-[#e5c158] transition-colors cursor-pointer font-serif"
                    >
                      Update Passkey
                    </button>
                  </form>
                </div>
              )}

            </div>
          )}

          {/* Full Item Edit Sub-Modal */}
          <AnimatePresence>
            {editingItem && (
              <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full max-w-lg bg-[#16100b] border border-[#d4af37]/40 rounded-3xl p-6 shadow-2xl space-y-4 text-xs max-h-[85vh] overflow-y-auto"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <h4 className="text-base font-bold text-white font-serif">
                      Edit Dish Details
                    </h4>
                    <button
                      onClick={() => setEditingItem(null)}
                      className="text-[#8c7b6c] hover:text-white p-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveFullEdit} className="space-y-3.5">
                    <div>
                      <label className="block font-semibold text-[#ded3c5] mb-1">
                        Dish Name (English)
                      </label>
                      <input
                        type="text"
                        required
                        value={editingItem.name}
                        onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-[#120d09] border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-[#ded3c5] mb-1">
                        Marathi / Local Name
                      </label>
                      <input
                        type="text"
                        value={editingItem.marathiName || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, marathiName: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-[#120d09] border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold text-[#ded3c5] mb-1">
                          Price in ₹
                        </label>
                        <input
                          type="number"
                          required
                          min="1"
                          value={editingItem.price}
                          onChange={(e) => setEditingItem({ ...editingItem, price: Number(e.target.value) })}
                          className="w-full p-2.5 rounded-xl bg-[#120d09] border border-white/10 text-white font-bold text-[#d4af37] focus:outline-none focus:border-[#d4af37]"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-[#ded3c5] mb-1">
                          Category
                        </label>
                        <select
                          value={editingItem.category}
                          onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value as any })}
                          className="w-full p-2.5 rounded-xl bg-[#120d09] border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                        >
                          {MENU_CATEGORIES.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-[#ded3c5] mb-1">
                        Description
                      </label>
                      <textarea
                        rows={2}
                        value={editingItem.description}
                        onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-[#120d09] border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-[#ded3c5] mb-1">
                        Image URL
                      </label>
                      <input
                        type="url"
                        value={editingItem.image}
                        onChange={(e) => setEditingItem({ ...editingItem, image: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-[#120d09] border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>

                    <div className="flex flex-wrap gap-4 pt-2">
                      <label className="flex items-center gap-1.5 cursor-pointer text-emerald-400 font-medium">
                        <input
                          type="checkbox"
                          checked={editingItem.isVeg}
                          onChange={(e) => setEditingItem({ ...editingItem, isVeg: e.target.checked })}
                          className="accent-emerald-500"
                        />
                        <span>Pure Vegetarian</span>
                      </label>

                      <label className="flex items-center gap-1.5 cursor-pointer text-amber-300 font-medium">
                        <input
                          type="checkbox"
                          checked={!!editingItem.isBestseller}
                          onChange={(e) => setEditingItem({ ...editingItem, isBestseller: e.target.checked })}
                          className="accent-amber-500"
                        />
                        <span>Bestseller</span>
                      </label>

                      <label className="flex items-center gap-1.5 cursor-pointer text-purple-300 font-medium">
                        <input
                          type="checkbox"
                          checked={!!editingItem.isChefSpecial}
                          onChange={(e) => setEditingItem({ ...editingItem, isChefSpecial: e.target.checked })}
                          className="accent-purple-500"
                        />
                        <span>Chef's Special</span>
                      </label>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingItem(null)}
                        className="px-4 py-2 rounded-xl bg-[#241a12] text-[#baa998] hover:text-white"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-[#d4af37] text-black font-bold font-serif hover:bg-[#e5c158]"
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Delete Confirmation Alert */}
          <AnimatePresence>
            {deleteConfirmId && (
              <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full max-w-sm bg-[#18110b] border border-rose-600/40 rounded-3xl p-6 shadow-2xl text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-rose-950/80 border border-rose-500/40 flex items-center justify-center text-rose-400 mx-auto">
                    <Trash2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white font-serif">
                    Delete Dish?
                  </h4>
                  <p className="text-xs text-[#baa998]">
                    Are you sure you want to delete this dish from the cafe menu? This action can be restored anytime by resetting the default menu.
                  </p>
                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      onClick={() => setDeleteConfirmId(null)}
                      className="px-4 py-2 rounded-xl bg-[#241a12] text-xs text-[#baa998] hover:text-white cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        onDeleteMenuItem(deleteConfirmId);
                        setDeleteConfirmId(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs cursor-pointer shadow-lg shadow-rose-600/30"
                    >
                      Yes, Delete
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Reset Menu Confirmation Alert */}
          <AnimatePresence>
            {resetConfirmOpen && (
              <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full max-w-sm bg-[#18110b] border border-[#d4af37]/40 rounded-3xl p-6 shadow-2xl text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-[#2a1e15] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] mx-auto">
                    <RefreshCw className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white font-serif">
                    Reset to Default Menu?
                  </h4>
                  <p className="text-xs text-[#baa998]">
                    This will revert all dish names, prices, and availability back to The Glitters Cafe original printed card seeds.
                  </p>
                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      onClick={() => setResetConfirmOpen(false)}
                      className="px-4 py-2 rounded-xl bg-[#241a12] text-xs text-[#baa998] hover:text-white cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        onResetMenuToDefault();
                        setResetConfirmOpen(false);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-black font-bold text-xs cursor-pointer shadow-lg"
                    >
                      Yes, Reset Menu
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
