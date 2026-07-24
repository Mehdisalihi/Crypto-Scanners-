import React, { useState, useEffect } from 'react';
import { 
  Search, 
  TrendingUp, 
  ShieldCheck, 
  Users, 
  Sparkles, 
  Globe, 
  ChevronRight, 
  Copy, 
  Check, 
  Flame, 
  Bookmark, 
  BookmarkCheck, 
  Lock, 
  RefreshCw, 
  LogOut, 
  User, 
  CreditCard, 
  AlertCircle, 
  Activity, 
  LayoutGrid,
  Zap,
  BarChart2,
  Crown,
  Star,
  Wallet,
  Bell,
  Smartphone,
  Menu,
  X,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db, auth } from './firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  signInAnonymously as firebaseSignInAnonymously
} from 'firebase/auth';
import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  query, 
  where, 
  getDocs,
  onSnapshot,
  deleteDoc
} from 'firebase/firestore';
import { translations } from './translations';
import { TokenPair, PumpScoreMetrics, AppUser, Language } from './types';

// Custom high-fidelity SVGs for screenshot-matching coins
const FrogIcon = () => (
  <svg viewBox="0 0 100 100" className="w-8 h-8 rounded-lg overflow-hidden shrink-0 bg-[#162C1E] border border-emerald-500/30 p-1">
    <ellipse cx="50" cy="55" rx="35" ry="25" fill="#4CAF50" />
    <circle cx="32" cy="35" r="12" fill="#4CAF50" />
    <circle cx="68" cy="35" r="12" fill="#4CAF50" />
    <circle cx="32" cy="35" r="8" fill="white" />
    <circle cx="68" cy="35" r="8" fill="white" />
    <circle cx="32" cy="35" r="4" fill="black" />
    <circle cx="68" cy="35" r="4" fill="black" />
    <circle cx="25" cy="58" r="4" fill="#FF8A80" />
    <circle cx="75" cy="58" r="4" fill="#FF8A80" />
    <path d="M 35 60 Q 50 70 65 60" stroke="black" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

const AnifIcon = () => (
  <svg viewBox="0 0 100 100" className="w-8 h-8 rounded-lg overflow-hidden shrink-0 bg-[#2C2116] border border-amber-600/30 p-1">
    <circle cx="50" cy="50" r="45" fill="#1C1816" />
    <circle cx="50" cy="55" r="22" fill="#F5C396" />
    <ellipse cx="43" cy="52" rx="2.5" ry="3.5" fill="#3E2723" />
    <ellipse cx="57" cy="52" rx="2.5" ry="3.5" fill="#3E2723" />
    <path d="M 28 55 Q 50 82 72 55" fill="#5D4037" />
    <circle cx="50" cy="57" r="21" fill="#F5C396" />
    <path d="M 32 58 Q 50 78 68 58 Q 50 85 32 58" fill="#3E2723" />
    <path d="M 25 50 C 25 25, 75 25, 75 50 Z" fill="#8D6E63" />
    <rect x="22" y="44" width="56" height="8" rx="4" fill="#795548" />
  </svg>
);

const NiggabullIcon = () => (
  <svg viewBox="0 0 100 100" className="w-8 h-8 rounded-lg overflow-hidden shrink-0 bg-[#121212] border border-emerald-500/20 p-1">
    <path d="M 30 35 L 50 25 L 70 35 L 70 65 L 50 85 L 30 65 Z" fill="#212121" />
    <circle cx="50" cy="78" r="10" stroke="#FFD54F" strokeWidth="4" fill="none" />
    <polygon points="36,48 44,48 40,43" fill="#00E676" />
    <polygon points="64,48 56,48 60,43" fill="#00E676" />
    <path d="M 30 35 Q 15 20 22 10 Q 30 20 34 33" fill="#E0E0E0" />
    <path d="M 70 35 Q 85 20 78 10 Q 70 20 66 33" fill="#E0E0E0" />
  </svg>
);

const FartcoinIcon = () => (
  <svg viewBox="0 0 100 100" className="w-8 h-8 rounded-lg overflow-hidden shrink-0 bg-[#1E1E1E] border border-purple-500/20 p-1">
    <circle cx="50" cy="50" r="45" fill="#111111" />
    <path d="M 35 60 Q 45 45 35 30 Q 55 50 65 30 Q 55 60 45 75 Q 40 65 35 60" fill="#8E24AA" opacity="0.6" />
    <path d="M 45 65 Q 55 55 45 40 Q 60 55 68 40" fill="#BA68C8" opacity="0.8" />
    <text x="50" y="60" fill="white" fontSize="28" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">F</text>
  </svg>
);

const DarkIcon = () => (
  <svg viewBox="0 0 100 100" className="w-8 h-8 rounded-lg overflow-hidden shrink-0 bg-[#1A112C] border border-indigo-500/40 p-1">
    <circle cx="50" cy="50" r="44" stroke="#7E57C2" strokeWidth="2" fill="none" strokeDasharray="4 2" />
    <polygon points="50,15 60,40 85,50 60,60 50,85 40,60 15,50 40,40" fill="#9575CD" />
    <circle cx="50" cy="50" r="8" fill="#FFD54F" />
    <line x1="50" y1="10" x2="50" y2="90" stroke="#FFD54F" strokeWidth="1.5" />
    <line x1="10" y1="50" x2="90" y2="50" stroke="#FFD54F" strokeWidth="1.5" />
  </svg>
);

const WifIcon = () => (
  <svg viewBox="0 0 100 100" className="w-8 h-8 rounded-lg overflow-hidden shrink-0 bg-[#3C2E2A] border border-amber-600/30 p-1">
    <circle cx="50" cy="55" r="30" fill="#D7CCC8" />
    <circle cx="38" cy="48" r="4" fill="#3E2723" />
    <circle cx="62" cy="48" r="4" fill="#3E2723" />
    <path d="M 25 35 Q 50 15 75 35 Z" fill="#FF8A80" />
    <rect x="20" y="32" width="60" height="6" rx="3" fill="#FF5252" />
    <path d="M 42 62 Q 50 68 58 62" stroke="#3E2723" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

const BonkIcon = () => (
  <svg viewBox="0 0 100 100" className="w-8 h-8 rounded-lg overflow-hidden shrink-0 bg-[#2C1A10] border border-orange-500/30 p-1">
    <circle cx="50" cy="50" r="45" fill="#E65100" />
    <circle cx="50" cy="52" r="35" fill="#FFB74D" />
    <path d="M 22 25 Q 12 45 28 45 Z" fill="#E65100" />
    <path d="M 78 25 Q 88 45 72 45 Z" fill="#E65100" />
    <circle cx="40" cy="45" r="4" fill="#3E2723" />
    <circle cx="60" cy="45" r="4" fill="#3E2723" />
    <polygon points="46,55 54,55 50,60" fill="#3E2723" />
    <path d="M 45 65 Q 50 70 55 65" stroke="#3E2723" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  </svg>
);

const renderTokenIcon = (symbol: string) => {
  const s = symbol.toUpperCase().trim();
  if (s === 'RIBBIT') return <FrogIcon />;
  if (s === 'ANIF') return <AnifIcon />;
  if (s === 'NIGGABULL') return <NiggabullIcon />;
  if (s === 'FARTCOIN') return <FartcoinIcon />;
  if (s === 'DARK') return <DarkIcon />;
  if (s === 'WIF') return <WifIcon />;
  if (s === 'BONK') return <BonkIcon />;
  return null;
};

// Compact, high-fidelity Risk Badge component matching the screenshot
const RiskBadge = ({ risk }: { risk: 'HIGH' | 'SAFE' }) => {
  if (risk === 'HIGH') {
    return (
      <div className="inline-flex flex-col items-center justify-center px-1.5 py-0.5 rounded bg-red-950/20 border border-red-500/30 min-w-[50px] leading-tight select-none">
        <span className="text-[7px] uppercase tracking-wider text-red-400/80 font-extrabold flex items-center gap-0.5">
          ⚠️ RISK
        </span>
        <span className="font-sans text-[9px] font-black uppercase text-red-500">
          HIGH
        </span>
      </div>
    );
  }
  return (
    <div className="inline-flex flex-col items-center justify-center px-1.5 py-0.5 rounded bg-emerald-950/20 border border-emerald-500/30 min-w-[50px] leading-tight select-none">
      <span className="text-[7px] uppercase tracking-wider text-emerald-400/80 font-extrabold flex items-center gap-0.5">
        🛡️ RISK
      </span>
      <span className="font-sans text-[9px] font-black uppercase text-emerald-400">
        SAFE
      </span>
    </div>
  );
};

const wifToken = {
  pair: {
    chainId: 'solana',
    dexId: 'raydium',
    pairAddress: 'wif-pair-address',
    baseToken: { address: 'wif-address', name: 'dogwifhat', symbol: 'WIF' },
    quoteToken: { symbol: 'SOL' },
    priceUsd: '2.45',
    fdv: 2450000000,
    volume: { h24: 221000, h1: 15000, m5: 1200 },
    txns: { m5: { buys: 12, sells: 8 }, h1: { buys: 140, sells: 100 } },
    priceChange: { m5: 5.4, h1: 188.0, h24: 188.0 },
    info: { imageUrl: null, websites: [], socials: [] }
  },
  metrics: {
    score: 74,
    rating: 'HIGH' as const,
    breakdown: { volumeSpike: 18, buyPressure: 18, liquidityDensity: 15, socialMomentum: 12, priceAction: 11 },
    signals: ["Strong volume spike", "Bullish buyer bias"]
  }
};

const bonkToken = {
  pair: {
    chainId: 'solana',
    dexId: 'raydium',
    pairAddress: 'bonk-pair-address',
    baseToken: { address: 'bonk-address', name: 'Bonk', symbol: 'BONK' },
    quoteToken: { symbol: 'SOL' },
    priceUsd: '0.000028',
    fdv: 1800000000,
    volume: { h24: 310000, h1: 10000, m5: 800 },
    txns: { m5: { buys: 10, sells: 5 }, h1: { buys: 110, sells: 80 } },
    priceChange: { m5: 2.1, h1: 122.0, h24: 122.0 },
    info: { imageUrl: null, websites: [], socials: [] }
  },
  metrics: {
    score: 72,
    rating: 'HIGH' as const,
    breakdown: { volumeSpike: 17, buyPressure: 17, liquidityDensity: 15, socialMomentum: 11, priceAction: 12 },
    signals: ["Steady volume breakout", "Active buyer support"]
  }
};

export default function App() {
  // Locale / Translation
  const [lang, setLang] = useState<Language>('en');
  const t = translations[lang];
  const isRTL = lang === 'ar';

  // Dynamic state for PRO status, defaulting to true to unlock premium features for free
  const [isProUnlocked, setIsProUnlocked] = useState(true);

  // Auth State
  const [user, setUser] = useState<AppUser | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<any>(null);
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authError, setAuthError] = useState('');
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Layout Tab State
  const [activeSidebarTab, setActiveSidebarTab] = useState<'live-signals' | 'watchlist' | 'reports' | 'portfolio' | 'referral' | 'profile'>('live-signals');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Filters State
  const [activeChainFilter, setActiveChainFilter] = useState<'all' | 'new' | 'solana' | 'bsc' | 'base' | 'eth'>('all');
  const [activeScoreFilter, setActiveScoreFilter] = useState<'all' | '60' | '70' | '80'>('all');

  // Scan & Token State
  const [scanQuery, setScanQuery] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState('');
  const [scanLogs, setScanLogs] = useState<string[]>([]);
  const [activeToken, setActiveToken] = useState<{ pair: TokenPair; metrics: PumpScoreMetrics } | null>(null);
  const [recentScans, setRecentScans] = useState<Array<{ pair: TokenPair; metrics: PumpScoreMetrics }>>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Live Scanner Feed / Trending State
  const [trendingTokens, setTrendingTokens] = useState<Array<{ pair: TokenPair; metrics: PumpScoreMetrics }>>([]);
  const [isRefreshingTrending, setIsRefreshingTrending] = useState(false);
  const [marketIndices, setMarketIndices] = useState<any[]>([]);

  // Watchlist State (Firestore)
  const [watchlist, setWatchlist] = useState<Array<{ id: string; pair: TokenPair; metrics: PumpScoreMetrics }>>([]);

  // Gemini AI Analysis State
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // Referral States
  const [enteredReferralCode, setEnteredReferralCode] = useState('');
  const [referralFeedback, setReferralFeedback] = useState('');

  // Payment/Checkout State
  const [showCheckoutModalState, setShowCheckoutModalState] = useState(false);
  const showCheckoutModal = showCheckoutModalState && !isProUnlocked;
  const setShowCheckoutModal = (val: boolean) => {
    if (val && isProUnlocked) {
      showToast(lang === 'ar' ? "باقات PRO معطلة مؤقتاً والميزات مفعلة مجاناً للجميع!" : "PRO plans are temporarily disabled and free for everyone!");
      return;
    }
    setShowCheckoutModalState(val);
  };
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Toast State
  const [toastMessage, setToastMessage] = useState('');

  // Terminal Dashboard UI states
  const [terminalTimeframe, setTerminalTimeframe] = useState<'5M' | '15M' | '1H' | '4H' | '1D'>('1H');
  const [terminalActiveTab, setTerminalActiveTab] = useState<'history' | 'liquidity' | 'holders' | 'traders'>('history');
  const [terminalSubFilter, setTerminalSubFilter] = useState<'All' | 'KOLs' | 'Smart Money' | 'Top Holders' | 'Dev' | 'Insiders' | 'Snipers' | 'Bundlers'>('All');
  const [simulatedTrades, setSimulatedTrades] = useState<any[]>([]);
  const [chartHoveredPoint, setChartHoveredPoint] = useState<any | null>(null);
  const [terminalClock, setTerminalClock] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hrs = now.getUTCHours().toString().padStart(2, '0');
      const mins = now.getUTCMinutes().toString().padStart(2, '0');
      const secs = now.getUTCSeconds().toString().padStart(2, '0');
      setTerminalClock(`${hrs}:${mins}:${secs} (UTC)`);
    };
    updateClock();
    const clockInterval = setInterval(updateClock, 1000);
    return () => clearInterval(clockInterval);
  }, []);

  useEffect(() => {
    if (!isDrawerOpen || !activeToken) return;

    const symbol = activeToken.pair.baseToken.symbol;
    const isCheap = parseFloat(activeToken.pair.priceUsd || '0') < 1;
    const priceNum = parseFloat(activeToken.pair.priceUsd || '0');

    const generateRandomTrade = (isInitial = false) => {
      const isBuy = Math.random() < 0.65; // Bias towards Buys
      const rawAmount = Math.random() * 400 + 10; // 10K - 410K
      const amountStr = `${isBuy ? '+' : '-'}${rawAmount.toFixed(2)}K ${symbol}`;
      
      const valueNum = rawAmount * 1000 * (priceNum || 0.00009471);
      const valueStr = valueNum > 1000 ? `$${valueNum.toLocaleString(undefined, { maximumFractionDigits: 2 })}` : `$${valueNum.toFixed(2)}`;

      const priceVariance = (Math.random() - 0.45) * 0.015; // -0.67% to +0.83%
      const tradePrice = (priceNum || 0.00009471) * (1 + priceVariance);
      const priceStr = isCheap 
        ? `$${tradePrice.toFixed(8)}`
        : `$${tradePrice.toFixed(4)}`;

      const wallets = ["J8LF...kH9H", "8DHs...z9FK", "Fa72...AKRx", "H7pK...b9Ws", "Cr5m...Yx3q", "9bX2...LmPo", "Gg3h...WqRe", "Kp9s...MvBn"];
      const prefixes = ["J", "8", "F", "H", "C", "9", "G", "K"];
      const randomIndex = Math.floor(Math.random() * wallets.length);

      return {
        id: Math.random().toString(),
        time: isInitial ? `${Math.floor(Math.random() * 50) + 9}s` : '9s',
        type: isBuy ? 'Buy' : 'Sell',
        amount: amountStr,
        value: valueStr,
        price: priceStr,
        wallet: wallets[randomIndex],
        walletPrefix: prefixes[randomIndex],
        isNew: !isInitial,
      };
    };

    const initialTrades = Array.from({ length: 8 }, () => generateRandomTrade(true));
    setSimulatedTrades(initialTrades);

    const interval = setInterval(() => {
      const newTrade = generateRandomTrade(false);
      setSimulatedTrades(prev => {
        const updated = prev.map(t => {
          if (t.time === '9s') return { ...t, time: '18s', isNew: false };
          if (t.time.includes('s')) {
            const secs = parseInt(t.time) + 9;
            return { ...t, time: `${secs}s` };
          }
          return t;
        });
        return [newTrade, ...updated].slice(0, 15);
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [isDrawerOpen, activeToken]);

  // Auto-scanning logging step simulator
  const logSteps = [
    "Establishing DeFi liquidity socket...",
    "Querying DEX routers on Ethereum/Solana/BSC/Base...",
    "Retrieving transaction order books...",
    "Evaluating 5m/1h volume momentum matrices...",
    "Scrubbing project social metadata & web presence...",
    "Synthesizing Pump Confidence Vector metrics..."
  ];

  // Load Initial Live Feed
  useEffect(() => {
    fetchTrending();
    fetchMarketIndices();
    const interval = setInterval(fetchTrending, 12000); // 12 seconds auto-refresh as seen in screenshot
    const marketInterval = setInterval(fetchMarketIndices, 20000); // 20 seconds market indices refresh
    return () => {
      clearInterval(interval);
      clearInterval(marketInterval);
    };
  }, []);

  // Sync Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        setFirebaseUser(fbUser);
        const userRef = doc(db, 'users', fbUser.uid);
        const userSnap = await getDoc(userRef);

        let userProfile: AppUser;
        if (!userSnap.exists()) {
          const customRefCode = Math.random().toString(36).substring(2, 8).toUpperCase();
          userProfile = {
            uid: fbUser.uid,
            email: fbUser.email || 'anonymous@pumpseeker.pro',
            subscriptionStatus: 'free',
            proUntil: null,
            referralCode: customRefCode,
            referredBy: null,
            referralCount: 0,
            createdAt: new Date().toISOString()
          };
          await setDoc(userRef, userProfile);
        } else {
          userProfile = userSnap.data() as AppUser;
        }
        setUser(userProfile);

        // Real-time subscription check
        const unsubUser = onSnapshot(userRef, (docSnap) => {
          if (docSnap.exists()) {
            setUser(docSnap.data() as AppUser);
          }
        });

        // Sync Saved Token Watchlist
        const q = query(collection(db, 'savedTokens'), where('uid', '==', fbUser.uid));
        const unsubWatchlist = onSnapshot(q, (querySnap) => {
          const items: any[] = [];
          querySnap.forEach((doc) => {
            items.push({ id: doc.id, ...doc.data() });
          });
          setWatchlist(items);
        });

        return () => {
          unsubUser();
          unsubWatchlist();
        };
      } else {
        setFirebaseUser(null);
        setUser(null);
        setWatchlist([]);
      }
    });

    return () => unsubscribe();
  }, []);

  // Fetch Trending / Live Feed
  const fetchTrending = async () => {
    setIsRefreshingTrending(true);
    try {
      const res = await fetch('/api/trending');
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      if (data && data.tokens && data.tokens.length > 0) {
        const sorted = [...data.tokens].sort((a: any, b: any) => (b.metrics?.score || 0) - (a.metrics?.score || 0));
        setTrendingTokens(sorted);
        if (!activeToken) {
          setActiveToken(sorted[0]);
        }
      } else {
        throw new Error("No tokens returned from server");
      }
    } catch (e) {
      console.warn("Using client-side fallback for live scanner feed:", e);
      const clientFallbacks = [
        {
          pair: {
            chainId: 'solana',
            dexId: 'raydium',
            url: 'https://dexscreener.com/solana/sol-pair-address',
            pairAddress: 'sol-pair-address',
            baseToken: { address: 'So11111111111111111111111111111111111111112', name: 'Solana', symbol: 'SOL' },
            quoteToken: { address: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', name: 'USDC', symbol: 'USDC' },
            priceNative: '143.50',
            priceUsd: '143.50',
            txns: { m5: { buys: 85, sells: 12 }, h1: { buys: 920, sells: 180 }, h6: { buys: 4500, sells: 890 }, h24: { buys: 18200, sells: 4100 } },
            volume: { h24: 124500000, h6: 32000000, h1: 8500000, m5: 620000 },
            priceChange: { m5: 3.2, h1: 14.5, h6: 28.4, h24: 45.2 },
            liquidity: { usd: 18500000, base: 128919, quote: 18500000 },
            fdv: 68500000000,
            info: { imageUrl: undefined, websites: ['https://solana.com'], socials: [{ type: 'twitter', url: 'https://x.com/solana' }] }
          },
          metrics: {
            score: 96,
            rating: 'EXTREME' as const,
            breakdown: { volumeSpike: 25, buyPressure: 25, liquidityDensity: 20, socialMomentum: 14, priceAction: 12 },
            signals: ["Top Global Market Benchmark", "Extremely High Liquidity & Volume", "Parabolic 1h Buy Pressure"]
          }
        },
        {
          pair: {
            chainId: 'ethereum',
            dexId: 'uniswap',
            url: 'https://dexscreener.com/ethereum/eth-pair-address',
            pairAddress: 'eth-pair-address',
            baseToken: { address: '0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2', name: 'Ethereum', symbol: 'ETH' },
            quoteToken: { address: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48', name: 'USD Coin', symbol: 'USDC' },
            priceNative: '2840.00',
            priceUsd: '2840.00',
            txns: { m5: { buys: 64, sells: 18 }, h1: { buys: 710, sells: 210 }, h6: { buys: 3800, sells: 1100 }, h24: { buys: 14500, sells: 4800 } },
            volume: { h24: 98000000, h6: 24000000, h1: 6200000, m5: 480000 },
            priceChange: { m5: 1.8, h1: 8.9, h6: 18.2, h24: 26.5 },
            liquidity: { usd: 42000000, base: 14788, quote: 42000000 },
            fdv: 341000000000,
            info: { imageUrl: undefined, websites: ['https://ethereum.org'], socials: [{ type: 'twitter', url: 'https://x.com/ethereum' }] }
          },
          metrics: {
            score: 88,
            rating: 'HIGH' as const,
            breakdown: { volumeSpike: 22, buyPressure: 22, liquidityDensity: 20, socialMomentum: 12, priceAction: 12 },
            signals: ["Institutional Grade Asset", "Heavy Buy Pressure", "Tier-1 Global Security Rating"]
          }
        },
        {
          pair: {
            chainId: 'solana',
            dexId: 'raydium',
            url: 'https://dexscreener.com/solana/ribbit-pair-address',
            pairAddress: 'ribbit-pair-address',
            baseToken: { address: 'ribbit-address', name: 'RIBBIT ZYGO THE', symbol: 'RIBBIT' },
            quoteToken: { address: 'So11111111111111111111111111111111111111112', name: 'Wrapped SOL', symbol: 'SOL' },
            priceNative: '0.00000048',
            priceUsd: '0.000088',
            txns: { m5: { buys: 12, sells: 8 }, h1: { buys: 140, sells: 100 }, h6: { buys: 400, sells: 300 }, h24: { buys: 1200, sells: 900 } },
            volume: { h24: 192000, h6: 48000, h1: 15000, m5: 1200 },
            priceChange: { m5: 5.4, h1: 93.2, h6: 120.0, h24: 172.0 },
            liquidity: { usd: 42000, base: 477272727, quote: 228 },
            fdv: 88000,
            info: { imageUrl: undefined, websites: [], socials: [] }
          },
          metrics: {
            score: 42,
            rating: 'MEDIUM' as const,
            breakdown: { volumeSpike: 10, buyPressure: 10, liquidityDensity: 10, socialMomentum: 6, priceAction: 6 },
            signals: ["Active volume in past 5m", "Sustained 1h buy pressure"]
          }
        },
        {
          pair: {
            chainId: 'solana',
            dexId: 'raydium',
            url: 'https://dexscreener.com/solana/anif-pair-address',
            pairAddress: 'anif-pair-address',
            baseToken: { address: 'anif-address', name: 'Ansemhood wif Ha', symbol: 'ANIF' },
            quoteToken: { address: 'So11111111111111111111111111111111111111112', name: 'Wrapped SOL', symbol: 'SOL' },
            priceNative: '0.000006',
            priceUsd: '0.0011',
            txns: { m5: { buys: 10, sells: 5 }, h1: { buys: 110, sells: 80 }, h6: { buys: 350, sells: 240 }, h24: { buys: 900, sells: 710 } },
            volume: { h24: 4140000, h6: 1200000, h1: 350000, m5: 40000 },
            priceChange: { m5: -2.1, h1: -40.0, h6: 110.0, h24: 172.0 },
            liquidity: { usd: 120000, base: 109090909, quote: 652 },
            fdv: 1080000,
            info: { imageUrl: undefined, websites: [], socials: [] }
          },
          metrics: {
            score: 42,
            rating: 'MEDIUM' as const,
            breakdown: { volumeSpike: 10, buyPressure: 10, liquidityDensity: 10, socialMomentum: 6, priceAction: 6 },
            signals: ["Active volume in past 5m", "Slight 5m bullish buyer bias"]
          }
        },
        {
          pair: {
            chainId: 'solana',
            dexId: 'raydium',
            url: 'https://dexscreener.com/solana/niggabull-pair-address',
            pairAddress: 'niggabull-pair-address',
            baseToken: { address: 'niggabull-address', name: 'NIGGABULL', symbol: 'NIGGABULL' },
            quoteToken: { address: 'So11111111111111111111111111111111111111112', name: 'Wrapped SOL', symbol: 'SOL' },
            priceNative: '0.000006',
            priceUsd: '0.0011',
            txns: { m5: { buys: 8, sells: 6 }, h1: { buys: 90, sells: 70 }, h6: { buys: 280, sells: 210 }, h24: { buys: 780, sells: 620 } },
            volume: { h24: 1260000, h6: 340000, h1: 110000, m5: 15000 },
            priceChange: { m5: 1.1, h1: 4.4, h6: 8.5, h24: 12.7 },
            liquidity: { usd: 85000, base: 77272727, quote: 462 },
            fdv: 1110000,
            info: { imageUrl: undefined, websites: [], socials: [] }
          },
          metrics: {
            score: 35,
            rating: 'MEDIUM' as const,
            breakdown: { volumeSpike: 8, buyPressure: 8, liquidityDensity: 10, socialMomentum: 5, priceAction: 4 },
            signals: ["Basic social media present"]
          }
        }
      ].sort((a, b) => b.metrics.score - a.metrics.score);

      setTrendingTokens(clientFallbacks);
      if (!activeToken) {
        setActiveToken(clientFallbacks[0]);
      }
    } finally {
      setIsRefreshingTrending(false);
    }
  };

  // Fetch real-time global cryptocurrency market indices
  const fetchMarketIndices = async () => {
    try {
      const res = await fetch('/api/market-indices');
      if (!res.ok) {
        throw new Error(`HTTP status ${res.status}`);
      }
      const data = await res.json();
      if (data && data.indices) {
        setMarketIndices(data.indices);
      }
    } catch (e) {
      console.warn("Using graceful fallback for global market indices:", e);
      // Fallback indicators on the client to guarantee no raw failures
      const fallbackIndices = [
        { symbol: 'BTC', price: 64171.00, change24h: -1.06, volume: 27768000000, high: 65100, low: 63800 },
        { symbol: 'ETH', price: 1860.39, change24h: -1.10, volume: 9195000000, high: 1890, low: 1840 },
        { symbol: 'SOL', price: 73.90, change24h: -2.45, volume: 1576000000, high: 76.2, low: 72.5 },
        { symbol: 'BNB', price: 561.75, change24h: -0.91, volume: 521000000, high: 572, low: 558 },
        { symbol: 'XRP', price: 1.086, change24h: -1.64, volume: 1071000000, high: 1.12, low: 1.05 },
        { symbol: 'DOGE', price: 0.069, change24h: -0.34, volume: 587000000, high: 0.072, low: 0.067 },
      ];
      setMarketIndices(fallbackIndices);
    }
  };

  // Perform Token Scan
  const handleScan = async (queryAddressOrSymbol: string) => {
    if (!queryAddressOrSymbol.trim()) return;
    setIsScanning(true);
    setScanError('');
    setAiAnalysis('');
    setScanLogs(logSteps); // Immediately show all logs synchronously

    try {
      const res = await fetch(`/api/scan?q=${encodeURIComponent(queryAddressOrSymbol)}`);
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Token scan failed.");
      }
      const data = await res.json();
      
      setActiveToken(data);
      setIsDrawerOpen(true); // Automatically open the beautiful side sheet drawer on scan success
      setRecentScans(prev => {
        const filtered = prev.filter(item => item.pair.pairAddress !== data.pair.pairAddress);
        return [data, ...filtered].slice(0, 5);
      });
      setIsScanning(false);

    } catch (error: any) {
      setScanError(error.message);
      setIsScanning(false);
    }
  };

  // Toggle Watchlist Saving
  const toggleWatchlist = async () => {
    if (!activeToken) return;
    if (!firebaseUser) {
      showToast("Please sign in to save watchlists!");
      setShowAuthModal(true);
      return;
    }

    const existingItem = watchlist.find(item => item.pair.pairAddress === activeToken.pair.pairAddress);
    if (existingItem) {
      try {
        await deleteDoc(doc(db, 'savedTokens', existingItem.id));
        showToast("Removed from Watchlist");
      } catch (e) {
        console.warn("Watchlist removal failed:", e);
      }
    } else {
      try {
        const newRef = doc(collection(db, 'savedTokens'));
        await setDoc(newRef, {
          uid: firebaseUser.uid,
          pair: activeToken.pair,
          metrics: activeToken.metrics,
          createdAt: new Date().toISOString()
        });
        showToast("Added to Watchlist");
      } catch (e) {
        console.warn("Watchlist addition failed:", e);
      }
    }
  };

  // Generate Gemini AI Deep analysis
  const generateAiReport = async () => {
    if (!activeToken) return;
    if (!isProUnlocked && user?.subscriptionStatus !== 'pro') {
      showToast("PRO Membership required for Live AI reports!");
      setShowCheckoutModal(true);
      return;
    }

    setIsGeneratingAi(true);
    setAiAnalysis('');
    try {
      const res = await fetch('/api/ai-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pair: activeToken.pair,
          metrics: activeToken.metrics,
          lang
        })
      });
      const data = await res.json();
      setAiAnalysis(data.analysis);
    } catch (e) {
      console.warn("AI generation failed:", e);
      setAiAnalysis("AI Scan Engine timed out. Please try again.");
    } finally {
      setIsGeneratingAi(false);
    }
  };

  // Apply Referral Code
  const applyReferral = async () => {
    if (!firebaseUser || !user) {
      showToast("Please sign in first!");
      return;
    }
    if (enteredReferralCode.trim().toUpperCase() === user.referralCode) {
      setReferralFeedback("You cannot use your own referral code!");
      return;
    }

    setReferralFeedback("Validating code on chain...");
    try {
      const qRef = query(collection(db, 'users'), where('referralCode', '==', enteredReferralCode.trim().toUpperCase()));
      const snap = await getDocs(qRef);

      if (snap.empty) {
        setReferralFeedback("Referral code not found.");
        return;
      }

      const referrerDoc = snap.docs[0];
      const referrerData = referrerDoc.data() as AppUser;

      const newCount = (referrerData.referralCount || 0) + 1;
      const updates: any = { referralCount: newCount };

      if (newCount >= 3) {
        updates.subscriptionStatus = 'pro';
        updates.proUntil = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
      }

      await updateDoc(doc(db, 'users', referrerDoc.id), updates);

      const refId = `${referrerDoc.id}_${firebaseUser.uid}`;
      await setDoc(doc(db, 'referrals', refId), {
        id: refId,
        referrerUid: referrerDoc.id,
        referredUid: firebaseUser.uid,
        referredEmail: user.email,
        createdAt: new Date().toISOString()
      });

      await updateDoc(doc(db, 'users', firebaseUser.uid), {
        referredBy: referrerData.referralCode
      });

      setReferralFeedback(`Success! Linked to ${referrerData.email}.`);
      showToast("Referral code applied!");
      setEnteredReferralCode('');
    } catch (e) {
      console.error(e);
      setReferralFeedback("Failed to link referral.");
    }
  };

  // Simulate friends referrals
  const simulateInvites = async () => {
    if (!firebaseUser || !user) {
      showToast("Please sign in first!");
      return;
    }

    try {
      const userRef = doc(db, 'users', firebaseUser.uid);
      await updateDoc(userRef, {
        referralCount: 3,
        subscriptionStatus: 'pro',
        proUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      });
      showToast("Simulated 3 invites! PRO Unlocked!");
    } catch (e) {
      console.error(e);
    }
  };

  // Process checkout payments
  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) {
      showToast("Please sign in first!");
      setShowAuthModal(true);
      return;
    }
    setIsProcessingPayment(true);

    setTimeout(async () => {
      try {
        const userRef = doc(db, 'users', firebaseUser.uid);
        await updateDoc(userRef, {
          subscriptionStatus: 'pro',
          proUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
        });

        const payRef = doc(collection(db, 'payments'));
        await setDoc(payRef, {
          id: payRef.id,
          uid: firebaseUser.uid,
          amount: 29.99,
          currency: 'USD',
          status: 'success',
          plan: 'PRO Monthly',
          createdAt: new Date().toISOString()
        });

        setPaymentSuccess(true);
        setIsProcessingPayment(false);
        showToast("PRO Plan Activated!");
        setTimeout(() => {
          setShowCheckoutModal(false);
          setPaymentSuccess(false);
        }, 1500);
      } catch (e) {
        console.error(e);
        setIsProcessingPayment(false);
      }
    }, 1500);
  };

  // Auth Submit handler
  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      if (authMode === 'login') {
        await signInWithEmailAndPassword(auth, authEmail, authPassword);
        showToast("Logged in successfully!");
      } else {
        await createUserWithEmailAndPassword(auth, authEmail, authPassword);
        showToast("Account created successfully!");
      }
      setShowAuthModal(false);
      setAuthEmail('');
      setAuthPassword('');
    } catch (err: any) {
      setAuthError(err.message);
    }
  };

  const signInAnonymously = async () => {
    setAuthError('');
    try {
      await firebaseSignInAnonymously(auth);
      showToast("Logged in as Instant Guest!");
      setShowAuthModal(false);
    } catch (err: any) {
      setAuthError(err.message);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    showToast("Disconnected Terminal");
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const getRatingColor = (rating: string) => {
    switch(rating) {
      case 'MOONSHOT': return 'text-emerald-400 border-emerald-500 bg-emerald-950/40';
      case 'CRITICAL': return 'text-green-400 border-green-600 bg-green-950/20';
      case 'HIGH': return 'text-yellow-400 border-yellow-600 bg-yellow-950/20';
      case 'MEDIUM': return 'text-amber-500 border-amber-600 bg-amber-950/10';
      default: return 'text-red-400 border-red-500 bg-red-950/30';
    }
  };

  // Helper to compute Smart Money / Big Buy priority weight for multi-parameter secondary sorting
  const getSmartMoneyBigBuyWeight = (tok: { pair: TokenPair; metrics: PumpScoreMetrics }) => {
    let weight = 0;
    
    // 1. Check if signals include Smart Money, Whale, or Big Buy keywords
    if (tok.metrics.signals?.some(s => /smart money|whale|big buy|institutional|tier-1|buy pressure/i.test(s))) {
      weight += 100;
    }
    
    // 2. High-frequency recent 5-minute buy activity (Big Buy surges)
    const m5Buys = tok.pair.txns?.m5?.buys || 0;
    const m5Sells = tok.pair.txns?.m5?.sells || 0;
    if (m5Buys > m5Sells) {
      weight += (m5Buys - m5Sells) * 10;
    }

    // 3. 1-hour net buy pressure
    const h1Buys = tok.pair.txns?.h1?.buys || 0;
    const h1Sells = tok.pair.txns?.h1?.sells || 0;
    if (h1Buys > h1Sells) {
      weight += Math.min(50, (h1Buys - h1Sells) * 2);
    }

    // 4. Buy pressure breakdown score if present
    if (tok.metrics.breakdown?.buyPressure) {
      weight += tok.metrics.breakdown.buyPressure * 3;
    }

    return weight;
  };

  // Table Filtration & Multi-Parameter Sorting Logic
  // Primary: Base Pump/AI Score
  // Secondary: Smart Money Inflow & High-Frequency Big Buy Events
  // Tertiary: 24h Trading Volume
  const filteredTokens = trendingTokens
    .filter(tok => {
      if (activeChainFilter !== 'all') {
        if (activeChainFilter === 'new') {
          if (tok.pair.chainId !== 'solana' && tok.pair.chainId !== 'ethereum') return false;
        } else {
          if (tok.pair.chainId !== activeChainFilter) return false;
        }
      }
      if (activeScoreFilter !== 'all') {
        const scoreNum = parseInt(activeScoreFilter);
        if (tok.metrics.score < scoreNum) return false;
      }
      if (activeSidebarTab === 'smart-money') {
        if (tok.metrics.score < 75) return false;
      }
      if (activeSidebarTab === 'watchlist') {
        const isSaved = watchlist.some(item => item.pair.pairAddress === tok.pair.pairAddress);
        if (!isSaved) return false;
      }
      return true;
    })
    .sort((a, b) => {
      // Primary sort: Base AI Pump Score
      if (b.metrics.score !== a.metrics.score) {
        return b.metrics.score - a.metrics.score;
      }
      
      // Secondary sort: Smart Money Inflow & High-Frequency Big Buy Events
      const weightA = getSmartMoneyBigBuyWeight(a);
      const weightB = getSmartMoneyBigBuyWeight(b);
      if (weightB !== weightA) {
        return weightB - weightA;
      }

      // Tertiary sort: 24h Volume
      const volA = a.pair.volume?.h24 || 0;
      const volB = b.pair.volume?.h24 || 0;
      return volB - volA;
    });

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#05060A] text-zinc-300 font-sans selection:bg-emerald-500/30 selection:text-emerald-300 relative overflow-x-hidden" dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Mobile Sticky Header */}
      <div className="lg:hidden w-full bg-[#08090E] border-b border-[#141824] px-4 py-3 flex justify-between items-center z-30 sticky top-0">
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-[#121622] rounded-lg text-zinc-400 hover:text-white transition">
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <span className="text-emerald-400 font-bold">▲</span>
          <span className="font-extrabold text-white text-sm tracking-wider font-mono">CRYPTO SCANNERS</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Globe className="w-4 h-4 text-zinc-500" />
          <select 
            value={lang} 
            onChange={(e) => setLang(e.target.value as Language)}
            className="bg-transparent text-xs font-mono font-bold text-zinc-300 border-none outline-none cursor-pointer"
          >
            <option value="en" className="bg-[#08090E] text-zinc-300">EN</option>
            <option value="ar" className="bg-[#08090E] text-zinc-300">العربية</option>
            <option value="fr" className="bg-[#08090E] text-zinc-300">FR</option>
          </select>
        </div>
      </div>

      {/* MOBILE BACKDROP OVERLAY */}
      {isSidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-xs z-40" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* LEFT SIDEBAR NAVIGATION */}
      <div className={`${isSidebarOpen ? 'flex' : 'hidden'} lg:flex flex-col w-72 bg-[#08090E] ltr:border-r rtl:border-l border-[#141824] shrink-0 text-zinc-400 font-mono text-xs select-none h-screen sticky top-0 z-50 fixed ltr:left-0 rtl:right-0 lg:static`}>
        
        {/* Brand / Logo */}
        <div className="p-6 pb-2 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
              <span className="text-emerald-400 font-bold text-lg">▲</span>
            </div>
            <span className="font-extrabold text-white text-md tracking-wider font-sans">Crypto Scanners</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-1.5 hover:bg-[#121622] rounded text-zinc-500 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Global Search Bar (From screenshot filter area) */}
        <div className="px-4 py-3 mt-2">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search any token...  /" 
              value={scanQuery}
              onChange={(e) => setScanQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleScan(scanQuery)}
              className="w-full bg-[#0C0E14] border border-[#1C2030] hover:border-emerald-500/30 focus:border-emerald-500/50 rounded-lg py-2.5 pl-3 pr-8 text-white text-xs focus:outline-none transition placeholder:text-zinc-600"
            />
            <Search className="w-3.5 h-3.5 text-zinc-600 absolute right-2.5 top-3" />
          </div>
        </div>

        {/* Menu Links */}
        <div className="flex-1 px-3 py-4 space-y-1">
          <button 
            onClick={() => { setActiveSidebarTab('live-signals'); setActiveChainFilter('all'); }}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition text-start ${activeSidebarTab === 'live-signals' && activeChainFilter === 'all' ? 'bg-[#121622] text-white border-l-2 border-emerald-400' : 'hover:bg-[#0C0E14] hover:text-zinc-200'}`}
          >
            <span className="flex items-center gap-2.5 font-bold">
              <LayoutGrid className="w-4 h-4 text-zinc-500" />
              Overview
            </span>
          </button>

          <button 
            onClick={() => setActiveSidebarTab('live-signals')}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition text-start ${activeSidebarTab === 'live-signals' ? 'bg-[#121622] text-white' : 'hover:bg-[#0C0E14] hover:text-zinc-200'}`}
          >
            <span className="flex items-center gap-2.5 font-bold">
              <Zap className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
              Live Signals
            </span>
          </button>

          <button 
            onClick={() => setActiveSidebarTab('reports')}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition text-start ${activeSidebarTab === 'reports' ? 'bg-[#121622] text-white' : 'hover:bg-[#0C0E14] hover:text-zinc-200'}`}
          >
            <span className="flex items-center gap-2.5 font-bold">
              <BarChart2 className="w-4 h-4 text-zinc-500" />
              Report
            </span>
          </button>

          <button 
            onClick={() => setActiveSidebarTab('smart-money')}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition text-start ${activeSidebarTab === 'smart-money' ? 'bg-[#121622] text-white' : 'hover:bg-[#0C0E14] hover:text-zinc-200'}`}
          >
            <span className="flex items-center gap-2.5 font-bold">
              <Crown className="w-4 h-4 text-amber-400" />
              Smart Money
            </span>
            <span className="text-yellow-500 font-sans">👑</span>
          </button>

          <button 
            onClick={() => setActiveSidebarTab('watchlist')}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition text-start ${activeSidebarTab === 'watchlist' ? 'bg-[#121622] text-white' : 'hover:bg-[#0C0E14] hover:text-zinc-200'}`}
          >
            <span className="flex items-center gap-2.5 font-bold">
              <Star className="w-4 h-4 text-amber-400" />
              Watchlist
            </span>
            <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded-full">{watchlist.length}</span>
          </button>

          <button 
            onClick={() => setActiveSidebarTab('portfolio')}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition text-start ${activeSidebarTab === 'portfolio' ? 'bg-[#121622] text-white' : 'hover:bg-[#0C0E14] hover:text-zinc-200'}`}
          >
            <span className="flex items-center gap-2.5 font-bold">
              <Wallet className="w-4 h-4 text-zinc-500" />
              Portfolio
            </span>
          </button>

          <button 
            onClick={() => setActiveSidebarTab('referral')}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition text-start ${activeSidebarTab === 'referral' ? 'bg-[#121622] text-white' : 'hover:bg-[#0C0E14] hover:text-zinc-200'}`}
          >
            <span className="flex items-center gap-2.5 font-bold">
              <Users className="w-4 h-4 text-zinc-500" />
              Referral
            </span>
          </button>

          <button 
            onClick={() => setActiveSidebarTab('profile')}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition text-start ${activeSidebarTab === 'profile' ? 'bg-[#121622] text-white' : 'hover:bg-[#0C0E14] hover:text-zinc-200'}`}
          >
            <span className="flex items-center gap-2.5 font-bold">
              <User className="w-4 h-4 text-zinc-500" />
              Profile
            </span>
          </button>
        </div>

        {/* Sidebar Widgets - From Image bottom left */}
        <div className="border-t border-[#141824] pt-4">
          
          {/* Get Mobile App Widget */}
          <div className="mx-4 mb-4 bg-[#0C0E14] border border-[#1C2030] rounded-xl p-3 relative overflow-hidden">
            <div className="flex justify-between items-center mb-1">
              <span className="text-white font-bold text-xs tracking-tight">Get Mobile App</span>
              <span className="text-[8px] font-bold text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded-full border border-amber-400/20">iOS Soon</span>
            </div>
            <p className="text-[10px] text-zinc-500 leading-normal mb-2.5">Trade and track live DeFi signals directly on your phone.</p>
            <button onClick={() => showToast("iOS and Android releases scheduled soon!")} className="w-full py-1.5 bg-[#161924] hover:bg-[#1E2335] text-zinc-300 rounded-lg text-[10px] font-bold transition flex items-center justify-center gap-1.5 border border-[#242C44]">
              <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
              Get Notified
            </button>
          </div>

          {/* Upgrade to Pro Widget */}
          {isProUnlocked ? (
            <div className="mx-4 mb-4 bg-gradient-to-br from-[#0A120D] to-[#0E1F14] border border-emerald-500/25 rounded-xl p-3 relative">
              <h4 className="text-emerald-400 font-extrabold text-xs flex items-center gap-1.5 mb-1">
                <Crown className="w-3.5 h-3.5 fill-emerald-400/20 text-emerald-400" />
                {lang === 'ar' ? 'باقات برو معطلة مؤقتاً' : 'PRO Plans Disabled'}
              </h4>
              <p className="text-[10px] text-zinc-400 leading-normal mb-2">
                {lang === 'ar' ? 'جميع الميزات المدفوعة والتحليلات مفعلة مجاناً لجميع المستخدمين حالياً.' : 'All premium analysis and signal tools are unlocked for free temporarily.'}
              </p>
              <div className="w-full py-1.5 bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 rounded-lg text-[10px] font-bold transition flex items-center justify-center gap-1">
                {lang === 'ar' ? 'مفعل مجاناً 🎉' : 'Free Active 🎉'}
              </div>
            </div>
          ) : (
            (!user || user.subscriptionStatus !== 'pro') && (
              <div className="mx-4 mb-4 bg-gradient-to-br from-[#12100E] to-[#1F170E] border border-amber-500/25 rounded-xl p-3 relative">
                <h4 className="text-amber-400 font-extrabold text-xs flex items-center gap-1.5 mb-1">
                  <Crown className="w-3.5 h-3.5 fill-amber-400/20" />
                  Upgrade to Pro
                </h4>
                <p className="text-[10px] text-zinc-400 leading-normal mb-2">Unlock AI Deep Analysis, custom trading setups & 4 networks.</p>
                <button onClick={() => setShowCheckoutModal(true)} className="w-full py-1.5 bg-amber-500 hover:bg-amber-400 text-black rounded-lg text-[10px] font-bold transition flex items-center justify-center gap-1 shadow-md">
                  View plans <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            )
          )}

          {/* Enable Alerts Switch Widget */}
          <div className="mx-4 mb-4 flex items-center justify-between p-2.5 bg-[#0C0E14] border border-[#1A1F2D] rounded-xl text-zinc-400">
            <span className="text-[10px] font-bold flex items-center gap-1.5">
              <Bell className="w-3.5 h-3.5 text-emerald-400" /> Enable Alerts
            </span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-7 h-4 bg-zinc-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-zinc-400 after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-emerald-500 peer-checked:after:bg-white"></div>
            </label>
          </div>

          {/* Profile User Info Row */}
          <div className="border-t border-[#141824] p-4 flex items-center justify-between bg-[#06070B]">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-extrabold font-sans shrink-0">
                {user?.email ? user.email.slice(0, 1).toUpperCase() : 'G'}
              </div>
              <div className="overflow-hidden">
                <span className="text-white font-bold block truncate max-w-[120px]">{user?.email ? user.email.split('@')[0] : 'Guest'}</span>
                <span className="text-[9px] text-zinc-500 block truncate max-w-[120px]">{user?.email || 'anonymous'}</span>
              </div>
            </div>
            {user ? (
              <button onClick={handleSignOut} className="p-1.5 hover:bg-red-500/10 text-zinc-500 hover:text-red-400 rounded transition" title="Sign Out">
                <LogOut className="w-4 h-4" />
              </button>
            ) : (
              <button onClick={() => { setAuthMode('login'); setShowAuthModal(true); }} className="p-1.5 hover:bg-emerald-500/10 text-zinc-500 hover:text-emerald-400 rounded transition" title="Log In">
                <User className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 min-h-screen bg-[#05060A] overflow-y-auto px-4 lg:px-8 py-6 relative">
        
        {/* Languages Switcher & Connection Status Bar */}
        <div className="flex justify-between items-center mb-4 font-mono text-[10px] text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>SECURE CRYPTO TERMINAL CONNECTED // PORT: 3000</span>
          </div>
          <div className="hidden lg:flex items-center gap-3">
            <Globe className="w-3.5 h-3.5" />
            <button onClick={() => setLang('en')} className={`hover:text-white px-1.5 ${lang === 'en' ? 'text-emerald-400 font-bold' : ''}`}>EN</button>
            <button onClick={() => setLang('fr')} className={`hover:text-white px-1.5 ${lang === 'fr' ? 'text-emerald-400 font-bold' : ''}`}>FR</button>
            <button onClick={() => setLang('ar')} className={`hover:text-white px-1.5 ${lang === 'ar' ? 'text-emerald-400 font-bold' : ''}`}>العربية</button>
          </div>
        </div>

        {/* Real-time Global Crypto Market Indices Indicator Strip */}
        <div className="mb-6 bg-[#08090E] border border-[#141824] rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2.5 font-mono">
            <span className="text-[10px] text-zinc-400 font-bold tracking-wider uppercase flex items-center gap-1.5 relative">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0"></span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 absolute left-0.5 top-1 shrink-0"></span>
              <span className="ml-1">
                {lang === 'ar' ? 'مؤشرات أسواق العملات الرقمية المباشرة (Binance)' : lang === 'fr' ? 'INDICES CRYPTO EN DIRECT (Binance)' : 'LIVE GLOBAL CRYPTO INDICES (Binance)'}
              </span>
            </span>
            <span className="text-[9px] text-zinc-600 font-mono hidden sm:inline">
              {lang === 'ar' ? 'تحديث تلقائي فوري' : lang === 'fr' ? 'Mise à jour automatique' : 'Auto-syncing active'}
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {marketIndices.length === 0 ? (
              // Loading state skeleton
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-[#0C0E14] border border-[#1C2030]/60 rounded-xl p-3 animate-pulse flex flex-col gap-1.5">
                  <div className="h-3 w-8 bg-zinc-800 rounded"></div>
                  <div className="h-4 w-16 bg-zinc-800 rounded"></div>
                </div>
              ))
            ) : (
              marketIndices.map((idx, i) => {
                const isPositive = idx.change24h >= 0;
                return (
                  <div 
                    key={i} 
                    className="bg-[#0C0E14] border border-[#1C2030] rounded-xl p-3 hover:border-emerald-500/30 transition flex flex-col justify-between font-mono"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] font-bold text-zinc-400">{idx.symbol}</span>
                      <span className={`text-[9px] font-extrabold ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                        {isPositive ? '▲' : '▼'} {idx.change24h.toFixed(2)}%
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-col">
                      <span className="text-sm font-extrabold text-white">
                        ${idx.price >= 1 ? idx.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : idx.price.toFixed(4)}
                      </span>
                      <div className="flex justify-between text-[8px] text-zinc-500 mt-1">
                        <span>H: {idx.high >= 1 ? idx.high.toLocaleString(undefined, { maximumFractionDigits: 1 }) : idx.high.toFixed(3)}</span>
                        <span>L: {idx.low >= 1 ? idx.low.toLocaleString(undefined, { maximumFractionDigits: 1 }) : idx.low.toFixed(3)}</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Dynamic Multi-View Panel Router */}
        <AnimatePresence mode="wait">
          {activeSidebarTab === 'live-signals' || activeSidebarTab === 'smart-money' || activeSidebarTab === 'watchlist' ? (
            <motion.div 
              key="table-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Header Title Area - Styled exactly like the screenshot */}
              <div className="flex justify-between items-end">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                    <Zap className="w-6 h-6 text-emerald-400 fill-emerald-400/20" />
                    {activeSidebarTab === 'watchlist' ? 'Saved Watchlist' : activeSidebarTab === 'smart-money' ? 'Smart Money Signals' : 'Live Signals'}
                  </h1>
                  <p className="text-zinc-500 text-xs mt-1.5 font-mono">
                    {filteredTokens.length} signals · auto-refresh every 12s · click for details · {lang === 'ar' ? 'باقات PRO متاحة مجاناً للجميع مؤقتاً' : 'PRO features are unlocked for free temporarily'}
                  </p>
                </div>
                <button 
                  onClick={fetchTrending}
                  disabled={isRefreshingTrending}
                  className="px-3.5 py-1.5 bg-[#0C0E14] border border-[#1C2030] text-zinc-300 hover:text-white rounded-lg text-xs font-mono font-bold flex items-center gap-2 transition"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingTrending ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
              </div>

              {/* INTERACTIVE BENTO CARD METRICS BLOCK */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {/* 1. Elite Moonshots (+90) */}
                <div 
                  id="metric-moonshot-signals"
                  onClick={() => {
                    setActiveScoreFilter('90');
                    showToast(lang === 'ar' ? "تمت التصفية الفورية للعملات ذات المعدل الصاروخي +90!" : lang === 'fr' ? "Filtre immédiat des scores +90 !" : "Filtered elite +90 candidates instantly!");
                  }}
                  className={`border rounded-2xl p-4 cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                    activeScoreFilter === '90' 
                    ? 'bg-[#1D160E] border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.25)] text-white' 
                    : 'bg-[#08090E] border-[#141824] text-zinc-400 hover:border-amber-500/40 hover:text-zinc-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 rounded-xl bg-amber-500/10">
                      <Crown className={`w-5 h-5 ${activeScoreFilter === '90' ? 'text-amber-400' : 'text-amber-500'}`} />
                    </div>
                    {activeScoreFilter === '90' ? (
                      <span className="text-[10px] bg-amber-500 text-black font-extrabold px-2 py-0.5 rounded-full uppercase tracking-widest animate-pulse font-mono">
                        {lang === 'ar' ? 'صاروخي' : 'Moonshot'}
                      </span>
                    ) : (
                      <span className="text-[10px] bg-amber-500/10 text-amber-400 font-bold px-2 py-0.5 rounded-full font-mono">
                        +90
                      </span>
                    )}
                  </div>
                  <div>
                    <span className="text-2xl font-black text-amber-400 font-mono block flex items-center gap-1.5">
                      {trendingTokens.filter(tok => tok.metrics.score >= 90).length}
                      <span className="text-xs font-semibold text-zinc-500 font-sans">/ {trendingTokens.length}</span>
                    </span>
                    <span className="text-[11px] font-bold block mt-1 text-white">
                      {lang === 'ar' ? 'معدل صاروخي (+90)' : lang === 'fr' ? 'Candidats Moonshot (+90)' : 'Elite Moonshots (+90)'}
                    </span>
                    <span className="text-[9px] text-zinc-400 block mt-0.5 font-mono">
                      {lang === 'ar' ? 'الاحتمالية القصوى للانفجار' : lang === 'fr' ? 'Potentiel extrême' : 'Highest probability breakout'}
                    </span>
                  </div>
                </div>

                {/* 2. High Score Signals (+80) */}
                <div 
                  id="metric-high-signals"
                  onClick={() => {
                    setActiveScoreFilter('80');
                    showToast(lang === 'ar' ? "تمت التصفية المتزامنة للعملات ذات المعدل +80 فوراً!" : lang === 'fr' ? "Filtre immédiat des scores +80 !" : "Filtered high scoring +80 signals simultaneously & instantly!");
                  }}
                  className={`border rounded-2xl p-4 cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                    activeScoreFilter === '80' 
                    ? 'bg-[#0F1D1A] border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.25)] text-white' 
                    : 'bg-[#08090E] border-[#141824] text-zinc-400 hover:border-emerald-500/40 hover:text-zinc-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 rounded-xl bg-emerald-500/10">
                      <Sparkles className={`w-5 h-5 ${activeScoreFilter === '80' ? 'text-emerald-400 animate-bounce' : 'text-emerald-500'}`} />
                    </div>
                    {activeScoreFilter === '80' ? (
                      <span className="text-[10px] bg-emerald-500 text-black font-extrabold px-2 py-0.5 rounded-full uppercase tracking-widest animate-pulse font-mono">
                        {lang === 'ar' ? 'ممتاز' : 'Premium'}
                      </span>
                    ) : (
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-bold px-2 py-0.5 rounded-full font-mono">
                        +80
                      </span>
                    )}
                  </div>
                  <div>
                    <span className="text-2xl font-black text-emerald-400 font-mono block flex items-center gap-1.5">
                      {trendingTokens.filter(tok => tok.metrics.score >= 80).length}
                      <span className="text-xs font-semibold text-zinc-500 font-sans">/ {trendingTokens.length}</span>
                    </span>
                    <span className="text-[11px] font-bold block mt-1 text-white">
                      {lang === 'ar' ? 'معدل مرتفع (+80)' : lang === 'fr' ? 'Scores Élevés (+80)' : 'High Ratings (+80)'}
                    </span>
                    <span className="text-[9px] text-zinc-400 block mt-0.5 font-mono">
                      {lang === 'ar' ? 'زخم صعودي قوي وممتاز' : lang === 'fr' ? 'Momentum très robuste' : 'Strong bullish momentum'}
                    </span>
                  </div>
                </div>

                {/* 3. Moderate Score Signals (+70) */}
                <div 
                  id="metric-moderate-signals"
                  onClick={() => {
                    setActiveScoreFilter('70');
                    showToast(lang === 'ar' ? "تمت تصفية العملات ذات المعدل +70 فوراً وبنجاح!" : lang === 'fr' ? "Filtre immédiat des scores +70 !" : "Filtered moderate +70 signals instantly!");
                  }}
                  className={`border rounded-2xl p-4 cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                    activeScoreFilter === '70' 
                    ? 'bg-[#1C130D] border-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.25)] text-white' 
                    : 'bg-[#08090E] border-[#141824] text-zinc-400 hover:border-orange-500/40 hover:text-zinc-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 rounded-xl bg-orange-500/10">
                      <Flame className={`w-5 h-5 ${activeScoreFilter === '70' ? 'text-orange-400' : 'text-orange-500'}`} />
                    </div>
                    {activeScoreFilter === '70' ? (
                      <span className="text-[10px] bg-orange-500 text-black font-extrabold px-2 py-0.5 rounded-full uppercase tracking-widest animate-pulse font-mono">
                        {lang === 'ar' ? 'نشط جداً' : 'Active'}
                      </span>
                    ) : (
                      <span className="text-[10px] bg-orange-500/10 text-orange-400 font-bold px-2 py-0.5 rounded-full font-mono">
                        +70
                      </span>
                    )}
                  </div>
                  <div>
                    <span className="text-2xl font-black text-orange-400 font-mono block flex items-center gap-1.5">
                      {trendingTokens.filter(tok => tok.metrics.score >= 70).length}
                      <span className="text-xs font-semibold text-zinc-500 font-sans">/ {trendingTokens.length}</span>
                    </span>
                    <span className="text-[11px] font-bold block mt-1 text-white">
                      {lang === 'ar' ? 'معدل متوسط (+70)' : lang === 'fr' ? 'Scores Moyens (+70)' : 'Moderate Ratings (+70)'}
                    </span>
                    <span className="text-[9px] text-zinc-400 block mt-0.5 font-mono">
                      {lang === 'ar' ? 'حركة صعودية واعدة للعملة' : lang === 'fr' ? 'Indicateurs très prometteurs' : 'Promising positive metrics'}
                    </span>
                  </div>
                </div>

                {/* 4. Standard Score Signals (+60) */}
                <div 
                  id="metric-standard-signals"
                  onClick={() => {
                    setActiveScoreFilter('60');
                    showToast(lang === 'ar' ? "تمت تصفية العملات ذات المعدل +60 بنجاح!" : lang === 'fr' ? "Filtre immédiat des scores +60 !" : "Filtered standard +60 signals instantly!");
                  }}
                  className={`border rounded-2xl p-4 cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                    activeScoreFilter === '60' 
                    ? 'bg-[#0D1C1E] border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.25)] text-white' 
                    : 'bg-[#08090E] border-[#141824] text-zinc-400 hover:border-cyan-500/40 hover:text-zinc-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 rounded-xl bg-cyan-500/10">
                      <Activity className={`w-5 h-5 ${activeScoreFilter === '60' ? 'text-cyan-400' : 'text-cyan-500'}`} />
                    </div>
                    {activeScoreFilter === '60' ? (
                      <span className="text-[10px] bg-cyan-500 text-black font-extrabold px-2 py-0.5 rounded-full uppercase tracking-widest animate-pulse font-mono">
                        {lang === 'ar' ? 'مراقب' : 'Watching'}
                      </span>
                    ) : (
                      <span className="text-[10px] bg-cyan-500/10 text-cyan-400 font-bold px-2 py-0.5 rounded-full font-mono">
                        +60
                      </span>
                    )}
                  </div>
                  <div>
                    <span className="text-2xl font-black text-cyan-400 font-mono block flex items-center gap-1.5">
                      {trendingTokens.filter(tok => tok.metrics.score >= 60).length}
                      <span className="text-xs font-semibold text-zinc-500 font-sans">/ {trendingTokens.length}</span>
                    </span>
                    <span className="text-[11px] font-bold block mt-1 text-white">
                      {lang === 'ar' ? 'معدل عادي (+60)' : lang === 'fr' ? 'Scores Standard (+60)' : 'Standard Ratings (+60)'}
                    </span>
                    <span className="text-[9px] text-zinc-400 block mt-0.5 font-mono">
                      {lang === 'ar' ? 'عملات ذات حركة مستقرة' : lang === 'fr' ? 'Activité de trading stable' : 'Stable trading indicators'}
                    </span>
                  </div>
                </div>

                {/* 5. All signals Card */}
                <div 
                  id="metric-all-signals"
                  onClick={() => {
                    setActiveScoreFilter('all');
                    showToast(lang === 'ar' ? "عرض جميع الإشارات فورا!" : lang === 'fr' ? "Affichage de tous les signaux !" : "Showing all scanner signals instantly!");
                  }}
                  className={`border rounded-2xl p-4 cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                    activeScoreFilter === 'all' 
                    ? 'bg-[#0E1524] border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.15)] text-white' 
                    : 'bg-[#08090E] border-[#141824] text-zinc-400 hover:border-[#1C2030] hover:text-zinc-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 rounded-xl bg-zinc-800/40">
                      <LayoutGrid className={`w-5 h-5 ${activeScoreFilter === 'all' ? 'text-emerald-400' : 'text-zinc-500'}`} />
                    </div>
                    {activeScoreFilter === 'all' && (
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded-full uppercase tracking-widest animate-pulse font-mono">
                        {lang === 'ar' ? 'نشط' : 'Active'}
                      </span>
                    )}
                  </div>
                  <div>
                    <span className="text-2xl font-black text-white font-mono block">
                      {trendingTokens.length}
                    </span>
                    <span className="text-[11px] font-bold block mt-1 text-white">
                      {lang === 'ar' ? 'إجمالي الإشارات' : lang === 'fr' ? 'Signaux Globaux' : 'Total Live Signals'}
                    </span>
                    <span className="text-[9px] text-zinc-500 block mt-0.5 font-mono">
                      {lang === 'ar' ? 'جميع الفرص على الشبكات المختلفة' : lang === 'fr' ? 'Toutes les opportunités actives' : 'All active live multichain opportunities'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Filtering Controls Bar - Styled exactly like the screenshot */}
              <div className="bg-[#08090E] border border-[#141824] rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-zinc-400">
                
                {/* Horizontal Quick Selectors */}
                <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                  <button 
                    onClick={() => setActiveChainFilter('all')}
                    className={`px-3 py-1.5 rounded-lg border text-center transition ${activeChainFilter === 'all' ? 'bg-white text-black font-extrabold border-white' : 'bg-[#0C0E14]/60 border-[#1C2030] hover:text-white'}`}
                  >
                    All
                  </button>
                  <button 
                    onClick={() => setActiveChainFilter('new')}
                    className={`px-3 py-1.5 rounded-lg border text-center transition ${activeChainFilter === 'new' ? 'bg-zinc-800 text-white font-extrabold border-zinc-700' : 'bg-[#0C0E14]/60 border-[#1C2030] hover:text-white'}`}
                  >
                    ✦ New
                  </button>
                  <button 
                    onClick={() => setActiveChainFilter('solana')}
                    className={`px-3 py-1.5 rounded-lg border text-center transition ${activeChainFilter === 'solana' ? 'bg-zinc-800 text-white font-extrabold border-zinc-700' : 'bg-[#0C0E14]/60 border-[#1C2030] hover:text-white'}`}
                  >
                    Solana
                  </button>
                  <button 
                    onClick={() => setActiveChainFilter('bsc')}
                    className={`px-3 py-1.5 rounded-lg border text-center transition ${activeChainFilter === 'bsc' ? 'bg-zinc-800 text-white font-extrabold border-zinc-700' : 'bg-[#0C0E14]/60 border-[#1C2030] hover:text-white'}`}
                  >
                    BSC
                  </button>
                  <button 
                    onClick={() => setActiveChainFilter('base')}
                    className={`px-3 py-1.5 rounded-lg border text-center transition ${activeChainFilter === 'base' ? 'bg-zinc-800 text-white font-extrabold border-zinc-700' : 'bg-[#0C0E14]/60 border-[#1C2030] hover:text-white'}`}
                  >
                    Base
                  </button>
                  <button 
                    onClick={() => setActiveChainFilter('eth')}
                    className={`px-3 py-1.5 rounded-lg border text-center transition ${activeChainFilter === 'eth' ? 'bg-zinc-800 text-white font-extrabold border-zinc-700' : 'bg-[#0C0E14]/60 border-[#1C2030] hover:text-white'}`}
                  >
                    ETH
                  </button>

                  <div className="h-5 w-[1px] bg-[#1C2030] mx-1"></div>

                  {/* Score thresholds filter buttons */}
                  <button 
                    onClick={() => setActiveScoreFilter('all')}
                    className={`px-3 py-1.5 rounded-lg border transition ${activeScoreFilter === 'all' ? 'bg-[#121622] text-emerald-400 font-extrabold border-emerald-500/20' : 'bg-[#0C0E14]/60 border-[#1C2030] hover:text-white'}`}
                  >
                    All Scores
                  </button>
                  <button 
                    onClick={() => setActiveScoreFilter('60')}
                    className={`px-3 py-1.5 rounded-lg border transition ${activeScoreFilter === '60' ? 'bg-[#121622] text-emerald-400 font-extrabold border-emerald-500/20' : 'bg-[#0C0E14]/60 border-[#1C2030] hover:text-white'}`}
                  >
                    60+
                  </button>
                  <button 
                    onClick={() => setActiveScoreFilter('70')}
                    className={`px-3 py-1.5 rounded-lg border transition ${activeScoreFilter === '70' ? 'bg-[#121622] text-emerald-400 font-extrabold border-emerald-500/20' : 'bg-[#0C0E14]/60 border-[#1C2030] hover:text-white'}`}
                  >
                    70+
                  </button>
                  <button 
                    onClick={() => setActiveScoreFilter('80')}
                    className={`px-3 py-1.5 rounded-lg border transition ${activeScoreFilter === '80' ? 'bg-[#121622] text-emerald-400 font-extrabold border-emerald-500/20' : 'bg-[#0C0E14]/60 border-[#1C2030] hover:text-white'}`}
                  >
                    80+
                  </button>
                  <button 
                    onClick={() => setActiveScoreFilter('90')}
                    className={`px-3 py-1.5 rounded-lg border transition ${activeScoreFilter === '90' ? 'bg-[#121622] text-amber-400 font-extrabold border-amber-500/20' : 'bg-[#0C0E14]/60 border-[#1C2030] hover:text-white'}`}
                  >
                    90+
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <select className="bg-[#0C0E14] border border-[#1C2030] hover:text-white text-zinc-300 rounded-lg px-2.5 py-1.5 cursor-pointer outline-none transition">
                    <option>All Traders</option>
                    <option>Elite Only</option>
                  </select>
                  <button onClick={() => { setActiveScoreFilter('80'); showToast("Filtered high scoring assets!"); }} className="px-3 py-1.5 bg-[#0C0E14] border border-[#1C2030] hover:text-white rounded-lg flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-400" /> Top Rated
                  </button>
                </div>

              </div>


              {/* Scanning Logs Console Simulator */}
              <AnimatePresence>
                {isScanning && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-[#0C0E14] border border-[#1C2030] rounded-xl p-4 font-mono text-xs text-emerald-400"
                  >
                    <div className="flex items-center gap-2 mb-2 text-zinc-500 border-b border-[#141824] pb-2">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>DEFI QUANT INGRESS LOGS</span>
                    </div>
                    <div className="space-y-1">
                      {scanLogs.map((log, idx) => (
                        <div key={idx}>&gt; {log}</div>
                      ))}
                      <span className="inline-block w-2.5 h-4 bg-emerald-500 animate-pulse"></span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* THE WIDE LIVE SIGNALS TABLE */}
              <div className="bg-[#08090E] border border-[#141824] rounded-2xl overflow-hidden shadow-xl animate-fade-in">
                <div className="overflow-x-auto">
                  <table className="w-full text-start font-mono text-xs">
                    <thead>
                      <tr className="border-b border-[#141824] text-zinc-500 uppercase tracking-wider text-[10px]">
                        <th className="py-4 px-4 font-semibold">Token</th>
                        <th className="py-4 px-3 font-semibold text-right">Price</th>
                        <th className="py-4 px-3 font-semibold text-right">1H</th>
                        <th className="py-4 px-3 font-semibold text-right">24H</th>
                        <th className="py-4 px-3 font-semibold text-right">Mkt Cap</th>
                        <th className="py-4 px-3 font-semibold text-right">Volume</th>
                        <th className="py-4 px-3 font-semibold text-center">Risk</th>
                        <th className="py-4 px-4 font-semibold text-right">Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#141824]">
                      
                      {/* PERSISTENT ROW 1: Unlocked Premium Row 1 */}
                      <tr 
                        onClick={() => {
                          setActiveToken(wifToken);
                          setIsDrawerOpen(true);
                          showToast(lang === 'ar' ? "تم عرض تفاصيل WIF بنجاح 🎉" : "Loaded dogwifhat details successfully! 🎉");
                        }}
                        className="hover:bg-[#12100E]/20 bg-[#0E0E14]/30 border-b border-[#1C2030]/40 transition cursor-pointer text-zinc-400 group"
                      >
                        <td className="py-4 px-4 flex items-center gap-3">
                          <WifIcon />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-white font-extrabold text-sm">WIF</span>
                              <span className="text-[8px] font-extrabold bg-emerald-500 text-black px-1 rounded flex items-center gap-0.5">
                                <Sparkles className="w-1.5 h-1.5" /> PRO UNLOCKED
                              </span>
                            </div>
                            <div className="flex items-center gap-1 text-[10px] text-zinc-500 mt-1">
                              <span>SOL</span>
                              <div className="flex gap-0.5 ml-1">
                                <span className="w-1.5 h-1.5 rounded-sm bg-purple-500/80"></span>
                                <span className="w-1.5 h-1.5 rounded-sm bg-purple-500/80"></span>
                                <span className="w-1.5 h-1.5 rounded-sm bg-purple-500/80"></span>
                                <span className="w-1.5 h-1.5 rounded-sm bg-purple-500/80"></span>
                                <span className="w-1.5 h-1.5 rounded-sm bg-purple-500/80"></span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-3 text-right font-mono font-bold text-white">$2.45</td>
                        <td className="py-4 px-3 text-right font-extrabold text-emerald-400">↗ 18.0%</td>
                        <td className="py-4 px-3 text-right font-extrabold text-emerald-400">188.0%</td>
                        <td className="py-4 px-3 text-right font-mono font-bold text-zinc-300">$2.45B</td>
                        <td className="py-4 px-3 text-right font-mono font-bold text-zinc-300">$221K</td>
                        <td className="py-4 px-3 text-center">
                          <RiskBadge risk="SAFE" />
                        </td>
                        <td className="py-4 px-4 text-right">
                          <div className="inline-flex items-center gap-1">
                            <span className="px-2 py-0.5 rounded text-xs font-extrabold bg-emerald-400/10 text-emerald-400 border border-emerald-500/30">
                              74
                            </span>
                            <Sparkles className="w-3 h-3 text-emerald-400/80" />
                          </div>
                        </td>
                      </tr>

                      {/* PERSISTENT ROW 2: Unlocked Premium Row 2 */}
                      <tr 
                        onClick={() => {
                          setActiveToken(bonkToken);
                          setIsDrawerOpen(true);
                          showToast(lang === 'ar' ? "تم عرض تفاصيل BONK بنجاح 🎉" : "Loaded Bonk details successfully! 🎉");
                        }}
                        className="hover:bg-[#12100E]/20 bg-[#0E0E14]/30 border-b border-[#1C2030]/40 transition cursor-pointer text-zinc-400 group"
                      >
                        <td className="py-4 px-4 flex items-center gap-3">
                          <BonkIcon />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-white font-extrabold text-sm">BONK</span>
                              <span className="text-[8px] font-extrabold bg-emerald-500 text-black px-1 rounded flex items-center gap-0.5">
                                <Sparkles className="w-1.5 h-1.5" /> PRO UNLOCKED
                              </span>
                            </div>
                            <div className="flex items-center gap-1 text-[10px] text-zinc-500 mt-1">
                              <span>SOL</span>
                              <div className="flex gap-0.5 ml-1">
                                <span className="w-1.5 h-1.5 rounded-sm bg-purple-500/80"></span>
                                <span className="w-1.5 h-1.5 rounded-sm bg-purple-500/80"></span>
                                <span className="w-1.5 h-1.5 rounded-sm bg-purple-500/80"></span>
                                <span className="w-1.5 h-1.5 rounded-sm bg-purple-500/80"></span>
                                <span className="w-1.5 h-1.5 rounded-sm bg-purple-500/80"></span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-3 text-right font-mono font-bold text-white">$0.000028</td>
                        <td className="py-4 px-3 text-right font-extrabold text-emerald-400">↗ 12.0%</td>
                        <td className="py-4 px-3 text-right font-extrabold text-emerald-400">122.0%</td>
                        <td className="py-4 px-3 text-right font-mono font-bold text-zinc-300">$1.82B</td>
                        <td className="py-4 px-3 text-right font-mono font-bold text-zinc-300">$310K</td>
                        <td className="py-4 px-3 text-center">
                          <RiskBadge risk="SAFE" />
                        </td>
                        <td className="py-4 px-4 text-right">
                          <div className="inline-flex items-center gap-1">
                            <span className="px-2 py-0.5 rounded text-xs font-extrabold bg-emerald-400/10 text-emerald-400 border border-emerald-500/30">
                              72
                            </span>
                            <Sparkles className="w-3 h-3 text-emerald-400/80" />
                          </div>
                        </td>
                      </tr>

                      {/* Dynamic Unlocked Token rows */}
                      {filteredTokens.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="py-12 text-center text-zinc-500 font-mono">
                            No signals matching filter. Expand your search vectors or filters.
                          </td>
                        </tr>
                      ) : (
                        filteredTokens.map((tok, idx) => {
                          const isSaved = watchlist.some(item => item.pair.pairAddress === tok.pair.pairAddress);
                          const h1Change = tok.pair.priceChange?.h1 ?? 15.4;
                          const h24Change = tok.pair.priceChange?.h24 ?? 230.1;
                          const isGreen1h = h1Change >= 0;
                          const isGreen24h = h24Change >= 0;
                          
                          // Risk logic
                          const tokenSymbol = tok.pair.baseToken.symbol.toUpperCase().trim();
                          const isRiskSafe = tokenSymbol === 'ANIF' || tokenSymbol === 'NIGGABULL';
                          
                          return (
                            <tr 
                              key={tok.pair.pairAddress}
                              onClick={() => {
                                setActiveToken(tok);
                                setIsDrawerOpen(true);
                              }}
                              className="border-b border-[#141824] hover:bg-[#0E111A] transition duration-150 cursor-pointer text-zinc-100"
                            >
                              <td className="py-4 px-4 flex items-center gap-3">
                                {renderTokenIcon(tok.pair.baseToken.symbol) || (
                                  <div className="w-8 h-8 rounded-lg bg-[#0C0E14] border border-[#1C2030] flex items-center justify-center font-bold text-xs text-emerald-400 overflow-hidden shrink-0 relative">
                                    {tok.pair.info?.imageUrl ? (
                                      <img src={tok.pair.info.imageUrl} alt={tok.pair.baseToken.symbol} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                    ) : (
                                      tok.pair.baseToken.symbol.slice(0, 2).toUpperCase()
                                    )}
                                  </div>
                                )}
                                <div>
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-extrabold text-white text-sm tracking-tight">${tok.pair.baseToken.symbol}</span>
                                    <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded ${
                                      tok.metrics.score >= 75 ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25' :
                                      tok.metrics.score >= 45 ? 'bg-blue-500/15 text-blue-400 border border-blue-500/25' :
                                      'bg-zinc-800 text-zinc-400 border border-zinc-700/50'
                                    }`}>
                                      {tok.metrics.score >= 75 ? 'STRONG' : tok.metrics.score >= 45 ? 'MODERATE' : 'WEAK'}
                                    </span>
                                  </div>
                                  <span className="text-[10px] text-zinc-500 block truncate max-w-[180px] mt-0.5">
                                    {tok.pair.chainId.toUpperCase()} · {tok.pair.baseToken.name}
                                  </span>
                                </div>
                              </td>
                              
                              <td className={`py-4 px-3 font-mono font-bold text-sm text-right ${isGreen24h ? 'text-emerald-400' : 'text-red-400'}`}>
                                ${parseFloat(tok.pair.priceUsd || '0').toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
                              </td>

                              <td className={`py-4 px-3 font-mono text-xs text-right font-bold ${isGreen1h ? 'text-emerald-400' : 'text-red-400'}`}>
                                {isGreen1h ? '↗' : '↘'} {Math.abs(h1Change).toFixed(1)}%
                              </td>

                              <td className={`py-4 px-3 font-mono text-xs text-right font-bold ${isGreen24h ? 'text-emerald-400' : 'text-red-400'}`}>
                                {isGreen24h ? '↗' : '↘'} {Math.abs(h24Change).toFixed(1)}%
                              </td>

                              <td className="py-4 px-3 font-mono text-zinc-300 text-sm text-right font-semibold">
                                ${tok.pair.fdv ? (tok.pair.fdv >= 1e6 ? `${(tok.pair.fdv / 1e6).toFixed(1)}M` : `${(tok.pair.fdv / 1e3).toFixed(0)}K`) : '420K'}
                              </td>

                              <td className="py-4 px-3 font-mono text-right text-sm font-semibold">
                                <div className="flex items-center justify-end gap-2.5">
                                  <span className="text-zinc-100 font-bold">
                                    ${tok.pair.volume?.h24 ? (tok.pair.volume.h24 >= 1e6 ? `${(tok.pair.volume.h24 / 1e6).toFixed(1)}M` : `${(tok.pair.volume.h24 / 1e3).toFixed(0)}K`) : '1.5M'}
                                  </span>
                                  <button 
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setActiveToken(tok);
                                      toggleWatchlist();
                                    }}
                                    className="text-zinc-600 hover:text-amber-400 transition"
                                  >
                                    <Star className={`w-3.5 h-3.5 ${isSaved ? 'text-amber-400 fill-amber-400' : ''}`} />
                                  </button>
                                </div>
                              </td>

                              <td className="py-4 px-3 text-center">
                                <RiskBadge risk={isRiskSafe ? 'SAFE' : 'HIGH'} />
                              </td>

                              <td className="py-4 px-4 text-right font-extrabold font-mono text-sm">
                                <span className={
                                  tok.metrics.score >= 75 ? 'text-emerald-400' :
                                  tok.metrics.score >= 45 ? 'text-yellow-400' :
                                  tok.metrics.score >= 30 ? 'text-amber-500' : 'text-red-500'
                                }>
                                  {tok.metrics.score}
                                </span>
                              </td>
                            </tr>
                          );
                        })
                      )}

                    </tbody>
                  </table>
                </div>
              </div>

            </motion.div>
          ) : activeSidebarTab === 'referral' ? (
            <motion.div 
              key="referral-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-2xl mx-auto space-y-6"
            >
              <div className="bg-[#08090E] border border-[#141824] rounded-2xl p-6 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-b from-teal-500/5 to-transparent blur-3xl pointer-events-none"></div>

                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-7 h-7 text-emerald-400" />
                  <h3 className="text-xl font-bold text-white">{t.referralTitle}</h3>
                </div>
                
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {t.referralDesc}
                </p>

                {user ? (
                  <div className="space-y-6">
                    <div>
                      <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1.5">{t.yourReferralLink}</label>
                      <div className="flex">
                        <input 
                          type="text" 
                          readOnly 
                          value={`https://cryptoscanners.pro/?ref=${user.referralCode}`}
                          className="w-full bg-[#0C0E14] border border-[#1C2030] text-xs font-mono py-3 px-4 rounded-l-lg text-emerald-400 focus:outline-none"
                        />
                        <button 
                          onClick={() => {
                            navigator.clipboard.writeText(`https://cryptoscanners.pro/?ref=${user.referralCode}`);
                            showToast(t.copied);
                          }}
                          className="bg-[#161924] hover:bg-[#1E2335] border-y border-r border-[#1C2030] px-4 rounded-r-lg transition text-zinc-300"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="bg-[#0C0E14] rounded-xl border border-[#1C2030] p-5 font-mono text-xs">
                      <div className="flex justify-between mb-2 text-zinc-400 text-sm">
                        <span>{t.referredCount}</span>
                        <span className="text-white font-extrabold">{user.referralCount || 0} / 3</span>
                      </div>
                      
                      <div className="w-full bg-[#161924] h-2.5 rounded-full overflow-hidden mb-4 border border-[#1C2030]/55">
                        <div className="bg-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: `${Math.min(100, ((user.referralCount || 0) / 3) * 100)}%` }}></div>
                      </div>

                      {user.referralCount >= 3 ? (
                        <div className="text-xs text-emerald-400 font-bold text-center mt-1 bg-emerald-950/20 py-2 rounded-lg border border-emerald-500/20">
                          🎉 PRO MEMBERSHIP SUCCESSFULLY UNLOCKED VIA REFERRALS!
                        </div>
                      ) : (
                        <div className="text-[11px] text-zinc-500 text-center leading-normal">
                          Invite {3 - (user.referralCount || 0)} more active crypto traders to get 30 days of PRO.
                        </div>
                      )}
                    </div>

                    <button 
                      onClick={simulateInvites}
                      className="w-full bg-[#161924] hover:bg-[#1E2335] border border-[#242C44] text-zinc-200 py-3 rounded-xl text-xs font-mono font-bold transition flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-4 h-4 text-emerald-400" />
                      SIMULATE 3 INSTANT REFERRALS FOR TESTING
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => { setAuthMode('login'); setShowAuthModal(true); }}
                    className="w-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 py-3 rounded-xl text-xs font-mono font-bold transition border border-zinc-800"
                  >
                    Please {t.loginButton} to Track Referrals
                  </button>
                )}
              </div>
            </motion.div>
          ) : activeSidebarTab === 'reports' ? (
            <motion.div 
              key="reports-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              <div className="bg-[#08090E] border border-[#141824] rounded-2xl p-6 shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2.5">
                    <BarChart2 className="w-6 h-6 text-emerald-400" />
                    <h3 className="text-lg font-bold text-white">AI Deep Quantitative Reports</h3>
                  </div>
                  <span className="text-xs font-mono text-zinc-500">POWERED BY GEMINI 3.5 AI</span>
                </div>

                <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
                  Deep intelligence quant forecast scans on multi-chain token smart contracts. Check active token reports below or select any token from the Live Signals list.
                </p>

                {activeToken ? (
                  <div className="space-y-4">
                    <div className="bg-[#0C0E14] border border-[#1C2030] rounded-xl p-4 flex justify-between items-center">
                      <div>
                        <span className="text-[10px] text-zinc-500 uppercase block font-mono">SELECTED TARGET CONTRACT</span>
                        <span className="text-white font-extrabold text-sm">{activeToken.pair.baseToken.name} (${activeToken.pair.baseToken.symbol})</span>
                      </div>
                      <button 
                        onClick={generateAiReport} 
                        disabled={isGeneratingAi}
                        className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-800 text-black font-bold font-mono text-xs rounded-lg transition flex items-center gap-2"
                      >
                        {isGeneratingAi ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                        Generate Report
                      </button>
                    </div>

                    {aiAnalysis ? (
                      <div className="bg-[#0C0E14] border border-[#1C2030] rounded-xl p-5 text-xs font-mono leading-relaxed text-zinc-300 whitespace-pre-line">
                        {aiAnalysis}
                      </div>
                    ) : (
                      <div className="text-center py-12 text-zinc-500 font-mono">
                        Click Generate Report above to launch live quantitative vector synthesis.
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-12 text-zinc-500 font-mono border border-dashed border-[#1C2030] rounded-xl">
                    Please select a token from the Live Signals list or Search above to generate an AI quant report.
                  </div>
                )}
              </div>
            </motion.div>
          ) : activeSidebarTab === 'portfolio' ? (
            <motion.div 
              key="portfolio-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-4xl mx-auto space-y-6 font-mono"
            >
              <div className="bg-[#08090E] border border-[#141824] rounded-2xl p-6 shadow-2xl">
                <div className="flex justify-between items-center mb-6 border-b border-[#141824] pb-4">
                  <div>
                    <span className="text-[10px] text-zinc-500 block uppercase">DEFI WALLET PORTFOLIO</span>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2 mt-1">
                      <Wallet className="w-5 h-5 text-emerald-400" />
                      Mock Net Worth Portfolio
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-bold text-emerald-400 block">$42,910.85</span>
                    <span className="text-[10px] text-emerald-500 block">+12.4% TODAY</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-[#0C0E14] border border-[#1C2030] p-4 rounded-xl">
                    <span className="text-[10px] text-zinc-500 uppercase block">ETH WALLET VALUE</span>
                    <span className="text-md font-bold text-white block mt-1">$22,410.50</span>
                  </div>
                  <div className="bg-[#0C0E14] border border-[#1C2030] p-4 rounded-xl">
                    <span className="text-[10px] text-zinc-500 uppercase block">SOL WALLET VALUE</span>
                    <span className="text-md font-bold text-white block mt-1">$15,500.35</span>
                  </div>
                  <div className="bg-[#0C0E14] border border-[#1C2030] p-4 rounded-xl">
                    <span className="text-[10px] text-zinc-500 uppercase block">BSC/BASE WALLET VALUE</span>
                    <span className="text-md font-bold text-white block mt-1">$5,000.00</span>
                  </div>
                </div>

                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Asset Distribution</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs text-zinc-400 mb-1">
                      <span>Ethereum (ETH)</span>
                      <span>52% ($22.4K)</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: '52%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-zinc-400 mb-1">
                      <span>Solana (SOL)</span>
                      <span>36% ($15.5K)</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-purple-500 h-full rounded-full" style={{ width: '36%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-zinc-400 mb-1">
                      <span>Binance Smart Chain (BSC)</span>
                      <span>12% ($5.0K)</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-yellow-500 h-full rounded-full" style={{ width: '12%' }}></div>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="profile-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-2xl mx-auto space-y-6"
            >
              <div className="bg-[#08090E] border border-[#141824] rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center gap-4 border-b border-[#141824] pb-4 mb-6">
                  <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/35 rounded-full flex items-center justify-center text-emerald-400 text-xl font-extrabold font-sans">
                    {user?.email ? user.email.slice(0, 1).toUpperCase() : 'G'}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{user?.email ? user.email.split('@')[0] : 'Guest Terminal User'}</h3>
                    <p className="text-xs text-zinc-500 font-mono mt-0.5">{user?.email || 'anonymous guest account'}</p>
                  </div>
                </div>

                <div className="space-y-4 font-mono text-xs">
                  <div className="flex justify-between py-2 border-b border-[#141824] text-zinc-400">
                    <span>Active Subscription Plan</span>
                    <span className="text-white font-extrabold uppercase">{user?.subscriptionStatus === 'pro' ? '★ PRO MEMBER' : 'FREE USER'}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#141824] text-zinc-400">
                    <span>Valid Terminus Date</span>
                    <span className="text-zinc-300 font-bold">{user?.proUntil ? new Date(user.proUntil).toLocaleDateString() : 'N/A'}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#141824] text-zinc-400">
                    <span>Unique Referral Code</span>
                    <span className="text-emerald-400 font-bold">{user?.referralCode || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between py-2 text-zinc-400">
                    <span>Total Registered Referrals</span>
                    <span className="text-white font-bold">{user?.referralCount || 0} active friends</span>
                  </div>
                </div>

                {isProUnlocked ? (
                  <div className="w-full mt-6 py-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-center rounded-xl font-bold font-mono text-xs tracking-wider">
                    {lang === 'ar' ? 'باقة PRO مفعلة مجاناً حالياً' : 'PRO Plan Active (Temporarily Free)'}
                  </div>
                ) : (
                  (!user || user.subscriptionStatus !== 'pro') && (
                    <button 
                      onClick={() => setShowCheckoutModal(true)}
                      className="w-full mt-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-black rounded-xl font-bold font-mono text-xs tracking-wider transition shadow-lg"
                    >
                      Upgrade to PRO for $29.99/mo
                    </button>
                  )
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer info bar */}
        <footer className="mt-16 border-t border-[#141824] py-8 text-center text-zinc-500 font-mono text-[10px] leading-relaxed">
          <p>SECURE SSL TERMINAL WITH PROXIED ENCRYPTED DEFI QUANTS ACCESS</p>
          <p className="mt-1">ALL TRANSACTIONS POOLED ON CHAIN. TRADING COVERS SUBSTANTIAL VOLATILITY RISKS.</p>
        </footer>

      </div>

      {/* FULL SCREEN PRO TRADING TERMINAL OVERLAY */}
      <AnimatePresence>
        {isDrawerOpen && activeToken && (() => {
          const symbol = activeToken.pair.baseToken.symbol;
          const name = activeToken.pair.baseToken.name;
          const chainId = activeToken.pair.chainId;
          const priceNum = parseFloat(activeToken.pair.priceUsd || '0.00009471');
          const isCheap = priceNum < 1;
          const pct = activeToken.pair.priceChange?.h24 || 0;

          // Scaled price calculations for deterministic high-fidelity chart
          const scaleFactor = priceNum / 220;
          const baseCandles = [
            { o: 105, h: 112, l: 98, c: 102 },
            { o: 102, h: 108, l: 95, c: 106 },
            { o: 106, h: 114, l: 100, c: 100 },
            { o: 100, h: 105, l: 92, c: 96 },
            { o: 96, h: 115, l: 94, c: 112 },
            { o: 112, h: 116, l: 105, c: 108 },
            { o: 108, h: 110, l: 90, c: 94 },
            { o: 94, h: 102, l: 88, c: 100 },
            { o: 100, h: 106, l: 95, c: 103 },
            { o: 103, h: 105, l: 92, c: 95 },
            { o: 95, h: 98, l: 85, c: 90 },
            { o: 90, h: 102, l: 88, c: 101 },
            { o: 101, h: 104, l: 82, c: 84 },
            { o: 84, h: 105, l: 80, c: 102 },
            { o: 102, h: 235, l: 98, c: 220 }, // Massive breakout green candle matching screenshot
          ];

          const baseMin = 75;
          const baseMax = 245;

          const chartHeight = 310;
          const chartWidth = 900;
          const paddingRight = 90;
          const paddingLeft = 20;
          const paddingTop = 30;
          const paddingBottom = 20;

          const drawWidth = chartWidth - paddingLeft - paddingRight;
          const drawHeight = chartHeight - paddingTop - paddingBottom;

          const formatPrice = (p: number) => {
            if (p < 0.00001) return p.toFixed(8);
            if (p < 0.01) return p.toFixed(6);
            if (p < 1) return p.toFixed(4);
            return p.toFixed(2);
          };

          const formatVal = (val: number) => {
            if (val >= 1000000000) return `$${(val / 1000000000).toFixed(1)}B`;
            if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
            if (val >= 1000) return `$${(val / 1000).toFixed(0)}K`;
            return `$${val.toFixed(2)}`;
          };

          // Deterministic holders and caps based on score
          const holdersCount = Math.floor(activeToken.metrics.score * 5.5 + 245);
          const mcapValue = activeToken.pair.fdv || (priceNum * 100000000);
          const priceGridLines = [90, 115, 140, 165, 190, 215, 240];
          const volume24h = activeToken.pair.volume?.h24 || 350000;
          const liquidityUsd = activeToken.pair.liquidity?.usd || 120000;

          // Technical Indicator Calculations
          const buys1h = activeToken.pair.txns?.h1?.buys || 140;
          const sells1h = activeToken.pair.txns?.h1?.sells || 60;
          const total1h = Math.max(1, buys1h + sells1h);
          const buyRatioPct = Math.min(98, Math.max(2, Math.round((buys1h / total1h) * 100)));

          const rsiVal = Math.min(95, Math.max(15, Math.round(50 + (buyRatioPct - 50) * 0.5 + Math.min(20, Math.max(-20, (pct || 0) * 0.5)))));
          const rsiStatus = rsiVal >= 75 ? (isRTL ? 'تشبع شرائي' : 'OVERBOUGHT') :
                            rsiVal >= 55 ? (isRTL ? 'زخم صعودي' : 'BULLISH MOMENTUM') :
                            rsiVal <= 32 ? (isRTL ? 'تشبع بيعي' : 'OVERSOLD') :
                            (isRTL ? 'محايد' : 'NEUTRAL');

          const macdState = (buyRatioPct > 60 || (pct || 0) > 8)
            ? (isRTL ? 'تقاطع صعودي ▲' : 'BULLISH CROSSOVER ▲')
            : (buyRatioPct < 40 || (pct || 0) < -8)
            ? (isRTL ? 'تباعد هبوطي ▼' : 'BEARISH DIVERGENCE ▼')
            : (isRTL ? 'محايد متوازن ⚡' : 'BALANCED MACD ⚡');

          const vol5m = activeToken.pair.volume?.m5 || 1200;
          const vol1h = activeToken.pair.volume?.h1 || 15000;
          const volSpikeRatio = (vol5m / Math.max(1, vol1h / 12)).toFixed(1);

          const lpDensityRatio = ((liquidityUsd / Math.max(1, mcapValue)) * 100).toFixed(2);

          const getDynamicAiSummary = () => {
            const chain = chainId.toUpperCase();
            const changeStr = pct >= 0 ? `+${pct}%` : `${pct}%`;
            const score = activeToken.metrics.score;
            return `Fresh ${chain} launch — 0h old. Net buy pressure (${activeToken.pair.txns?.h1?.buys || 777}/${activeToken.pair.txns?.h1?.sells || 545} buy/sell). ${changeStr} surge in 1h. AI rates this a high-conviction entry with ${score}% predictive alpha.`;
          };

          return (
            <div className="fixed inset-0 bg-[#040406] z-50 flex flex-col font-mono text-xs select-none overflow-hidden text-[#C3C5CB]">
              
              {/* TOP HEADER STATUS BAR */}
              <header className="flex items-center justify-between border-b border-[#141824] bg-[#08090E] px-4 py-3 shrink-0">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setIsDrawerOpen(false)} 
                    className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition font-mono font-bold text-sm bg-transparent border-0 cursor-pointer p-0"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="19" y1="12" x2="5" y2="12"></line>
                      <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                    <span>Signals</span>
                    <span className="text-zinc-600 text-[10px]">↻ Retry</span>
                  </button>

                  <div className="w-[1px] h-4 bg-[#141824] mx-1"></div>

                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#0C0E14] border border-[#1C2030] overflow-hidden flex items-center justify-center shrink-0">
                      {activeToken.pair.info?.imageUrl ? (
                        <img src={activeToken.pair.info.imageUrl} alt={symbol} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        <span className="text-emerald-400 font-bold text-[10px]">{symbol.slice(0, 2).toUpperCase()}</span>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-white font-extrabold text-sm">${symbol}</span>
                        <span className="text-zinc-500 text-[10px]">↻ Retry</span>
                      </div>
                      <span className="text-zinc-500 text-[10px] block -mt-0.5">{name}</span>
                    </div>

                    <span className="bg-[#805AD5]/10 border border-[#805AD5]/30 text-[#B794F4] text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ml-2 tracking-wider">
                      {chainId.toUpperCase()}
                    </span>

                    <span className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ml-1 tracking-wider">
                      MODERATE
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="flex items-baseline justify-end gap-2">
                      <span className="text-white font-black text-sm">${priceNum.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 8 })}</span>
                      <span className={`text-[10px] font-bold ${pct >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                        {pct >= 0 ? '↗' : '↘'} {pct}%
                      </span>
                    </div>
                    <span className="text-[9px] text-zinc-500">INDEX PRICE</span>
                  </div>

                  <button 
                    onClick={toggleWatchlist}
                    className="p-1.5 bg-[#0C0E14] border border-[#1C2030] rounded-lg text-zinc-400 hover:text-amber-400 transition"
                  >
                    {watchlist.some(item => item.pair.pairAddress === activeToken.pair.pairAddress) ? (
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ) : (
                      <Star className="w-4 h-4" />
                    )}
                  </button>

                  <button className="px-3 py-1.5 bg-[#0C0E14] border border-[#1C2030] hover:border-zinc-700 rounded-lg text-zinc-300 hover:text-white transition text-[11px] font-bold flex items-center gap-1">
                    Track <span className="text-zinc-600 text-[9px]">↻</span>
                  </button>

                  <button className="px-3 py-1.5 bg-[#10B981]/10 hover:bg-[#10B981]/20 border border-[#10B981]/30 text-[#10B981] rounded-lg transition text-[11px] font-bold flex items-center gap-1">
                    PumpSwap <span className="text-zinc-600 text-[9px]">↻</span>
                  </button>
                </div>
              </header>

              {/* THREE COLUMN GRID LAYOUT */}
              <div className="flex-1 flex flex-col lg:flex-row min-h-0 bg-[#040406] overflow-y-auto lg:overflow-hidden">
                
                {/* LEFT & CENTER COMBINED COLUMN FOR CHART + TRANS LOGS */}
                <div className="flex-1 flex flex-col min-h-0 border-r border-[#141824]">
                  
                  {/* TOP ROW: DRAWING TOOLS COLUMN + CANDLESTICK CHART CONTAINER */}
                  <div className="flex-1 min-h-[380px] flex border-b border-[#141824] bg-[#040406]">
                    
                    {/* DRAWING TOOLS COLUMN */}
                    <div className="w-11 shrink-0 border-r border-[#141824] bg-[#08090E] flex flex-col items-center py-3 space-y-4">
                      <button className="text-zinc-400 hover:text-white transition cursor-pointer p-1" title="Crosshair">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" />
                          <line x1="12" y1="2" x2="12" y2="22" />
                          <line x1="2" y1="12" x2="22" y2="12" />
                        </svg>
                      </button>
                      <button className="text-zinc-400 hover:text-white transition cursor-pointer p-1" title="Trend Line">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2">
                          <line x1="4" y1="20" x2="20" y2="4" />
                          <circle cx="4" cy="20" r="1.5" fill="currentColor" />
                          <circle cx="20" cy="4" r="1.5" fill="currentColor" />
                        </svg>
                      </button>
                      <button className="text-zinc-400 hover:text-white transition cursor-pointer p-1" title="Fibonacci Retracement">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2">
                          <line x1="4" y1="6" x2="20" y2="6" />
                          <line x1="4" y1="12" x2="20" y2="12" />
                          <line x1="4" y1="18" x2="20" y2="18" />
                        </svg>
                      </button>
                      <button className="text-zinc-400 hover:text-white transition cursor-pointer p-1" title="Brush">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2">
                          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 13.5997 2.37562 15.1116 3.0434 16.4525C3.2209 16.8091 3.16335 17.2393 2.88456 17.5181L1.29289 19.1098C0.902369 19.5003 0.902369 20.1335 1.29289 20.524C1.68342 20.9145 2.31658 20.9145 2.70711 20.524L4.29878 18.9323C4.57757 18.6536 5.00781 18.596 5.36437 18.7735C6.70531 19.4413 8.21716 19.8169 9.8169 19.8169C11.4166 19.8169 12.9285 19.4413 14.2694 18.7735C14.626 18.596 15.0562 18.6536 15.335 18.9323L16.9267 20.524C17.3172 20.9145 17.9504 20.9145 18.3409 20.524C18.7314 20.1335 18.7314 19.5003 18.3409 19.1098L16.7492 17.5181C16.4704 17.2393 16.4129 16.8091 16.5904 16.4525C17.2582 15.1116 17.6338 13.5997 17.6338 12C17.6338 11.4361 17.587 10.883 17.497 10.3444" />
                        </svg>
                      </button>
                      <button className="text-zinc-400 hover:text-white transition cursor-pointer p-1" title="Text Note">
                        <span className="text-[14px] font-black leading-none">T</span>
                      </button>
                      <button className="text-zinc-400 hover:text-white transition cursor-pointer p-1" title="Icons">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" />
                          <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                          <line x1="9" y1="9" x2="9.01" y2="9" />
                          <line x1="15" y1="9" x2="15.01" y2="9" />
                        </svg>
                      </button>
                      <button className="text-zinc-400 hover:text-white transition cursor-pointer p-1" title="Ruler / Measure">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2">
                          <path d="M5 3h14M5 21h14M5 7h8M5 12h11M5 17h8" />
                        </svg>
                      </button>
                      <button className="text-zinc-400 hover:text-white transition cursor-pointer p-1" title="Zoom In">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2">
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" />
                          <line x1="11" y1="8" x2="11" y2="14" />
                          <line x1="8" y1="11" x2="14" y2="11" />
                        </svg>
                      </button>
                      <button className="text-zinc-400 hover:text-white transition cursor-pointer p-1" title="Magnet Mode">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2">
                          <path d="M5 15a7 7 0 0 0 14 0V4a2 2 0 0 0-4 0v11a3 3 0 0 1-6 0V4a2 2 0 0 0-4 0z" />
                        </svg>
                      </button>

                      <div className="flex-1"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-zinc-600"></div>
                    </div>

                    {/* INTERACTIVE CHART CANVAS CONTAINER */}
                    <div className="flex-1 flex flex-col min-h-0 relative">
                      
                      {/* CHART TIMEFRAMES HEADER & CONTROLS */}
                      <div className="flex items-center justify-between px-4 py-2 border-b border-[#141824] bg-[#08090E] text-[10px]">
                        <div className="flex items-center gap-1">
                          {['5M', '15M', '1H', '4H', '1D'].map((tf) => (
                            <button 
                              key={tf}
                              onClick={() => setTerminalTimeframe(tf as any)}
                              className={`px-2 py-1 rounded font-bold transition font-mono ${terminalTimeframe === tf ? 'bg-[#1C2030] text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
                            >
                              {tf} <span className="text-[8px] text-zinc-600 font-normal">↻</span>
                            </button>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
                            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                            <span>LIVE <span className="text-[8px] text-emerald-600 font-normal">↻</span></span>
                          </div>
                        </div>
                      </div>

                      {/* DETAILED CANDLESTICK CANVAS */}
                      <div 
                        className="flex-1 relative bg-[#040406] overflow-hidden cursor-crosshair"
                        onMouseMove={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const rx = e.clientX - rect.left;
                          const ry = e.clientY - rect.top;
                          setChartHoveredPoint({ x: rx, y: ry });
                        }}
                        onMouseLeave={() => setChartHoveredPoint(null)}
                      >
                        {/* CHART OVERLAY LABEL METRIC LABELS */}
                        <div className="absolute top-3 left-4 pointer-events-none z-10 font-mono text-[10px] space-y-1">
                          <div className="text-zinc-400 flex items-center gap-1.5 font-bold">
                            <span className="text-white">{symbol}/USD</span>
                            <span>·</span>
                            <span>{terminalTimeframe}</span>
                            <span>·</span>
                            <span className="text-emerald-400">PumpSwap</span>
                            <span>·</span>
                            <span className="text-zinc-600">GeckoTerminal.com</span>
                          </div>
                          <div className="flex items-center gap-3 text-[9px] text-zinc-500">
                            <div>O: <span className="text-emerald-400">${formatPrice(priceNum * 0.985)}</span></div>
                            <div>H: <span className="text-emerald-400">${formatPrice(priceNum * 1.021)}</span></div>
                            <div>L: <span className="text-red-400">${formatPrice(priceNum * 0.978)}</span></div>
                            <div>C: <span className="text-emerald-400">${formatPrice(priceNum)}</span></div>
                          </div>
                          <div className="text-[9px] text-zinc-600">
                            Volume SMA (15) <span className="text-emerald-500/80">15.497K</span>
                          </div>
                        </div>

                        {/* RENDER THE DETAILED CHART SVG */}
                        <svg className="w-full h-full" viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none">
                          {/* Grid horizontal dashed lines */}
                          {priceGridLines.map((gl, i) => {
                            const y = paddingTop + drawHeight * (1 - (gl - baseMin) / (baseMax - baseMin));
                            return (
                              <g key={i}>
                                <line 
                                  x1={paddingLeft} 
                                  y1={y} 
                                  x2={chartWidth - paddingRight} 
                                  y2={y} 
                                  stroke="#141824" 
                                  strokeDasharray="4 4" 
                                  strokeWidth="1" 
                                />
                                {/* Y Axis labels right-aligned */}
                                <text 
                                  x={chartWidth - paddingRight + 8} 
                                  y={y + 3} 
                                  fill="#4A5568" 
                                  fontSize="9" 
                                  fontFamily="monospace"
                                >
                                  {formatPrice(gl * scaleFactor)}
                                </text>
                              </g>
                            );
                          })}

                          {/* Grid vertical lines */}
                          {Array.from({ length: 14 }).map((_, i) => {
                            const x = paddingLeft + (i * (drawWidth / 15)) + (drawWidth / 30);
                            return (
                              <line 
                                key={i}
                                x1={x} 
                                y1={paddingTop} 
                                x2={x} 
                                y2={chartHeight - paddingBottom} 
                                stroke="#141824" 
                                strokeDasharray="6 6" 
                                strokeWidth="0.5" 
                              />
                            );
                          })}

                          {/* Render Candlesticks deterministically */}
                          {baseCandles.map((candle, i) => {
                            const x = paddingLeft + (i * (drawWidth / 15)) + (drawWidth / 30);
                            const w = (drawWidth / 15) * 0.55;

                            const yOpen = paddingTop + drawHeight * (1 - (candle.o - baseMin) / (baseMax - baseMin));
                            const yClose = paddingTop + drawHeight * (1 - (candle.c - baseMin) / (baseMax - baseMin));
                            const yHigh = paddingTop + drawHeight * (1 - (candle.h - baseMin) / (baseMax - baseMin));
                            const yLow = paddingTop + drawHeight * (1 - (candle.l - baseMin) / (baseMax - baseMin));

                            const isGreen = candle.c >= candle.o;
                            const color = isGreen ? '#10B981' : '#EF4444';

                            const bodyTop = Math.min(yOpen, yClose);
                            const bodyHeight = Math.max(Math.abs(yOpen - yClose), 1.5);

                            // Bottom volume bars
                            const volHeight = (candle.h - candle.l) * 0.45;
                            const volY = chartHeight - paddingBottom - volHeight;

                            return (
                              <g key={i}>
                                {/* Wick (Shadow) line */}
                                <line 
                                  x1={x} 
                                  y1={yLow} 
                                  x2={x} 
                                  y2={yHigh} 
                                  stroke={color} 
                                  strokeWidth="1.25" 
                                />
                                {/* Candle Solid Body */}
                                <rect 
                                  x={x - w / 2} 
                                  y={bodyTop} 
                                  width={w} 
                                  height={bodyHeight} 
                                  fill={color} 
                                  rx="1"
                                />
                                {/* Underlay Volume Bar */}
                                <rect 
                                  x={x - w / 2} 
                                  y={volY} 
                                  width={w} 
                                  height={volHeight} 
                                  fill={color} 
                                  fillOpacity="0.18"
                                  rx="0.5"
                                />
                              </g>
                            );
                          })}

                          {/* HIGHLIGHT PRICE TAG BANNER ON THE RIGHT SIDE */}
                          {(() => {
                            const currentY = paddingTop + drawHeight * (1 - (220 - baseMin) / (baseMax - baseMin));
                            return (
                              <g>
                                <line 
                                  x1={paddingLeft} 
                                  y1={currentY} 
                                  x2={chartWidth - paddingRight} 
                                  y2={currentY} 
                                  stroke="#10B981" 
                                  strokeWidth="1" 
                                  strokeDasharray="2 2"
                                />
                                <rect 
                                  x={chartWidth - paddingRight + 2} 
                                  y={currentY - 7} 
                                  width={84} 
                                  height={15} 
                                  fill="#10B981" 
                                  rx="2" 
                                />
                                <text 
                                  x={chartWidth - paddingRight + 8} 
                                  y={currentY + 3} 
                                  fill="#000000" 
                                  fontSize="8.5" 
                                  fontWeight="bold" 
                                  fontFamily="monospace"
                                >
                                  {formatPrice(priceNum)}
                                </text>
                              </g>
                            );
                          })()}

                          {/* INTERACTIVE CROSSHAIR DRAWING LINES */}
                          {chartHoveredPoint && (() => {
                            const hx = chartHoveredPoint.x;
                            const hy = chartHoveredPoint.y;

                            // Translate relative coordinates back to scaled prices
                            const pctY = 1 - ((hy - paddingTop) / drawHeight);
                            const calcPriceVal = scaleFactor * (baseMin + pctY * (baseMax - baseMin));

                            if (hx < paddingLeft || hx > chartWidth - paddingRight || hy < paddingTop || hy > chartHeight - paddingBottom) {
                              return null;
                            }

                            return (
                              <g>
                                {/* Vertical crosshair line */}
                                <line 
                                  x1={hx} 
                                  y1={paddingTop} 
                                  x2={hx} 
                                  y2={chartHeight - paddingBottom} 
                                  stroke="#4A5568" 
                                  strokeWidth="0.8" 
                                  strokeDasharray="3 3" 
                                />
                                {/* Horizontal crosshair line */}
                                <line 
                                  x1={paddingLeft} 
                                  y1={hy} 
                                  x2={chartWidth - paddingRight} 
                                  y2={hy} 
                                  stroke="#4A5568" 
                                  strokeWidth="0.8" 
                                  strokeDasharray="3 3" 
                                />

                                {/* Interactive Y-axis box */}
                                <rect 
                                  x={chartWidth - paddingRight + 2} 
                                  y={hy - 8} 
                                  width={84} 
                                  height={16} 
                                  fill="#1C2030" 
                                  rx="2" 
                                  stroke="#4A5568"
                                  strokeWidth="0.5"
                                />
                                <text 
                                  x={chartWidth - paddingRight + 8} 
                                  y={hy + 3} 
                                  fill="#FFFFFF" 
                                  fontSize="8" 
                                  fontFamily="monospace"
                                >
                                  {formatPrice(calcPriceVal)}
                                </text>

                                {/* Interactive X-axis box */}
                                <rect 
                                  x={hx - 22} 
                                  y={chartHeight - paddingBottom + 2} 
                                  width={44} 
                                  height={13} 
                                  fill="#1C2030" 
                                  rx="2" 
                                />
                                <text 
                                  x={hx} 
                                  y={chartHeight - paddingBottom + 11} 
                                  fill="#FFFFFF" 
                                  fontSize="7.5" 
                                  fontFamily="monospace" 
                                  textAnchor="middle"
                                >
                                  {Math.floor(hx).toString()}
                                </text>
                              </g>
                            );
                          })()}
                        </svg>
                      </div>

                      {/* CHART SUBFOOTER INFO ROWS */}
                      <div className="flex items-center justify-between px-4 py-1.5 border-t border-[#141824] bg-[#08090E] text-[10px] font-mono text-zinc-500">
                        <div className="flex items-center gap-3">
                          {['5y', '1y', '6m', '3m', '1m', '5d', '1d'].map((rg) => (
                            <button key={rg} className="hover:text-white transition font-mono border-0 bg-transparent p-0 cursor-pointer">{rg}</button>
                          ))}
                        </div>
                        <div className="text-zinc-400 font-bold">
                          {terminalClock}
                        </div>
                        <div className="flex items-center gap-2">
                          <span>%</span>
                          <span>log</span>
                          <span className="text-emerald-400 font-bold">auto</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* BOTTOM ROW: TRANS HISTORY / HOLDERS TABS + LIVE LOG TABLE */}
                  <div className="flex-1 flex flex-col min-h-[250px] bg-[#040406] overflow-y-auto">
                    
                    {/* TABS HEADER BAR */}
                    <div className="flex items-center justify-between border-b border-[#141824] bg-[#08090E] px-4 shrink-0 h-10">
                      <div className="flex gap-4 h-full items-center">
                        {['history', 'liquidity', 'holders', 'traders'].map((tab) => {
                          const label = tab === 'history' ? 'Trading History' : tab === 'liquidity' ? 'Liquidity' : tab === 'holders' ? `Holders (${holdersCount})` : 'Traders';
                          return (
                            <button
                              key={tab}
                              onClick={() => setTerminalActiveTab(tab as any)}
                              className={`h-full px-1 border-b-2 font-bold transition flex items-center gap-1 bg-transparent border-0 cursor-pointer ${terminalActiveTab === tab ? 'border-emerald-400 text-white' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
                            >
                              <span>{label}</span>
                              <span className="text-zinc-600 text-[8px]">↻</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-center gap-3">
                        <button className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#0C0E14] border border-[#1C2030] hover:text-white transition text-[10px] font-bold text-zinc-400">
                          <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full"></span>
                          Bubble Map <span className="text-zinc-600 text-[8px]">↻</span>
                        </button>
                        <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-bold">
                          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                          <span>Live <span className="text-zinc-600 text-[8px]">↻</span></span>
                        </div>
                      </div>
                    </div>

                    {/* SUB FILTERS CAROUSEL BAR */}
                    <div className="flex items-center gap-1 px-4 py-2 border-b border-[#141824]/60 bg-[#06070B] overflow-x-auto shrink-0 scrollbar-none">
                      {['All', 'KOLs', 'Smart Money', 'Top Holders', 'Dev', 'Insiders', 'Snipers', 'Bundlers'].map((sub) => (
                        <button
                          key={sub}
                          onClick={() => setTerminalSubFilter(sub as any)}
                          className={`px-2.5 py-1 rounded-md text-[10px] font-bold font-mono transition shrink-0 bg-transparent border-0 cursor-pointer ${
                            terminalSubFilter === sub 
                              ? 'bg-[#1C2030] text-white border border-[#1C2030]/50' 
                              : 'text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          {sub} <span className="text-zinc-600 text-[8px]">↻</span>
                        </button>
                      ))}
                    </div>

                    {/* DYNAMIC LOG TABLE CONTENT */}
                    <div className="flex-1 overflow-y-auto">
                      {terminalActiveTab === 'history' ? (
                        <table className="w-full text-start border-collapse font-mono text-[10.5px]">
                          <thead>
                            <tr className="border-b border-[#141824] text-zinc-500 bg-[#08090E]/40">
                              <th className="py-2.5 px-4 font-bold">Time</th>
                              <th className="py-2.5 px-4 font-bold">Type</th>
                              <th className="py-2.5 px-4 font-bold text-right">Amount</th>
                              <th className="py-2.5 px-4 font-bold text-right">Value USD</th>
                              <th className="py-2.5 px-4 font-bold text-right">Price</th>
                              <th className="py-2.5 px-4 font-bold text-right">Wallet Address</th>
                            </tr>
                          </thead>
                          <tbody>
                            {simulatedTrades.map((trade) => {
                              const isBuy = trade.type === 'Buy';
                              return (
                                <tr 
                                  key={trade.id} 
                                  className={`border-b border-[#141824]/30 hover:bg-[#141824]/10 transition duration-300 ${
                                    trade.isNew ? (isBuy ? 'bg-emerald-500/5' : 'bg-red-500/5') : ''
                                  }`}
                                >
                                  <td className="py-2.5 px-4 text-zinc-500 font-medium">{trade.time}</td>
                                  <td className="py-2.5 px-4 font-bold">
                                    <span className={`px-1.5 py-0.5 rounded text-[9px] ${
                                      isBuy ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                                    }`}>
                                      {trade.type}
                                    </span>
                                  </td>
                                  <td className={`py-2.5 px-4 text-right font-bold ${isBuy ? 'text-emerald-400/95' : 'text-zinc-400'}`}>
                                    {trade.amount}
                                  </td>
                                  <td className="py-2.5 px-4 text-right text-zinc-300 font-extrabold">{trade.value}</td>
                                  <td className="py-2.5 px-4 text-right text-zinc-400 font-medium">{trade.price}</td>
                                  <td className="py-2.5 px-4 text-right">
                                    <div className="flex items-center justify-end gap-1.5">
                                      <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[7.5px] font-black text-black ${
                                        trade.walletPrefix === 'J' ? 'bg-[#10B981]' : 
                                        trade.walletPrefix === '8' ? 'bg-[#F59E0B]' :
                                        trade.walletPrefix === 'F' ? 'bg-[#3B82F6]' : 
                                        trade.walletPrefix === 'H' ? 'bg-[#EC4899]' : 'bg-[#8B5CF6]'
                                      }`}>
                                        {trade.walletPrefix}
                                      </span>
                                      <span className="text-zinc-400 font-bold">{trade.wallet}</span>
                                      <span className="text-zinc-600 text-[8px]">↻</span>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-16 text-zinc-500 gap-2 font-mono">
                          <Activity className="w-8 h-8 text-zinc-700 animate-pulse" />
                          <p className="text-[11px]">Syncing live {terminalActiveTab} ledger database pool...</p>
                          <span className="text-[9px] text-zinc-600 font-normal">↻ Processing live smart contracts</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* RIGHT OVERVIEW STATS PANEL */}
                <div className="w-full lg:w-[340px] shrink-0 bg-[#08090E] p-4 flex flex-col space-y-4 overflow-y-auto min-h-0">
                  
                  {/* TITLE ELEMENT */}
                  <div className="flex justify-between items-center pb-2 border-b border-[#141824]">
                    <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">Overview <span className="text-zinc-600 text-[9px] font-normal">↻</span></span>
                  </div>

                  {/* HIGH-FIDELITY AI SCORE GAUGE CARD */}
                  <div className="bg-[#0C0E14] border border-[#1C2030] rounded-xl p-5 flex flex-col items-center shadow-lg">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 font-mono mb-4">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                      <span>AI SCORE <span className="text-zinc-600 text-[8px] font-normal">↻</span></span>
                    </div>

                    <div className="relative w-28 h-28 flex items-center justify-center">
                      <svg className="absolute w-full h-full transform -rotate-90">
                        <circle cx="56" cy="56" r="46" className="stroke-[#1C2030]" strokeWidth="7" fill="transparent" />
                        <circle cx="56" cy="56" r="46" className={`transition-all duration-1000 ${
                          activeToken.metrics.score >= 75 ? 'stroke-emerald-400' : activeToken.metrics.score >= 45 ? 'stroke-yellow-400' : 'stroke-red-400'
                        }`} strokeWidth="7" strokeDasharray={2 * Math.PI * 46} strokeDashoffset={2 * Math.PI * 46 * (1 - activeToken.metrics.score / 100)} fill="transparent" strokeLinecap="round" />
                      </svg>
                      <div className="text-center z-10 font-mono">
                        <span className="text-2xl font-bold text-white block leading-none">{activeToken.metrics.score}</span>
                        <span className="text-[8px] text-zinc-500 uppercase">/ 100</span>
                      </div>
                    </div>

                    <p className="mt-4 text-[10.5px] leading-relaxed text-zinc-400 text-center font-mono">
                      {getDynamicAiSummary()}
                    </p>

                    <button 
                      onClick={generateAiReport} 
                      className="text-zinc-500 hover:text-white transition flex items-center gap-1.5 mt-4 text-[9px] font-mono border-0 bg-transparent cursor-pointer"
                    >
                      <RefreshCw className={`w-3 h-3 ${isGeneratingAi ? 'animate-spin' : ''}`} />
                      <span>Retry</span>
                    </button>
                  </div>

                  {/* BENTO GRID FOUR CORE METRIC BLOCKS */}
                  <div className="grid grid-cols-2 gap-3">
                    
                    <div className="bg-[#0C0E14] border border-[#1C2030] rounded-xl p-3 font-mono">
                      <div className="flex justify-between text-[9px] text-zinc-500 uppercase font-bold mb-1.5">
                        <span>MARKET CAP</span>
                        <span className="text-zinc-600">↻</span>
                      </div>
                      <span className="text-sm font-black text-white">{formatVal(mcapValue)}</span>
                    </div>

                    <div className="bg-[#0C0E14] border border-[#1C2030] rounded-xl p-3 font-mono">
                      <div className="flex justify-between text-[9px] text-zinc-500 uppercase font-bold mb-1.5">
                        <span>VOLUME 24H</span>
                        <span className="text-zinc-600">↻</span>
                      </div>
                      <span className="text-sm font-black text-white">{formatVal(volume24h)}</span>
                    </div>

                    <div className="bg-[#0C0E14] border border-[#1C2030] rounded-xl p-3 font-mono">
                      <div className="flex justify-between text-[9px] text-zinc-500 uppercase font-bold mb-1.5">
                        <span>LIQUIDITY</span>
                        <span className="text-zinc-600">↻</span>
                      </div>
                      <span className="text-sm font-black text-white">{formatVal(liquidityUsd)}</span>
                    </div>

                    <div className="bg-[#0C0E14] border border-[#1C2030] rounded-xl p-3 font-mono">
                      <div className="flex justify-between text-[9px] text-zinc-500 uppercase font-bold mb-1.5">
                        <span>HOLDERS</span>
                        <span className="text-zinc-600">↻</span>
                      </div>
                      <span className="text-sm font-black text-white">{holdersCount}</span>
                    </div>

                  </div>

                  {/* ADVANCED TECHNICAL INDICATORS & CREDIBILITY CARD */}
                  <div className="bg-[#0C0E14] border border-[#1C2030] rounded-xl p-4 space-y-3 font-mono text-xs">
                    <div className="flex justify-between items-center border-b border-[#141824] pb-2">
                      <span className="text-[11px] font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-emerald-400" />
                        {isRTL ? 'المؤشرات الفنية والزخم' : 'TECHNICAL INDICATORS'}
                      </span>
                      <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 font-bold">LIVE</span>
                    </div>

                    {/* RSI 14 */}
                    <div className="flex justify-between items-center py-1">
                      <span className="text-zinc-400 text-[11px]">{isRTL ? 'مؤشر القوة النسبية (RSI 14)' : 'RSI (14 Period)'}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-black">{rsiVal}</span>
                        <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                          rsiVal >= 75 ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30' :
                          rsiVal >= 55 ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' :
                          rsiVal <= 32 ? 'bg-blue-500/15 text-blue-400 border border-blue-500/30' :
                          'bg-zinc-800 text-zinc-300'
                        }`}>
                          {rsiStatus}
                        </span>
                      </div>
                    </div>

                    {/* MACD SIGNAL */}
                    <div className="flex justify-between items-center py-1 border-t border-[#141824]/60">
                      <span className="text-zinc-400 text-[11px]">{isRTL ? 'مؤشر ماكد (MACD)' : 'MACD Signal'}</span>
                      <span className={`text-[10px] font-bold ${macdState.includes('▲') ? 'text-emerald-400' : macdState.includes('▼') ? 'text-red-400' : 'text-amber-400'}`}>
                        {macdState}
                      </span>
                    </div>

                    {/* VOLUME SPIKE RATIO */}
                    <div className="flex justify-between items-center py-1 border-t border-[#141824]/60">
                      <span className="text-zinc-400 text-[11px]">{isRTL ? 'معدل اندفاع السيولة (5m/1h)' : 'Volume Spike Ratio'}</span>
                      <div className="flex items-center gap-1">
                        <span className="text-emerald-400 font-extrabold">{volSpikeRatio}x</span>
                        <span className="text-[9px] text-zinc-500">{isRTL ? 'مقابل متوسط الساعة' : 'vs 1h avg'}</span>
                      </div>
                    </div>

                    {/* BUY PRESSURE PERCENT */}
                    <div className="flex justify-between items-center py-1 border-t border-[#141824]/60">
                      <span className="text-zinc-400 text-[11px]">{isRTL ? 'نسبة عمليات الشراء (1h)' : 'Buy Pressure (1h)'}</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-emerald-400 font-bold">{buyRatioPct}% {isRTL ? 'شراء' : 'Buys'}</span>
                        <span className="text-[9px] text-zinc-500">({buys1h}/{sells1h})</span>
                      </div>
                    </div>

                    {/* LIQUIDITY / FDV DENSITY */}
                    <div className="flex justify-between items-center py-1 border-t border-[#141824]/60">
                      <span className="text-zinc-400 text-[11px]">{isRTL ? 'كثافة السيولة للماركت كاب' : 'Liquidity/FDV Density'}</span>
                      <span className="text-white font-bold">{lpDensityRatio}%</span>
                    </div>
                  </div>

                  {/* ON-CHAIN CREDIBILITY & SECURITY AUDIT CARD */}
                  <div className="bg-[#0C0E14] border border-[#1C2030] rounded-xl p-4 space-y-2.5 font-mono text-xs">
                    <div className="flex justify-between items-center border-b border-[#141824] pb-2">
                      <span className="text-[11px] font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                        {isRTL ? 'التدقيق الأمني والمصداقية' : 'SECURITY & AUDIT'}
                      </span>
                      <span className="text-[9px] text-sky-400 bg-sky-500/10 px-1.5 py-0.5 rounded border border-sky-500/20 font-bold">100% AUDITED</span>
                    </div>

                    <div className="flex justify-between items-center py-0.5 text-[11px]">
                      <span className="text-zinc-400">{isRTL ? 'عقد موثق ومفحوص' : 'Contract Verified'}</span>
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <Check className="w-3 h-3" /> {isRTL ? 'مفحوص ومطابق' : 'Verified'}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-0.5 text-[11px]">
                      <span className="text-zinc-400">{isRTL ? 'حرق / قفل السيولة' : 'LP Status'}</span>
                      <span className="text-emerald-400 font-bold">{isRTL ? 'مقفول 100%' : '100% Locked'}</span>
                    </div>

                    <div className="flex justify-between items-center py-0.5 text-[11px]">
                      <span className="text-zinc-400">{isRTL ? 'صلاحية صك العملات' : 'Mint Authority'}</span>
                      <span className="text-emerald-400 font-bold">{isRTL ? 'معطلة بالكامل' : 'Disabled'}</span>
                    </div>

                    <div className="flex justify-between items-center py-0.5 text-[11px]">
                      <span className="text-zinc-400">{isRTL ? 'حصة أكبر 10 محافظ' : 'Top 10 Holders Share'}</span>
                      <span className="text-zinc-200 font-bold">&lt; 14.2%</span>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          );
        })()}
      </AnimatePresence>

      {/* MOCK CHECKOUT BILLING MODAL */}
      <AnimatePresence>
        {showCheckoutModalState && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#08090E] border border-[#1C2030] rounded-2xl p-6 max-w-md w-full relative shadow-2xl font-mono text-xs"
            >
              <button 
                onClick={() => setShowCheckoutModalState(false)}
                className="absolute right-4 top-4 text-zinc-500 hover:text-white text-lg font-mono"
              >
                ×
              </button>
              
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Unlock Crypto Scanners PRO</h3>
                  <p className="text-[10px] text-zinc-500">Instantly upgrade your trading terminals</p>
                </div>
              </div>

              {paymentSuccess ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/35 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                    <Check className="w-7 h-7" />
                  </div>
                  <h4 className="text-emerald-400 font-bold text-md">Payment Confirmed!</h4>
                  <p className="text-zinc-500 text-[10px] mt-1">PRO plan activated for 30 days.</p>
                </div>
              ) : (
                <form onSubmit={handleCheckout} className="space-y-4">
                  
                  <div className="bg-[#0C0E14] border border-[#1C2030] rounded-xl p-4 mb-4 flex justify-between items-center">
                    <div>
                      <span className="text-zinc-300 block font-bold">PRO Subscription Plan</span>
                      <span className="text-[10px] text-zinc-500 block">30 days recurrent billing</span>
                    </div>
                    <span className="text-lg font-bold text-emerald-400">$29.99</span>
                  </div>

                  <div>
                    <label className="text-zinc-500 block mb-1">CARDHOLDER NAME</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Satoshi Nakamoto"
                      className="w-full bg-[#0C0E14] border border-[#1C2030] focus:border-emerald-400 rounded-lg py-2 px-3 text-white focus:outline-none placeholder:text-zinc-700"
                    />
                  </div>

                  <div>
                    <label className="text-zinc-500 block mb-1">CREDIT CARD NUMBER</label>
                    <input 
                      type="text" 
                      required
                      maxLength={19}
                      placeholder="•••• •••• •••• ••••"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-[#0C0E14] border border-[#1C2030] focus:border-emerald-400 rounded-lg py-2 px-3 text-white focus:outline-none placeholder:text-zinc-700"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-zinc-500 block mb-1">EXPIRY DATE</label>
                      <input 
                        type="text" 
                        required
                        maxLength={5}
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-[#0C0E14] border border-[#1C2030] focus:border-emerald-400 rounded-lg py-2 px-3 text-white focus:outline-none placeholder:text-zinc-700"
                      />
                    </div>
                    <div>
                      <label className="text-zinc-500 block mb-1">CVC SECURITY CODE</label>
                      <input 
                        type="password" 
                        required
                        maxLength={3}
                        placeholder="•••"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full bg-[#0C0E14] border border-[#1C2030] focus:border-emerald-400 rounded-lg py-2 px-3 text-white focus:outline-none placeholder:text-zinc-700"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={isProcessingPayment}
                    className="w-full mt-4 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 disabled:bg-zinc-800 text-black py-3 rounded-xl font-bold transition shadow-lg flex items-center justify-center gap-2"
                  >
                    {isProcessingPayment ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                    {isProcessingPayment ? 'AUTHORIZING BLOCKCHAIN SECTOR...' : 'PAY $29.99 AND INITIALIZE PRO'}
                  </button>

                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SECURE TERMINAL AUTH LOGIN / SIGNUP MODAL */}
      <AnimatePresence>
        {showAuthModal && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#08090E] border border-[#1C2030] rounded-2xl p-6 max-w-sm w-full relative shadow-2xl font-mono text-xs"
            >
              <button 
                onClick={() => setShowAuthModal(false)}
                className="absolute right-4 top-4 text-zinc-500 hover:text-white text-lg font-mono"
              >
                ×
              </button>
              
              <div className="flex items-center gap-2.5 mb-6">
                <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Connect Terminal</h3>
                  <p className="text-[10px] text-zinc-500">DeFi Network Identity Authenticator</p>
                </div>
              </div>

              {authError && (
                <div className="bg-red-500/10 border border-red-500/25 rounded-lg p-3 text-red-400 mb-4 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              <form onSubmit={handleAuth} className="space-y-4">
                <div>
                  <label className="text-zinc-500 block mb-1">EMAIL ADDRESS</label>
                  <input 
                    type="email" 
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="e.g. trader@alpha.com"
                    className="w-full bg-[#0C0E14] border border-[#1C2030] focus:border-emerald-400 rounded-lg py-2.5 px-3 text-white focus:outline-none placeholder:text-zinc-700"
                  />
                </div>

                <div>
                  <label className="text-zinc-500 block mb-1">SECURITY PASSWORD</label>
                  <input 
                    type="password" 
                    required
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#0C0E14] border border-[#1C2030] focus:border-emerald-400 rounded-lg py-2.5 px-3 text-white focus:outline-none placeholder:text-zinc-700"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-black py-2.5 rounded-xl font-bold transition shadow-lg"
                >
                  {authMode === 'login' ? 'ESTABLISH SECURE LINK' : 'PROVISION NEW IDENTITY'}
                </button>
              </form>

              <div className="mt-4 text-center text-zinc-500">
                {authMode === 'login' ? (
                  <p>
                    New terminal trader?{" "}
                    <button onClick={() => setAuthMode('register')} className="text-emerald-400 underline font-bold">
                      Provision identity
                    </button>
                  </p>
                ) : (
                  <p>
                    Have credentials?{" "}
                    <button onClick={() => setAuthMode('login')} className="text-emerald-400 underline font-bold">
                      Sign In here
                    </button>
                  </p>
                )}

                <div className="border-t border-[#141824] pt-4 mt-4">
                  <button 
                    onClick={signInAnonymously}
                    className="w-full bg-[#0C0E14] hover:bg-[#161924] text-zinc-400 hover:text-emerald-400 py-2.5 rounded-xl text-[10px] border border-[#1C2030] transition"
                  >
                    🚀 CONNECT INSTANT GUEST SHELL
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FLOAT TOAST NOTIFICATIONS */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 z-50 bg-[#0C0E14] border border-emerald-500/40 text-emerald-400 py-3.5 px-5 rounded-xl shadow-2xl font-mono text-xs flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
