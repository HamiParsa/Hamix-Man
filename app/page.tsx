"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  ChevronDown,
  SlidersHorizontal,
  ArrowLeft,
  ArrowUpLeft,
  Plus,
  Minus,
  Trash2,
  Check,
  Truck,
  ShieldCheck,
  RefreshCw,
  Star,
  Shirt,
  Watch,
  Footprints,
  Glasses,
  Sparkles,
  Package,
  ChevronLeft,
  ChevronRight,
  SearchX,
  CircleX,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  image: string;
  colors: string[];
  sizes: string[];
  badge?: string;
  description: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "کت جین مردانه مدل کلاسیک",
    brand: "HAMIX STUDIO",
    category: "jackets",
    price: 2890000,
    oldPrice: 3590000,
    discount: 19,
    rating: 4.8,
    reviews: 124,
    image:
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=900&q=85",
    colors: ["مشکی", "آبی", "ذغالی"],
    sizes: ["M", "L", "XL", "XXL"],
    badge: "پرفروش",
    description:
      "کت جین با فرم مدرن و برش استاندارد؛ مناسب استایل روزمره و خیابانی.",
  },
  {
    id: 2,
    name: "تیشرت اورسایز پنبه‌ای",
    brand: "FORM / 01",
    category: "tshirts",
    price: 890000,
    oldPrice: 1190000,
    discount: 25,
    rating: 4.7,
    reviews: 86,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
    colors: ["سفید", "مشکی", "کرم"],
    sizes: ["M", "L", "XL"],
    badge: "تخفیف ویژه",
    description:
      "تیشرت پنبه‌ای با فرم آزاد، مناسب استفاده روزانه و ترکیب با استایل لایه‌ای.",
  },
  {
    id: 3,
    name: "هودی مردانه مینیمال",
    brand: "NORTH / 92",
    category: "hoodies",
    price: 1950000,
    rating: 4.9,
    reviews: 203,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
    colors: ["مشکی", "طوسی", "قهوه‌ای"],
    sizes: ["M", "L", "XL", "XXL"],
    badge: "جدید",
    description:
      "هودی با طراحی ساده و کاربردی، مناسب استایل خیابانی و روزهای سرد.",
  },
  {
    id: 4,
    name: "استایل رسمی کت تک مردانه",
    brand: "ATELIER M",
    category: "formal",
    price: 4650000,
    oldPrice: 5200000,
    discount: 11,
    rating: 4.6,
    reviews: 47,
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85",
    colors: ["مشکی", "سرمه‌ای"],
    sizes: ["48", "50", "52", "54"],
    description:
      "کت تک با برش خوش‌فرم و ظاهر مینیمال برای موقعیت‌های رسمی و نیمه‌رسمی.",
  },
  {
    id: 5,
    name: "پیراهن مردانه آستین بلند",
    brand: "HAMIX ESSENTIALS",
    category: "shirts",
    price: 1680000,
    oldPrice: 1990000,
    discount: 16,
    rating: 4.5,
    reviews: 65,
    image:
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85",
    colors: ["سفید", "آبی", "مشکی"],
    sizes: ["M", "L", "XL", "XXL"],
    description: "پیراهن مردانه خوش‌دوخت برای استایل روزمره و رسمی.",
  },
  {
    id: 6,
    name: "شلوار کارگو مردانه",
    brand: "URBAN DEPT.",
    category: "pants",
    price: 2180000,
    rating: 4.8,
    reviews: 112,
    image:
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=900&q=85",
    colors: ["مشکی", "زیتونی", "کرم"],
    sizes: ["30", "32", "34", "36"],
    badge: "محبوب",
    description: "شلوار کارگو با جیب‌های کاربردی و فرم آزاد برای استایل شهری.",
  },
  {
    id: 7,
    name: "کفش اسپرت مردانه",
    brand: "MOVE / LAB",
    category: "shoes",
    price: 3290000,
    oldPrice: 3790000,
    discount: 13,
    rating: 4.7,
    reviews: 91,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    colors: ["قرمز", "مشکی", "سفید"],
    sizes: ["40", "41", "42", "43", "44"],
    description: "کفش اسپرت مناسب استفاده روزانه با طراحی مدرن.",
  },
  {
    id: 8,
    name: "عینک آفتابی مردانه",
    brand: "OBJECT / 01",
    category: "accessories",
    price: 1250000,
    rating: 4.4,
    reviews: 38,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85",
    colors: ["مشکی", "قهوه‌ای"],
    sizes: ["Free Size"],
    description: "عینک آفتابی با طراحی مینیمال و فرم مناسب استایل روزمره.",
  },
  {
    id: 9,
    name: "ژاکت مردانه بافت",
    brand: "HAMIX STUDIO",
    category: "jackets",
    price: 2750000,
    rating: 4.6,
    reviews: 54,
    image:
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85",
    colors: ["ذغالی", "کرم", "مشکی"],
    sizes: ["M", "L", "XL"],
    description: "ژاکت بافت با طراحی ساده برای ترکیب با لباس‌های روزمره.",
  },
  {
    id: 10,
    name: "تیشرت گرافیکی مردانه",
    brand: "RAW CULTURE",
    category: "tshirts",
    price: 1090000,
    rating: 4.5,
    reviews: 73,
    image:
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85",
    colors: ["مشکی", "سفید"],
    sizes: ["M", "L", "XL"],
    description: "تیشرت گرافیکی با طراحی متفاوت برای استایل خیابانی.",
  },
  {
    id: 11,
    name: "شلوار پارچه‌ای راسته",
    brand: "ATELIER M",
    category: "pants",
    price: 2350000,
    rating: 4.7,
    reviews: 42,
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85",
    colors: ["مشکی", "طوسی"],
    sizes: ["30", "32", "34", "36"],
    description: "شلوار پارچه‌ای با فرم راسته برای استایل رسمی و مینیمال.",
  },
  {
    id: 12,
    name: "پیراهن چهارخانه مردانه",
    brand: "NORTH / 92",
    category: "shirts",
    price: 1850000,
    rating: 4.6,
    reviews: 59,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85",
    colors: ["سرمه‌ای", "سبز", "قهوه‌ای"],
    sizes: ["M", "L", "XL"],
    description: "پیراهن چهارخانه با فرم راحت و مناسب استایل لایه‌ای.",
  },
];

const categories = [
  { id: "all", label: "همه محصولات", icon: Package },
  { id: "tshirts", label: "تیشرت", icon: Shirt },
  { id: "shirts", label: "پیراهن", icon: Shirt },
  { id: "hoodies", label: "هودی و سویشرت", icon: Shirt },
  { id: "jackets", label: "کت و کاپشن", icon: Shirt },
  { id: "pants", label: "شلوار", icon: Shirt },
  { id: "shoes", label: "کفش", icon: Footprints },
  { id: "accessories", label: "اکسسوری", icon: Glasses },
  { id: "formal", label: "رسمی", icon: Watch },
];

const formatPrice = (value: number) =>
  new Intl.NumberFormat("fa-IR").format(value) + " تومان";

const formatNumber = (value: number) =>
  new Intl.NumberFormat("fa-IR").format(value);

type CartItem = { id: number; qty: number; size: string };

export default function Home() {
  
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [sort, setSort] = useState("popular");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState("L");
  const [selectedColor, setSelectedColor] = useState("مشکی");

  const [maxPrice, setMaxPrice] = useState(7000000);
  const [minPrice, setMinPrice] = useState(0);
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [toast, setToast] = useState("");
  const [mobileCategory, setMobileCategory] = useState(false);

  useEffect(() => {
    try {
      const c = localStorage.getItem("hamix-cart-v2");
      const f = localStorage.getItem("hamix-favorites-v2");
      if (c) setCart(JSON.parse(c));
      if (f) setFavorites(JSON.parse(f));
    } catch {
      setCart([]);
      setFavorites([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("hamix-cart-v2", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("hamix-favorites-v2", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    document.body.style.overflow =
      cartOpen || filterOpen || menuOpen || searchOpen || !!selectedProduct
        ? "hidden"
        : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, filterOpen, menuOpen, searchOpen, selectedProduct]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      const categoryMatch =
        activeCategory === "all" || p.category === activeCategory;
      const searchMatch = `${p.name} ${p.brand} ${p.description}`
        .toLowerCase()
        .includes(search.toLowerCase());
      const priceMatch = p.price >= minPrice && p.price <= maxPrice;
      const discountMatch = !onlyDiscount || !!p.discount;
      return categoryMatch && searchMatch && priceMatch && discountMatch;
    });

    if (sort === "cheap") result.sort((a, b) => a.price - b.price);
    if (sort === "expensive") result.sort((a, b) => b.price - a.price);
    if (sort === "discount")
      result.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [activeCategory, search, sort, minPrice, maxPrice, onlyDiscount]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => {
    const p = products.find((product) => product.id === item.id);
    return sum + (p?.price || 0) * item.qty;
  }, 0);

  const addToCart = (product: Product, size = "L") => {
    setCart((current) => {
      const found = current.find(
        (item) => item.id === product.id && item.size === size,
      );
      if (found) {
        return current.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, qty: item.qty + 1 }
            : item,
        );
      }
      return [...current, { id: product.id, qty: 1, size }];
    });
    setToast("محصول به سبد خرید اضافه شد");
  };

  const updateQty = (id: number, size: string, amount: number) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, qty: item.qty + amount }
            : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    );
  };

  const selectCategory = (id: string) => {
    setActiveCategory(id);
    setMobileCategory(false);
    setMenuOpen(false);
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const resetFilters = () => {
    setActiveCategory("all");
    setMinPrice(0);
    setMaxPrice(7000000);
    setOnlyDiscount(false);
    setOnlyAvailable(false);
    setSort("popular");
    setSearch("");
  };

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0] || "Free Size");
  };

  return (
    <main dir="rtl" className="min-h-screen bg-[#f5f5f3] text-[#191a1b]">
      {/* ANNOUNCEMENT */}
      <div className="bg-[#191a1b] px-4 py-2.5 text-center text-[10px] font-bold text-white md:text-xs">
        <span className="text-[#ff453a]">HAMIX CLUB</span>
        <span className="mx-2 text-white/40">/</span>
        ارسال رایگان برای سفارش‌های بالای ۳ میلیون تومان
        <span className="mr-2 hidden text-white/45 sm:inline">
          — تجربه‌ای متفاوت از خرید مردانه
        </span>
      </div>

      {/* STICKY HEADER */}
      <header className="sticky top-0 z-[70] border-b border-black/[0.07] bg-white/95 shadow-[0_3px_18px_rgba(0,0,0,.035)] backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1550px] items-center gap-4 px-4 md:px-8">
          <button
            onClick={() => setMenuOpen(true)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 transition hover:bg-black hover:text-white md:hidden"
            aria-label="باز کردن منو"
          >
            <Menu size={20} />
          </button>

          <a href="#" className="shrink-0 leading-none">
            <span className="block text-[32px] font-black tracking-[-.095em]">
              HAMIX<span className="text-[#ed382e]">.</span>
            </span>
            <span className="mt-1 block text-[8px] font-black tracking-[.35em] text-black/45">
              MEN'S FASHION STORE
            </span>
          </a>

          <nav className="mr-7 hidden items-center gap-6 xl:flex">
            <a
              href="#products"
              className="text-xs font-bold transition hover:text-[#ed382e]"
            >
              فروشگاه
            </a>
            <a
              href="#new"
              className="text-xs font-bold transition hover:text-[#ed382e]"
            >
              جدیدترین‌ها
            </a>
            <a
              href="#offers"
              className="text-xs font-bold transition hover:text-[#ed382e]"
            >
              پیشنهاد ویژه
            </a>
            <a
              href="#brand"
              className="text-xs font-bold transition hover:text-[#ed382e]"
            >
              درباره HAMIX
            </a>
          </nav>

          <div className="relative mr-auto hidden max-w-[430px] flex-1 lg:block">
            <Search
              className="absolute right-4 top-1/2 -translate-y-1/2 text-black/35"
              size={18}
            />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              placeholder="جستجو در پوشاک، کفش و اکسسوری مردانه..."
              className="h-11 w-full rounded-xl border border-transparent bg-[#f2f2f0] pr-11 pl-4 text-xs outline-none transition placeholder:text-black/35 focus:border-black/20 focus:bg-white"
            />
          </div>

          <div className="mr-auto flex shrink-0 items-center gap-2 lg:mr-0">
            <button
              onClick={() => setSearchOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl transition hover:bg-black/5 lg:hidden"
              aria-label="جستجو"
            >
              <Search size={20} />
            </button>

            <button
              onClick={() => {
                setActiveCategory("all");
                setSearch("");
                setToast(
                  favorites.length
                    ? `${formatNumber(favorites.length)} محصول موردعلاقه`
                    : "هنوز محصولی به علاقه‌مندی اضافه نکردی",
                );
              }}
              className="relative hidden h-10 w-10 items-center justify-center rounded-xl transition hover:bg-black/5 sm:flex"
              aria-label="علاقه‌مندی‌ها"
            >
              <Heart size={20} />
              {favorites.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ed382e] px-1 text-[9px] font-black text-white">
                  {formatNumber(favorites.length)}
                </span>
              )}
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="relative flex h-11 items-center gap-2 rounded-xl bg-[#ed382e] px-4 text-white transition hover:bg-[#c92a23] md:px-5"
            >
              <ShoppingBag size={19} />
              <span className="hidden text-xs font-black sm:inline">
                سبد خرید
              </span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-black text-[#ed382e]">
                {formatNumber(cartCount)}
              </span>
            </button>
          </div>
        </div>

        {/* DESKTOP CATEGORY BAR */}
        <div className="hidden border-t border-black/[0.06] md:block">
          <div className="mx-auto flex h-12 max-w-[1550px] items-center gap-7 overflow-x-auto px-8">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => selectCategory(category.id)}
                className={`relative h-full shrink-0 text-[11px] font-bold transition ${
                  activeCategory === category.id
                    ? "text-[#ed382e]"
                    : "text-black/60 hover:text-black"
                }`}
              >
                {category.label}
                {activeCategory === category.id && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#ed382e]" />
                )}
              </button>
            ))}
            <button
              onClick={() => {
                setOnlyDiscount(true);
                selectCategory("all");
              }}
              className="mr-auto flex shrink-0 items-center gap-2 text-[11px] font-black text-[#ed382e]"
            >
              تخفیف‌ها
              <Sparkles size={14} />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[90] bg-black/50"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28 }}
              className="fixed right-0 top-0 z-[91] h-full w-[min(370px,88vw)] overflow-y-auto bg-white p-6"
            >
              <div className="flex items-center justify-between border-b border-black/10 pb-6">
                <span className="text-3xl font-black tracking-[-.09em]">
                  HAMIX.
                </span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl border p-2"
                >
                  <X size={20} />
                </button>
              </div>
              <p className="mb-4 mt-8 text-[10px] font-black text-black/40">
                دسته‌بندی محصولات
              </p>
              <div className="space-y-1">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => selectCategory(category.id)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-4 text-right text-sm font-bold transition hover:bg-[#f3f3f1]"
                  >
                    {category.label}
                    <ChevronLeft size={16} className="text-black/30" />
                  </button>
                ))}
              </div>
              <div className="mt-8 rounded-2xl bg-[#191a1b] p-5 text-white">
                <p className="text-xs font-black">HAMIX / YOUR STYLE</p>
                <p className="mt-3 text-[11px] leading-7 text-white/55">
                  استایل خودت را انتخاب کن؛ بقیه‌اش با ما.
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* HERO */}
      <section className="mx-auto max-w-[1550px] px-4 pt-5 md:px-8 md:pt-7">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.7fr_1fr]">
          <div className="group relative min-h-[430px] overflow-hidden rounded-[24px] bg-[#292b2c] md:min-h-[540px]">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=90"
              alt="کمپین مد مردانه"
              className="absolute inset-0 h-full w-full object-cover object-center transition duration-1000 group-hover:scale-[1.025]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-between p-7 text-white md:p-12">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#ed382e] px-4 py-2 text-[9px] font-black tracking-[.15em]">
                  NEW COLLECTION
                </span>
                <span className="text-[9px] font-bold tracking-[.2em] text-white/60">
                  AUTUMN / WINTER 2026
                </span>
              </div>
              <div className="max-w-[600px]">
                <p className="mb-4 text-xs font-bold tracking-[.3em] text-white/65">
                  YOUR STYLE. YOUR RULES.
                </p>
                <h1 className="text-5xl font-black leading-[1.05] tracking-[-.065em] md:text-7xl lg:text-[88px]">
                  MAKE
                  <br />
                  YOUR
                  <br />
                  <span className="text-[#ff453a]">MOVE.</span>
                </h1>
                <p className="mt-5 max-w-[340px] text-xs leading-7 text-white/65 md:text-sm">
                  جدیدترین انتخاب‌های پوشاک مردانه؛ از استایل خیابانی تا ظاهر
                  رسمی.
                </p>
                <button
                  onClick={() => selectCategory("all")}
                  className="mt-7 flex h-12 items-center gap-6 rounded-xl bg-white px-6 text-xs font-black text-black transition hover:bg-[#ed382e] hover:text-white"
                >
                  خرید کالکشن جدید
                  <ArrowLeft size={17} />
                </button>
              </div>
              <div className="flex items-center justify-between text-[9px] font-bold tracking-[.2em] text-white/50">
                <span>HAMIX / COLLECTION 01</span>
                <span>01 — 03</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
            <div className="group relative min-h-[205px] overflow-hidden rounded-[24px] bg-[#b7b6b0] md:min-h-[260px]">
              <img
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=85"
                alt="استایل رسمی مردانه"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-5 right-5 text-white">
                <span className="text-[9px] font-bold tracking-[.2em]">
                  SMART / FORMAL
                </span>
                <h3 className="mt-2 text-xl font-black md:text-2xl">
                  استایل رسمی
                </h3>
                <button
                  onClick={() => selectCategory("formal")}
                  className="mt-3 flex items-center gap-2 text-[10px] font-bold"
                >
                  مشاهده محصولات <ArrowLeft size={14} />
                </button>
              </div>
            </div>
            <div className="group relative min-h-[205px] overflow-hidden rounded-[24px] bg-[#34383a] md:min-h-[260px]">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85"
                alt="استایل مد"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
              <div className="absolute bottom-5 right-5 text-white">
                <span className="text-[9px] font-bold tracking-[.2em]">
                  URBAN / STREET
                </span>
                <h3 className="mt-2 text-xl font-black md:text-2xl">
                  استایل خیابانی
                </h3>
                <button
                  onClick={() => selectCategory("streetwear")}
                  className="mt-3 flex items-center gap-2 text-[10px] font-bold"
                >
                  مشاهده محصولات <ArrowLeft size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE BENEFITS */}
      <section className="mx-auto mt-6 max-w-[1550px] px-4 md:px-8">
        <div className="grid grid-cols-2 gap-3 rounded-[20px] border border-black/[.06] bg-white p-4 md:grid-cols-4 md:p-5">
          {[
            { icon: Truck, title: "ارسال سریع", sub: "به سراسر کشور" },
            { icon: ShieldCheck, title: "خرید مطمئن", sub: "تضمین اصالت کالا" },
            { icon: RefreshCw, title: "امکان تعویض", sub: "طبق شرایط فروشگاه" },
            { icon: Package, title: "بسته‌بندی ویژه", sub: "با دقت و احترام" },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-3 rounded-xl p-2"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f3f3f1] text-[#ed382e]">
                <item.icon size={20} />
              </div>
              <div>
                <p className="text-xs font-black">{item.title}</p>
                <p className="mt-1 text-[10px] text-black/45">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORY CIRCLES */}
      <section className="mx-auto max-w-[1550px] px-4 py-14 md:px-8 md:py-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-black tracking-[.18em] text-[#ed382e]">
              SHOP BY CATEGORY
            </p>
            <h2 className="mt-2 text-2xl font-black md:text-3xl">
              دسته‌بندی محصولات
            </h2>
          </div>
          <button
            onClick={() => selectCategory("all")}
            className="flex items-center gap-2 text-[10px] font-bold text-black/55 transition hover:text-[#ed382e]"
          >
            همه محصولات <ArrowLeft size={15} />
          </button>
        </div>

        <div className="no-scrollbar flex gap-5 overflow-x-auto pb-3 md:justify-between md:gap-3">
          {[
            {
              id: "tshirts",
              label: "تیشرت",
              image:
                "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80",
            },
            {
              id: "shirts",
              label: "پیراهن",
              image:
                "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=400&q=80",
            },
            {
              id: "hoodies",
              label: "هودی",
              image:
                "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=400&q=80",
            },
            {
              id: "jackets",
              label: "کت و کاپشن",
              image:
                "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=400&q=80",
            },
            {
              id: "pants",
              label: "شلوار",
              image:
                "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=400&q=80",
            },
            {
              id: "shoes",
              label: "کفش",
              image:
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
            },
            {
              id: "accessories",
              label: "اکسسوری",
              image:
                "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=400&q=80",
            },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => selectCategory(item.id)}
              className="group flex min-w-[100px] flex-col items-center gap-3 md:min-w-0"
            >
              <div className="h-[94px] w-[94px] overflow-hidden rounded-full border-[3px] border-white bg-[#e7e7e4] shadow-[0_4px_18px_rgba(0,0,0,.07)] transition group-hover:border-[#ed382e] md:h-[112px] md:w-[112px]">
                <img
                  src={item.image}
                  alt={item.label}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
              <span className="text-[11px] font-black transition group-hover:text-[#ed382e]">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        id="products"
        className="scroll-mt-32 bg-[#eeefed] py-14 md:py-20"
      >
        <div className="mx-auto max-w-[1550px] px-4 md:px-8">
          <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-black tracking-[.2em] text-[#ed382e]">
                THE HAMIX SELECTION
              </p>
              <h2 className="mt-2 text-3xl font-black md:text-4xl">
                محصولات منتخب
              </h2>
              <p className="mt-2 text-xs text-black/45">
                انتخاب‌های جدید برای استایل مردانه
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="hidden items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2.5 sm:flex">
                <span className="text-[10px] text-black/45">مرتب‌سازی:</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="bg-transparent text-[10px] font-black outline-none"
                >
                  <option value="popular">محبوب‌ترین</option>
                  <option value="cheap">ارزان‌ترین</option>
                  <option value="expensive">گران‌ترین</option>
                  <option value="discount">بیشترین تخفیف</option>
                  <option value="rating">بالاترین امتیاز</option>
                </select>
              </div>
              <button
                onClick={() => setFilterOpen(true)}
                className="flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-[11px] font-black shadow-sm transition hover:bg-[#191a1b] hover:text-white"
              >
                <SlidersHorizontal size={16} />
                فیلتر محصولات
              </button>
              <button
                onClick={() => setMobileCategory(!mobileCategory)}
                className="flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-[11px] font-black shadow-sm md:hidden"
              >
                دسته‌بندی <ChevronDown size={15} />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileCategory && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mb-5 overflow-hidden rounded-2xl bg-white p-3 md:hidden"
              >
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setActiveCategory(category.id);
                        setMobileCategory(false);
                      }}
                      className={`rounded-xl px-3 py-2 text-[10px] font-bold ${
                        activeCategory === category.id
                          ? "bg-[#ed382e] text-white"
                          : "bg-[#f3f3f1]"
                      }`}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mb-5 flex flex-wrap items-center gap-2">
            {categories
              .filter((c) => c.id === activeCategory)
              .map((c) => (
                <span
                  key={c.id}
                  className="rounded-full bg-white px-3 py-2 text-[10px] font-bold"
                >
                  {c.label}
                </span>
              ))}
            {onlyDiscount && (
              <button
                onClick={() => setOnlyDiscount(false)}
                className="flex items-center gap-1 rounded-full bg-[#ffe6e3] px-3 py-2 text-[10px] font-bold text-[#d52f27]"
              >
                فقط تخفیف‌دارها <X size={12} />
              </button>
            )}
            <span className="mr-auto text-[10px] text-black/45">
              {formatNumber(filteredProducts.length)} محصول
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:gap-5">
            {filteredProducts.map((product, index) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.025 }}
                className="group overflow-hidden rounded-[19px] border border-black/[.045] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,.08)]"
              >
                <div className="relative aspect-[.82] overflow-hidden bg-[#e8e8e5]">
                  <button
                    onClick={() => openProduct(product)}
                    className="absolute inset-0 z-[1]"
                    aria-label={`مشاهده ${product.name}`}
                  />
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.045]"
                  />
                  {product.discount && (
                    <span className="absolute right-3 top-3 z-[2] rounded-lg bg-[#ed382e] px-2.5 py-1.5 text-[9px] font-black text-white">
                      {formatNumber(product.discount)}٪ تخفیف
                    </span>
                  )}
                  {product.badge && (
                    <span className="absolute bottom-3 right-3 z-[2] rounded-lg bg-white/95 px-2.5 py-1.5 text-[9px] font-black">
                      {product.badge}
                    </span>
                  )}
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className={`absolute left-3 top-3 z-[3] flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition ${
                      favorites.includes(product.id)
                        ? "bg-[#ed382e] text-white"
                        : "bg-white/95 text-black hover:bg-black hover:text-white"
                    }`}
                    aria-label="افزودن به علاقه‌مندی"
                  >
                    <Heart
                      size={16}
                      fill={
                        favorites.includes(product.id) ? "currentColor" : "none"
                      }
                    />
                  </button>
                  <button
                    onClick={() => openProduct(product)}
                    className="absolute bottom-3 left-3 z-[2] flex h-9 w-9 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-md transition group-hover:opacity-100"
                    aria-label="مشاهده سریع محصول"
                  >
                    <ArrowUpLeft size={17} />
                  </button>
                </div>

                <div className="p-3.5 md:p-4">
                  <p className="text-[8px] font-black tracking-[.14em] text-[#ed382e] md:text-[9px]">
                    {product.brand}
                  </p>
                  <button
                    onClick={() => openProduct(product)}
                    className="mt-2 block min-h-[40px] text-right text-[11px] font-black leading-6 transition hover:text-[#ed382e] md:text-xs"
                  >
                    {product.name}
                  </button>
                  <div className="mt-2 flex items-center gap-1 text-[9px] text-black/45">
                    <Star size={12} fill="#f5a623" stroke="#f5a623" />
                    <span className="font-bold text-black">
                      {product.rating}
                    </span>
                    <span>({formatNumber(product.reviews)} نظر)</span>
                  </div>
                  <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
                    <div>
                      {product.oldPrice && (
                        <p className="text-[9px] text-black/35 line-through">
                          {formatPrice(product.oldPrice)}
                        </p>
                      )}
                      <p className="mt-1 text-[11px] font-black md:text-sm">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                    <button
                      onClick={() => openProduct(product)}
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#191a1b] text-white transition hover:bg-[#ed382e]"
                      aria-label="انتخاب سایز"
                    >
                      <Plus size={17} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-3xl bg-white py-20 text-center">
              <SearchX size={40} className="text-black/25" />
              <h3 className="mt-5 text-xl font-black">محصولی پیدا نشد</h3>
              <p className="mt-2 text-xs text-black/45">
                فیلترها را تغییر بده یا جست‌وجوی دیگری انجام بده.
              </p>
              <button
                onClick={resetFilters}
                className="mt-6 rounded-xl bg-[#191a1b] px-6 py-3 text-xs font-bold text-white"
              >
                پاک کردن فیلترها
              </button>
            </div>
          )}
        </div>
      </section>

      {/* PROMO */}
      <section
        id="offers"
        className="mx-auto max-w-[1550px] px-4 py-14 md:px-8 md:py-20"
      >
        <div className="relative grid min-h-[300px] grid-cols-1 overflow-hidden rounded-[24px] bg-[#ed382e] md:grid-cols-[1fr_.85fr]">
          <div className="relative z-10 flex flex-col justify-center p-7 text-white md:p-12">
            <span className="text-[10px] font-black tracking-[.25em] text-white/70">
              HAMIX SPECIAL OFFER
            </span>
            <h2 className="mt-5 text-4xl font-black leading-tight tracking-[-.06em] md:text-6xl">
              YOUR NEXT
              <br />
              LOOK STARTS HERE.
            </h2>
            <p className="mt-4 max-w-[350px] text-xs leading-7 text-white/75">
              انتخاب‌های منتخب با قیمت‌های ویژه؛ استایلت را به‌روز کن.
            </p>
            <button
              onClick={() => {
                setOnlyDiscount(true);
                selectCategory("all");
              }}
              className="mt-7 flex h-12 w-fit items-center gap-5 rounded-xl bg-white px-6 text-xs font-black text-[#ed382e] transition hover:bg-[#191a1b] hover:text-white"
            >
              دیدن تخفیف‌ها
              <ArrowLeft size={17} />
            </button>
          </div>
          <div className="relative min-h-[250px]">
            <img
              src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=85"
              alt="استایل مردانه"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#ed382e]/25" />
          </div>
        </div>
      </section>

      {/* BRAND SECTION */}
      <section
        id="brand"
        className="bg-[#191a1b] px-5 py-16 text-white md:px-10 md:py-24"
      >
        <div className="mx-auto grid max-w-[1450px] grid-cols-1 gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-[10px] font-black tracking-[.3em] text-[#ff453a]">
              MORE THAN A STORE
            </p>
            <h2 className="mt-5 text-5xl font-black tracking-[-.08em] md:text-7xl">
              THIS IS
              <br />
              <span className="text-[#ed382e]">YOUR</span> IDENTITY.
            </h2>
          </div>
          <div className="max-w-[510px]">
            <p className="text-sm leading-9 text-white/60">
              HAMIX برای مردهایی ساخته شده که به جزئیات اهمیت می‌دهند. از انتخاب
              لباس روزمره تا ساختن یک استایل کامل؛ اینجا قرار است انتخاب‌ها
              ساده‌تر، دقیق‌تر و جذاب‌تر باشند.
            </p>
            <div className="mt-9 grid grid-cols-3 border-t border-white/15 pt-6">
              <div>
                <p className="text-2xl font-black">01</p>
                <p className="mt-2 text-[9px] text-white/40">IDENTITY</p>
              </div>
              <div>
                <p className="text-2xl font-black">02</p>
                <p className="mt-2 text-[9px] text-white/40">QUALITY</p>
              </div>
              <div>
                <p className="text-2xl font-black">03</p>
                <p className="mt-2 text-[9px] text-white/40">DETAILS</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-[#ed382e] px-5 py-12 text-white md:px-10">
        <div className="mx-auto flex max-w-[1450px] flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-[9px] font-black tracking-[.25em] text-white/65">
              JOIN THE HAMIX CLUB
            </p>
            <h2 className="mt-2 text-2xl font-black md:text-3xl">
              از جدیدترین کالکشن‌ها باخبر شو.
            </h2>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setToast("این بخش پس از اتصال سرویس خبرنامه فعال می‌شود");
            }}
            className="flex w-full max-w-[430px] rounded-xl bg-white p-1.5"
          >
            <input
              type="email"
              required
              placeholder="ایمیل خود را وارد کن"
              className="min-w-0 flex-1 bg-transparent px-3 text-xs text-black outline-none placeholder:text-black/35"
            />
            <button className="rounded-lg bg-[#191a1b] px-5 py-3 text-[10px] font-black text-white transition hover:bg-black">
              عضویت
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white px-5 pb-8 pt-14 md:px-10 md:pt-20">
        <div className="mx-auto max-w-[1450px]">
          <div className="grid grid-cols-1 gap-10 border-b border-black/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-4xl font-black tracking-[-.1em]">
                HAMIX<span className="text-[#ed382e]">.</span>
              </p>
              <p className="mt-4 max-w-[270px] text-xs leading-7 text-black/45">
                فروشگاه تخصصی پوشاک مردانه؛ انتخابی برای ساختن استایل شخصی تو.
              </p>
            </div>
            <div>
              <h3 className="mb-5 text-xs font-black">دسترسی سریع</h3>
              <div className="flex flex-col gap-3 text-xs text-black/55">
                <a href="#products" className="hover:text-[#ed382e]">
                  فروشگاه
                </a>
                <a href="#new" className="hover:text-[#ed382e]">
                  جدیدترین‌ها
                </a>
                <a href="#offers" className="hover:text-[#ed382e]">
                  پیشنهاد ویژه
                </a>
                <a href="#brand" className="hover:text-[#ed382e]">
                  درباره ما
                </a>
              </div>
            </div>
            <div>
              <h3 className="mb-5 text-xs font-black">راهنمای خرید</h3>
              <div className="flex flex-col gap-3 text-xs text-black/55">
                <span>راهنمای انتخاب سایز</span>
                <span>شرایط ارسال</span>
                <span>قوانین بازگشت کالا</span>
                <span>پرسش‌های متداول</span>
              </div>
            </div>
            <div>
              <h3 className="mb-5 text-xs font-black">پشتیبانی</h3>
              <p className="text-xs leading-7 text-black/55">
                برای پیگیری سفارش یا دریافت راهنمایی، از راه‌های ارتباطی فروشگاه
                استفاده کن.
              </p>
              <p className="mt-4 text-sm font-black">۰۲۱-۱۲۳۴۵۶۷۸</p>
              <p className="mt-2 text-[10px] text-black/40">
                این شماره نمونه است؛ با شماره واقعی جایگزین شود.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-3 pt-7 text-[9px] font-bold text-black/35 sm:flex-row">
            <span>© 2026 HAMIX. ALL RIGHTS RESERVED.</span>
            <span>MEN'S FASHION / MADE WITH CHARACTER</span>
          </div>
        </div>
      </footer>

      {/* PRODUCT DETAIL MODAL */}
      {/* PRODUCT DETAIL MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 p-0 backdrop-blur-md sm:items-center sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              dir="rtl"
              role="dialog"
              aria-modal="true"
              className="relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[28px] bg-[#faf9f6] shadow-2xl sm:max-h-[88dvh] sm:rounded-[30px]"
              initial={{ y: 50, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-black/[0.06] bg-[#faf9f6]/95 px-4 py-3 backdrop-blur-xl sm:px-7">
                <div>
                  <span className="text-[9px] font-black uppercase tracking-[0.28em] text-[#ed382e]">
                    HAMIX / PRODUCT
                  </span>
                  <p className="mt-1 text-xs font-bold text-neutral-500">
                    جزئیات محصول
                  </p>
                </div>

                <button
                  onClick={() => setSelectedProduct(null)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 transition hover:bg-black hover:text-white"
                  aria-label="بستن"
                >
                  <X size={19} />
                </button>
              </div>

              {/* Scrollable content */}
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Product image */}
                  <div className="relative p-3 sm:p-6 md:sticky md:top-0 md:self-start">
                    <div className="group relative aspect-[4/4.3] overflow-hidden rounded-[22px] bg-[#eeece7] sm:rounded-[26px]">
                      <img
                        src={selectedProduct.image}
                        alt={selectedProduct.name}

                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition duration-700 group-hover:scale-[1.035]"
                      />

                      <div className="absolute right-4 top-4 flex flex-col gap-2">
                        {selectedProduct.badge && (
                          <span className="rounded-full bg-[#ed382e] px-3 py-1.5 text-[10px] font-black text-white shadow-lg">
                            {selectedProduct.badge}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => toggleFavorite(selectedProduct.id)}
                        className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-neutral-800 shadow-lg backdrop-blur transition hover:scale-110"
                        aria-label="علاقه‌مندی"
                      >
                        <Heart
                          size={18}
                          fill={
                            favorites.includes(selectedProduct.id)
                              ? "#ed382e"
                              : "none"
                          }
                          className={
                            favorites.includes(selectedProduct.id)
                              ? "text-[#ed382e]"
                              : ""
                          }
                        />
                      </button>

                      <div className="absolute bottom-4 right-4 rounded-full bg-black/65 px-3 py-2 text-[10px] font-bold text-white backdrop-blur-md">
                        HAMIX SELECTED
                      </div>
                    </div>
                  </div>

                  {/* Product information */}
                  <div className="flex flex-col px-5 pb-6 pt-2 sm:px-7 sm:pb-8 sm:pt-5">
                    <div className="mb-5">
                      <p className="mb-2 text-[10px] font-black uppercase tracking-[0.25em] text-[#ed382e]">
                        {selectedProduct.category}
                      </p>

                      <h2 className="text-2xl font-black leading-tight tracking-tight text-[#191a1b] sm:text-3xl">
                        {selectedProduct.name}
                      </h2>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <span className="text-2xl font-black text-[#191a1b]">
                          {selectedProduct.price.toLocaleString("fa-IR")}
                          <span className="mr-1 text-xs font-bold text-neutral-400">
                            تومان
                          </span>
                        </span>

                        {selectedProduct.oldPrice && (
                          <span className="text-sm font-bold text-neutral-400 line-through">
                            {selectedProduct.oldPrice.toLocaleString("fa-IR")}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mb-5 h-px bg-black/[0.07]" />

                    {/* Description */}
                    <div className="mb-6">
                      <h3 className="mb-2 text-sm font-black text-neutral-900">
                        درباره محصول
                      </h3>
                      <p className="text-sm leading-8 text-neutral-500">
                        {selectedProduct.description ||
                          "انتخابی خاص برای استایلی متفاوت؛ طراحی مدرن با توجه به جزئیات و کیفیت ساخت."}
                      </p>
                    </div>

                    {/* Color selection */}
                    <div className="mb-6">
                      <div className="mb-3 flex items-center justify-between">
                        <h3 className="text-sm font-black text-neutral-900">
                          انتخاب رنگ
                        </h3>
                        <span className="text-[10px] font-bold text-neutral-400">
                          رنگ دلخواهت رو انتخاب کن
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {[
                          { name: "مشکی", color: "#171717" },
                          { name: "سفید", color: "#f5f5f2" },
                          { name: "طوسی", color: "#929292" },
                          { name: "کرم", color: "#d6c5a5" },
                        ].map((item) => (
                          <button
                            key={item.name}
                            onClick={() => setSelectedColor(item.name)}
                            className={`flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-bold transition ${
                              selectedColor === item.name
                                ? "border-[#ed382e] bg-[#ed382e]/[0.06] text-[#ed382e]"
                                : "border-black/10 bg-white text-neutral-600 hover:border-black/30"
                            }`}
                          >
                            <span
                              className="h-4 w-4 rounded-full border border-black/10"
                              style={{ backgroundColor: item.color }}
                            />
                            {item.name}
                            {selectedColor === item.name && <Check size={13} />}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Size selection */}
                    <div className="mb-6">
                      <div className="mb-3 flex items-center justify-between">
                        <h3 className="text-sm font-black text-neutral-900">
                          انتخاب سایز
                        </h3>
                        <span className="text-[10px] font-bold text-neutral-400">
                          سایز مناسب خودت رو انتخاب کن
                        </span>
                      </div>

                      <div className="grid grid-cols-5 gap-2">
                        {["S", "M", "L", "XL", "XXL"].map((size) => (
                          <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`flex h-11 items-center justify-center rounded-xl border text-xs font-black transition ${
                              selectedSize === size
                                ? "border-[#191a1b] bg-[#191a1b] text-white shadow-lg"
                                : "border-black/10 bg-white text-neutral-700 hover:border-black/40"
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        ["کیفیت ساخت", "Premium"],
                        ["سبک طراحی", "Modern"],
                        ["برند", "HAMIX"],
                        ["مناسب", "روزمره و خاص"],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-2xl bg-white p-3">
                          <p className="mb-1 text-[10px] font-bold text-neutral-400">
                            {label}
                          </p>
                          <p className="text-xs font-black text-neutral-800">
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Fixed action bar */}
              <div className="z-20 shrink-0 border-t border-black/[0.07] bg-white/95 px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl sm:px-7 sm:py-4">
                <div className="flex items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold text-neutral-400">
                      قیمت نهایی
                    </p>
                    <p className="truncate text-base font-black text-[#191a1b]">
                      {selectedProduct.price.toLocaleString("fa-IR")}
                      <span className="mr-1 text-[10px] text-neutral-400">
                        تومان
                      </span>
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      addToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="flex h-12 flex-[1.5] items-center justify-center gap-2 rounded-full bg-[#ed382e] px-5 text-sm font-black text-white shadow-[0_8px_24px_rgba(237,56,46,0.22)] transition hover:-translate-y-0.5 hover:bg-[#d92d24] active:scale-[0.98] sm:flex-1"
                  >
                    <ShoppingBag size={17} />
                    افزودن به سبد خرید
                    <ArrowLeft size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CART DRAWER */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 z-[120] bg-black/50 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 250 }}
              className="fixed left-0 top-0 z-[121] flex h-full w-[min(460px,94vw)] flex-col bg-white p-5 md:p-7"
            >
              <div className="flex items-center justify-between border-b border-black/10 pb-5">
                <div>
                  <p className="text-[9px] font-black tracking-[.2em] text-[#ed382e]">
                    HAMIX / YOUR BAG
                  </p>
                  <h2 className="mt-2 text-2xl font-black">سبد خرید</h2>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="rounded-xl border border-black/10 p-3"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="no-scrollbar flex-1 overflow-y-auto py-5">
                {cart.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <ShoppingBag size={42} className="text-black/20" />
                    <h3 className="mt-5 text-lg font-black">سبد خریدت خالیه</h3>
                    <p className="mt-2 text-xs text-black/45">
                      هنوز چیزی انتخاب نکردی.
                    </p>
                    <button
                      onClick={() => {
                        setCartOpen(false);
                        selectCategory("all");
                      }}
                      className="mt-6 rounded-xl bg-[#191a1b] px-6 py-3 text-xs font-black text-white"
                    >
                      مشاهده محصولات
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {cart.map((item) => {
                      const product = products.find((p) => p.id === item.id);
                      if (!product) return null;
                      return (
                        <div
                          key={`${item.id}-${item.size}`}
                          className="flex gap-4 border-b border-black/10 pb-5"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-28 w-24 rounded-xl object-cover"
                          />
                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div>
                              <p className="text-xs font-black">
                                {product.name}
                              </p>
                              <p className="mt-2 text-[10px] text-black/45">
                                سایز: {item.size}
                              </p>
                              <p className="mt-2 text-xs font-black">
                                {formatPrice(product.price)}
                              </p>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3 rounded-lg border border-black/10 px-3 py-2">
                                <button
                                  onClick={() =>
                                    updateQty(item.id, item.size, 1)
                                  }
                                >
                                  <Plus size={13} />
                                </button>
                                <span className="text-xs font-black">
                                  {formatNumber(item.qty)}
                                </span>
                                <button
                                  onClick={() =>
                                    updateQty(item.id, item.size, -1)
                                  }
                                >
                                  <Minus size={13} />
                                </button>
                              </div>
                              <button
                                onClick={() =>
                                  setCart((current) =>
                                    current.filter(
                                      (x) =>
                                        !(
                                          x.id === item.id &&
                                          x.size === item.size
                                        ),
                                    ),
                                  )
                                }
                                className="text-black/30 transition hover:text-[#ed382e]"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t border-black/10 pt-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs text-black/45">مجموع سفارش</span>
                    <span className="text-lg font-black">
                      {formatPrice(cartTotal)}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      setToast("برای پرداخت، درگاه فروشگاه باید متصل شود")
                    }
                    className="h-14 w-full rounded-xl bg-[#ed382e] text-xs font-black text-white transition hover:bg-[#c92a23]"
                  >
                    ادامه فرایند خرید
                  </button>
                  <p className="mt-3 text-center text-[9px] text-black/40">
                    هزینه ارسال در مرحله بعد محاسبه می‌شود.
                  </p>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* FILTER DRAWER */}
      <AnimatePresence>
        {filterOpen && (
          <div className="fixed inset-0 z-[130] flex items-end justify-center md:items-center md:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFilterOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28 }}
              className="relative z-10 max-h-[90vh] w-full max-w-[650px] overflow-y-auto rounded-t-[25px] bg-white p-6 md:rounded-[25px] md:p-8"
            >
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-black tracking-[.2em] text-[#ed382e]">
                    REFINE YOUR SEARCH
                  </p>
                  <h2 className="mt-2 text-2xl font-black">فیلتر محصولات</h2>
                </div>
                <button
                  onClick={() => setFilterOpen(false)}
                  className="rounded-xl border border-black/10 p-3"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="border-b border-black/10 pb-7">
                <p className="mb-4 text-xs font-black">دسته‌بندی</p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setActiveCategory(c.id)}
                      className={`rounded-xl px-4 py-3 text-[10px] font-bold transition ${
                        activeCategory === c.id
                          ? "bg-[#191a1b] text-white"
                          : "bg-[#f3f3f1] hover:bg-[#e7e7e4]"
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-b border-black/10 py-7">
                <div className="mb-4 flex justify-between">
                  <p className="text-xs font-black">محدوده قیمت</p>
                  <span className="text-[10px] font-bold text-black/45">
                    {formatPrice(minPrice)} تا {formatPrice(maxPrice)}
                  </span>
                </div>
                <label className="mb-2 block text-[10px] text-black/50">
                  حداقل قیمت
                </label>
                <input
                  type="range"
                  min={0}
                  max={6000000}
                  step={100000}
                  value={minPrice}
                  onChange={(e) =>
                    setMinPrice(Math.min(Number(e.target.value), maxPrice))
                  }
                  className="w-full accent-[#ed382e]"
                />
                <label className="mb-2 mt-5 block text-[10px] text-black/50">
                  حداکثر قیمت
                </label>
                <input
                  type="range"
                  min={1000000}
                  max={7000000}
                  step={100000}
                  value={maxPrice}
                  onChange={(e) =>
                    setMaxPrice(Math.max(Number(e.target.value), minPrice))
                  }
                  className="w-full accent-[#ed382e]"
                />
              </div>

              <div className="border-b border-black/10 py-6">
                <p className="mb-4 text-xs font-black">مرتب‌سازی</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {[
                    ["popular", "محبوب‌ترین"],
                    ["cheap", "ارزان‌ترین"],
                    ["expensive", "گران‌ترین"],
                    ["discount", "بیشترین تخفیف"],
                    ["rating", "بالاترین امتیاز"],
                  ].map(([value, label]) => (
                    <button
                      key={value}
                      onClick={() => setSort(value)}
                      className={`rounded-xl border px-3 py-3 text-[10px] font-bold transition ${
                        sort === value
                          ? "border-[#ed382e] bg-[#fff0ef] text-[#ed382e]"
                          : "border-black/10"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between py-6">
                <div>
                  <p className="text-xs font-black">فقط محصولات تخفیف‌دار</p>
                  <p className="mt-1 text-[10px] text-black/45">
                    نمایش کالاهای دارای تخفیف
                  </p>
                </div>
                <button
                  onClick={() => setOnlyDiscount(!onlyDiscount)}
                  className={`relative h-7 w-12 rounded-full transition ${onlyDiscount ? "bg-[#ed382e]" : "bg-black/15"}`}
                >
                  <span
                    className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${onlyDiscount ? "right-1" : "right-6"}`}
                  />
                </button>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setFilterOpen(false)}
                  className="h-13 flex-1 rounded-xl bg-[#ed382e] py-4 text-xs font-black text-white transition hover:bg-[#c92a23]"
                >
                  نمایش {formatNumber(filteredProducts.length)} محصول
                </button>
                <button
                  onClick={resetFilters}
                  className="flex items-center gap-2 rounded-xl border border-black/10 px-5 text-xs font-bold"
                >
                  <RefreshCw size={14} />
                  حذف فیلترها
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SEARCH OVERLAY */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-[140] bg-white/95 px-5 pt-[12vh] backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mx-auto max-w-[800px]"
            >
              <div className="flex items-center justify-between border-b border-black/10 pb-6">
                <div>
                  <p className="text-[9px] font-black tracking-[.2em] text-[#ed382e]">
                    HAMIX SEARCH
                  </p>
                  <h2 className="mt-2 text-2xl font-black">
                    چی دنبالش می‌گردی؟
                  </h2>
                </div>
                <button
                  onClick={() => setSearchOpen(false)}
                  className="rounded-xl border border-black/10 p-3"
                >
                  <X size={19} />
                </button>
              </div>
              <div className="mt-10 flex items-center gap-4 border-b-2 border-black pb-5">
                <Search size={24} />
                <input
                  autoFocus
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="نام محصول، برند یا دسته‌بندی..."
                  className="w-full bg-transparent text-xl font-bold outline-none placeholder:text-black/25 md:text-3xl"
                />
                {search && (
                  <button onClick={() => setSearch("")}>
                    <CircleX size={19} className="text-black/35" />
                  </button>
                )}
              </div>
              <div className="mt-7 flex items-center justify-between">
                <span className="text-xs text-black/45">
                  {formatNumber(filteredProducts.length)} نتیجه پیدا شد
                </span>
                <button
                  onClick={() => {
                    setSearchOpen(false);
                    document
                      .getElementById("products")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="flex items-center gap-2 text-xs font-black text-[#ed382e]"
                >
                  مشاهده نتایج <ArrowLeft size={15} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15 }}
            className="fixed bottom-6 left-1/2 z-[200] flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl bg-[#191a1b] px-5 py-4 text-xs font-bold text-white shadow-2xl"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ed382e]">
              <Check size={14} />
            </span>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
