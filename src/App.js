import React, { useState, useMemo, useEffect, createContext, useContext, useCallback } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import Dexie from 'dexie';

// --- Icon Components ---
const UsersIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
);

const SunIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
);

const MoonIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
);

const SmileIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line>
    </svg>
);

const EagleIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14c-1.38 0-2.5-1.12-2.5-2.5h-2c0 2.76 2.24 5 5 5s5-2.24 5-5h-2c0 1.38-1.12 2.5-2.5 2.5zm1.5-4h-3V5h3v7z"/>
    </svg>
);

const CalculatorIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect><line x1="8" y1="8" x2="16" y2="8"></line><line x1="8" y1="12" x2="16" y2="12"></line><line x1="8" y1="16" x2="16" y2="16"></line>
    </svg>
);

const ChartIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20V10"></path><path d="M18 20V4"></path><path d="M6 20v-4"></path>
    </svg>
);

const InfoIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>
    </svg>
);

const HomeIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
);

const TrashIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
);

const XIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

// --- Database ---
const db = new Dexie('KuryenteCalcDB');
db.version(1).stores({
  profiles: '++id, name',
  rooms: '++id, profileId, name, appliances',
  readings: '++id, profileId, date, kwh',
  footprintHistory: '++id, profileId, month, kwh, footprint',
  appSettings: '[profileId+key], value',
});
const DBContext = createContext(db);
const useDB = () => useContext(DBContext);

// --- Data ---
const REGION_FACTORS = {
  luzon: { name: "Luzon", factor: 0.47, averageKwh: 248 },
  visayas: { name: "Visayas", factor: 0.65, averageKwh: 248 },
  mindanao: { name: "Mindanao", factor: 0.75, averageKwh: 248 },
};

const HISTORICAL_RATES = {
  luzon: [
    { month: "Jan", year: 2023, rate: 10.12 },
    { month: "Feb", year: 2023, rate: 10.34 },
    { month: "Mar", year: 2023, rate: 10.65 },
    { month: "Apr", year: 2023, rate: 10.89 },
    { month: "May", year: 2023, rate: 11.02 },
    { month: "Jun", year: 2023, rate: 11.23 },
    { month: "Jul", year: 2023, rate: 11.56 },
    { month: "Aug", year: 2023, rate: 11.78 },
    { month: "Sep", year: 2023, rate: 12.01 },
    { month: "Oct", year: 2023, rate: 12.25 },
    { month: "Nov", year: 2023, rate: 12.48 },
    { month: "Dec", year: 2023, rate: 12.70 },
    { month: "Jan", year: 2024, rate: 12.85 },
    { month: "Feb", year: 2024, rate: 13.05 },
    { month: "Mar", year: 2024, rate: 13.20 },
    { month: "Apr", year: 2024, rate: 13.40 },
  ],
};

const APPLIANCE_LIBRARY = [
  { name: "Rice Cooker (1L)", watts: 650, hoursPerDay: 1, dailyUse: true },
  { name: "Refrigerator (200L)", watts: 100, hoursPerDay: 10, dailyUse: true },
  { name: "Electric Fan", watts: 60, hoursPerDay: 8, dailyUse: true },
  { name: "Inverter AC (1HP)", watts: 750, hoursPerDay: 8, dailyUse: true },
  { name: "Non-Inverter AC (1HP)", watts: 900, hoursPerDay: 8, dailyUse: true },
  { name: "LED Light (9W)", watts: 9, hoursPerDay: 6, dailyUse: true },
  { name: "TV (LED 40in)", watts: 80, hoursPerDay: 5, dailyUse: true },
  { name: "Washing Machine", watts: 400, hoursPerDay: 0.5, dailyUse: false, weeklyUse: 3 },
  { name: "Microwave", watts: 1000, hoursPerDay: 0.2, dailyUse: false, weeklyUse: 5 },
  { name: "Water Heater", watts: 2000, hoursPerDay: 0.2, dailyUse: true },
  { name: "Electric Iron", watts: 1000, hoursPerDay: 0.5, dailyUse: false, weeklyUse: 1 },
  { name: "Laptop Charger", watts: 60, hoursPerDay: 4, dailyUse: true },
  { name: "Desktop PC", watts: 200, hoursPerDay: 6, dailyUse: true },
  { name: "Hair Dryer", watts: 1200, hoursPerDay: 0.1, dailyUse: false, weeklyUse: 3 },
  { name: "Electric Kettle", watts: 1500, hoursPerDay: 0.1, dailyUse: true },
];

const EQUIVALENT_FACTORS = {
    carKmPerKgCo2: 5.5,
    treesPerKgCo2PerMonth: 0.005,
    riceMealsPerKgCo2: 2.5,
    jeepneyTripsPerKgCo2: 1.5,
};

const TIPS_DATA = [
  { title: "Unplug Chargers", desc: "Even when not charging, device chargers consume a small amount of 'vampire power'." },
  { title: "LED Bulbs", desc: "Switch to LED lighting. They use significantly less energy and last longer than incandescent or CFLs." },
  { title: "Natural Light", desc: "Maximize natural daylight. Open curtains and blinds during the day to reduce reliance on artificial lighting." },
  { title: "Clean AC Filters", desc: "Regularly clean or replace air conditioner filters to ensure it runs efficiently and uses less power." },
  { title: "Proper Fridge Use", desc: "Don't open the refrigerator door frequently or for long periods. Ensure the door seal is tight." },
  { title: "Full Loads", desc: "Run washing machines and dishwashers only when they have a full load to save water and electricity." },
  { title: "Air Dry", desc: "Air-dry clothes instead of using a dryer. The Philippine climate is perfect for it!" },
  { title: "Optimize AC Temp", desc: "Set your air conditioner to a comfortable but not overly cold temperature (e.g., 24-25°C)." },
  { title: "Use Fans", desc: "Use electric fans instead of AC when possible. They consume much less electricity." },
  { title: "Iron in Batches", desc: "Iron clothes in larger batches to take advantage of the iron's residual heat, saving energy." },
  { title: "Induction Cooker", desc: "If buying new, consider induction cookers; they are more energy-efficient than traditional electric stoves." },
  { title: "Turn Off Lights", desc: "Simple but effective: turn off lights when leaving a room." },
  { title: "Laptop vs Desktop", desc: "Laptops generally consume less power than desktop computers." },
  { title: "Optimize TV Brightness", desc: "Adjust your TV's brightness settings to a lower, comfortable level to save power." },
  { title: "Small Appliances", desc: "Use smaller appliances like a toaster oven or microwave for small meals instead of a large oven." },
  { title: "Defrost Freezer", desc: "Regularly defrost your freezer to maintain its efficiency and prevent excessive energy consumption." },
  { title: "Water Heater Timer", desc: "Use a timer for your water heater so it only runs when hot water is actually needed." },
  { title: "Solar Power", desc: "Explore solar panel installation for long-term savings and reduced carbon footprint." },
  { title: "Energy Star Appliances", desc: "When purchasing new appliances, look for those with energy-efficient ratings." },
  { title: "Insulate Home", desc: "Proper insulation can help keep your home cooler, reducing AC usage." },
  { title: "Smart Plugs", desc: "Use smart plugs to easily turn off appliances remotely and monitor their usage." },
  { title: "Unplug During Brownouts", desc: "Unplug sensitive electronics during power outages to protect them from surges." },
  { title: "Cook Efficiently", desc: "Use lids on pots and pans to cook faster and save energy. Match pan size to burner size." },
  { title: "Check Water Heater Size", desc: "Ensure your water heater is sized appropriately for your household needs to avoid heating excess water." },
  { title: "Minimize Screen Time", desc: "Reduce unnecessary screen time on devices (TV, computer, phone) to save power." },
  { title: "Seal Windows & Doors", desc: "Prevent cold air from escaping (or hot air entering) by sealing gaps around windows and doors." },
  { title: "Natural Ventilation", desc: "Open windows at night or during cooler parts of the day for natural ventilation instead of using AC." },
  { title: "Use Surge Protectors", desc: "Protect electronics from power surges and make it easier to turn off multiple devices at once." },
  { title: "Regular Maintenance", desc: "Ensure all large appliances are regularly maintained to run at peak efficiency." },
  { title: "Read Your Bill", desc: "Understand your electricity bill. Identify peak usage times and adjust habits accordingly." }
];

// --- Translations ---
const TRANSLATIONS = {
  en: {
    appTitle: "KuryenteCalc",
    home: "Home",
    calculator: "Calculator",
    charts: "Charts",
    info: "Info",
    settings: "Settings",
    familyMode: "Family Mode",
    familyModalTitle: "Manage Family Profiles",
    familyAddProfile: "Add Profile",
    familyAddProfilePlaceholder: "New profile name...",
    darkMode: "Dark Mode",
    language: "Language",
    region: "Region",
    kwh: "kWh",
    rate: "Rate (₱/kWh)",
    calculate: "Calculate",
    monthlyCost: "Monthly Cost",
    carbonFootprint: "Carbon Footprint",
    savings: "Potential Savings",
  },
  tl: {
    appTitle: "KuryenteCalc",
    home: "Tahanan",
    calculator: "Kalkulador",
    charts: "Tsart",
    info: "Impormasyon",
    settings: "Mga Setting",
    familyMode: "Mode ng Pamilya",
    familyModalTitle: "Pamahalaan ang mga Profile ng Pamilya",
    familyAddProfile: "Magdagdag ng Profile",
    familyAddProfilePlaceholder: "Bagong pangalan ng profile...",
    darkMode: "Madilim na Mode",
    language: "Wika",
    region: "Rehiyon",
    kwh: "kWh",
    rate: "Rate (₱/kWh)",
    calculate: "Kalkulahin",
    monthlyCost: "Gastos Bawat Buwan",
    carbonFootprint: "Bakas ng Carbon",
    savings: "Potensyal na Ipon",
  }
};

// --- Translation Context ---
const TranslationContext = createContext();
const TranslationProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');
  const t = (key) => TRANSLATIONS[language]?.[key] || key;
  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
};
const useTranslation = () => useContext(TranslationContext).t;

// --- Profile Context ---
const ProfileContext = createContext(null);
const ProfileProvider = ({ children }) => {
  const db = useDB();
  const [activeProfileId, setActiveProfileId] = useState(null);
  const [profiles, setProfiles] = useState([]);
  const [showProfileModal, setShowProfileModal] = useState(false);

  useEffect(() => {
    db.profiles.toArray().then(loadedProfiles => {
      setProfiles(loadedProfiles);
      if (loadedProfiles.length > 0) {
        const lastActiveId = localStorage.getItem('lastActiveProfileId');
        const foundProfile = loadedProfiles.find(p => p.id === parseInt(lastActiveId, 10));
        setActiveProfileId(foundProfile ? foundProfile.id : loadedProfiles[0].id);
      } else {
        setActiveProfileId(null);
      }
    });
  }, [db]);

  useEffect(() => {
    if (activeProfileId) {
      localStorage.setItem('lastActiveProfileId', String(activeProfileId));
    } else {
      localStorage.removeItem('lastActiveProfileId');
    }
  }, [activeProfileId]);

  const createProfile = useCallback(async (name) => {
    if (!name) return;
    const id = await db.profiles.add({ name });
    const newProfile = { id, name };
    setProfiles(prevProfiles => [...prevProfiles, newProfile]);
    setActiveProfileId(id);
  }, [db]);

  const deleteProfile = useCallback(async (id) => {
    await db.profiles.delete(id);
    setProfiles(prevProfiles => {
      const remainingProfiles = prevProfiles.filter(p => p.id !== id);
      if (activeProfileId === id) {
        setActiveProfileId(remainingProfiles.length > 0 ? remainingProfiles[0].id : null);
      }
      return remainingProfiles;
    });
    await db.rooms.where({ profileId: id }).delete();
    await db.readings.where({ profileId: id }).delete();
    await db.footprintHistory.where({ profileId: id }).delete();
    await db.appSettings.where({ profileId: id }).delete();
  }, [db, activeProfileId]);

  const activeProfile = useMemo(() => profiles.find(p => p.id === activeProfileId), [activeProfileId, profiles]);

  const value = useMemo(() => ({
    activeProfileId,
    setActiveProfileId,
    activeProfile,
    profiles,
    createProfile,
    deleteProfile,
    showProfileModal,
    setShowProfileModal,
  }), [activeProfileId, activeProfile, profiles, createProfile, deleteProfile, showProfileModal]);

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
};

const useProfile = () => useContext(ProfileContext);

// --- UI Components ---
const Button = ({ children, onClick, className = '', variant = 'primary' }) => {
  const baseClass = 'px-4 py-2 rounded-lg font-semibold transition-colors';
  const variantClass = variant === 'primary' 
    ? 'bg-green-600 text-white hover:bg-green-700' 
    : 'bg-gray-300 text-gray-800 hover:bg-gray-400 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600';
  return <button onClick={onClick} className={`${baseClass} ${variantClass} ${className}`}>{children}</button>;
};

const Input = ({ type = 'text', value, onChange, placeholder, className = '' }) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 ${className}`}
    />
  );
};

const Modal = ({ children, onClose, title }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" onClick={onClose}>
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">{title}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
            <XIcon className="h-6 w-6" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

const ProfileSwitcherModal = () => {
    const { profiles, activeProfileId, setActiveProfileId, createProfile, deleteProfile, showProfileModal, setShowProfileModal } = useProfile();
    const [newProfileName, setNewProfileName] = useState('');
    const t = useTranslation();

    if (!showProfileModal) return null;

    const handleCreate = () => {
        if (newProfileName.trim()) {
            createProfile(newProfileName.trim());
            setNewProfileName('');
        }
    };

    return (
        <Modal onClose={() => setShowProfileModal(false)} title={t('familyModalTitle')}>
            <div className="space-y-4">
                {profiles.map(profile => (
                    <div key={profile.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-100 dark:bg-gray-700">
                        <button
                            onClick={() => setActiveProfileId(profile.id)}
                            className={`flex-grow text-left font-medium ${profile.id === activeProfileId ? 'text-green-600 dark:text-green-400' : 'text-gray-800 dark:text-gray-200'}`}
                        >
                            {profile.name} {profile.id === activeProfileId && '(Active)'}
                        </button>
                        <button
                            onClick={() => deleteProfile(profile.id)}
                            className="ml-4 p-1 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                        >
                            <TrashIcon className="h-5 w-5" />
                        </button>
                    </div>
                ))}
                <div className="flex gap-2">
                    <Input
                        type="text"
                        placeholder={t('familyAddProfilePlaceholder')}
                        value={newProfileName}
                        onChange={(e) => setNewProfileName(e.target.value)}
                        className="flex-grow"
                    />
                    <Button onClick={handleCreate}>{t('familyAddProfile')}</Button>
                </div>
            </div>
        </Modal>
    );
};

// --- Main App ---
function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved === 'true';
  });
  const [currentView, setCurrentView] = useState('home');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  return (
    <DBContext.Provider value={db}>
      <TranslationProvider>
        <ProfileProvider>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <header className="bg-white dark:bg-gray-800 shadow-md">
              <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <EagleIcon className="h-10 w-10 text-green-600" />
                  <h1 className="text-2xl font-bold text-green-600">KuryenteCalc</h1>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                    aria-label="Toggle dark mode"
                  >
                    {darkMode ? <SunIcon className="h-6 w-6" /> : <MoonIcon className="h-6 w-6" />}
                  </button>
                </div>
              </div>
            </header>

            <main className="container mx-auto px-4 py-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">Philippine Electricity Calculator</h2>
                <p className="text-gray-600 dark:text-gray-400">Calculate costs, track carbon footprint, and save money</p>
              </div>

              <nav className="flex justify-center gap-4 mb-8 flex-wrap">
                <Button onClick={() => setCurrentView('home')} variant={currentView === 'home' ? 'primary' : 'secondary'}>
                  <HomeIcon className="inline h-5 w-5 mr-2" />
                  Home
                </Button>
                <Button onClick={() => setCurrentView('calculator')} variant={currentView === 'calculator' ? 'primary' : 'secondary'}>
                  <CalculatorIcon className="inline h-5 w-5 mr-2" />
                  Calculator
                </Button>
                <Button onClick={() => setCurrentView('charts')} variant={currentView === 'charts' ? 'primary' : 'secondary'}>
                  <ChartIcon className="inline h-5 w-5 mr-2" />
                  Charts
                </Button>
                <Button onClick={() => setCurrentView('info')} variant={currentView === 'info' ? 'primary' : 'secondary'}>
                  <InfoIcon className="inline h-5 w-5 mr-2" />
                  Info
                </Button>
              </nav>

              {currentView === 'home' && <HomeView />}
              {currentView === 'calculator' && <CalculatorView />}
              {currentView === 'charts' && <ChartsView />}
              {currentView === 'info' && <InfoView />}
            </main>

            <ProfileSwitcherModal />

            <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
              <div className="container mx-auto px-4 py-6 text-center text-gray-600 dark:text-gray-400">
                <p>© 2025 KuryenteCalc. Made with 💚 for the Philippines</p>
              </div>
            </footer>
          </div>
        </ProfileProvider>
      </TranslationProvider>
    </DBContext.Provider>
  );
}

// --- Views ---
const HomeView = () => {
  const { setShowProfileModal } = useProfile();
  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-2xl font-bold mb-4">Welcome to KuryenteCalc</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Your complete Philippine electricity calculator for tracking costs, carbon footprint, and finding savings opportunities.
        </p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 bg-green-50 dark:bg-green-900 rounded-lg">
            <CalculatorIcon className="h-8 w-8 text-green-600 dark:text-green-400 mb-2" />
            <h4 className="font-semibold mb-2">Calculate Costs</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Estimate your monthly electricity bill</p>
          </div>
          <div className="p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
            <ChartIcon className="h-8 w-8 text-blue-600 dark:text-blue-400 mb-2" />
            <h4 className="font-semibold mb-2">Track Usage</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Monitor your consumption patterns</p>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-900 rounded-lg">
            <SmileIcon className="h-8 w-8 text-purple-600 dark:text-purple-400 mb-2" />
            <h4 className="font-semibold mb-2">Save Money</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Get personalized saving tips</p>
          </div>
        </div>
        <div className="mt-6">
          <Button onClick={() => setShowProfileModal(true)}>
            <UsersIcon className="inline h-5 w-5 mr-2" />
            Manage Family Profiles
          </Button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold mb-4">💡 Energy Saving Tips</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {TIPS_DATA.slice(0, 6).map((tip, idx) => (
            <div key={idx} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h4 className="font-semibold text-green-600 dark:text-green-400 mb-2">{tip.title}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CalculatorView = () => {
  const [kwh, setKwh] = useState('');
  const [rate, setRate] = useState('12.50');
  const [region, setRegion] = useState('luzon');
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    const kwhNum = parseFloat(kwh);
    const rateNum = parseFloat(rate);
    if (isNaN(kwhNum) || isNaN(rateNum) || kwhNum <= 0 || rateNum <= 0) {
      alert('Please enter valid positive numbers');
      return;
    }

    const cost = kwhNum * rateNum;
    const carbonFootprint = kwhNum * REGION_FACTORS[region].factor;
    const avgKwh = REGION_FACTORS[region].averageKwh;
    const savings = avgKwh > kwhNum ? (avgKwh - kwhNum) * rateNum : 0;

    setResult({
      cost: cost.toFixed(2),
      carbonFootprint: carbonFootprint.toFixed(2),
      savings: savings.toFixed(2),
      carKm: (carbonFootprint * EQUIVALENT_FACTORS.carKmPerKgCo2).toFixed(1),
      trees: (carbonFootprint * EQUIVALENT_FACTORS.treesPerKgCo2PerMonth).toFixed(2),
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-2xl font-bold mb-6">Electricity Calculator</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Region</label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            >
              {Object.entries(REGION_FACTORS).map(([key, val]) => (
                <option key={key} value={key}>{val.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Monthly kWh Usage</label>
            <Input
              type="number"
              value={kwh}
              onChange={(e) => setKwh(e.target.value)}
              placeholder="e.g., 200"
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Rate (₱/kWh)</label>
            <Input
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="e.g., 12.50"
              className="w-full"
            />
          </div>

          <Button onClick={handleCalculate} className="w-full">
            Calculate
          </Button>
        </div>

        {result && (
          <div className="mt-6 space-y-4">
            <div className="p-4 bg-green-50 dark:bg-green-900 rounded-lg">
              <h4 className="font-semibold text-green-800 dark:text-green-200">Monthly Cost</h4>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">₱{result.cost}</p>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
              <h4 className="font-semibold text-blue-800 dark:text-blue-200">Carbon Footprint</h4>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.carbonFootprint} kg CO₂</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Equivalent to {result.carKm} km of car driving or {result.trees} trees needed per month
              </p>
            </div>
            {parseFloat(result.savings) > 0 && (
              <div className="p-4 bg-purple-50 dark:bg-purple-900 rounded-lg">
                <h4 className="font-semibold text-purple-800 dark:text-purple-200">Potential Savings</h4>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">₱{result.savings}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  You're using less than the regional average!
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const ChartsView = () => {
  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-2xl font-bold mb-6">Historical Electricity Rates</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={HISTORICAL_RATES.luzon}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '0.5rem' }}
              labelStyle={{ color: '#F3F4F6' }}
            />
            <Line type="monotone" dataKey="rate" stroke="#22c55e" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-2xl font-bold mb-6">Appliance Power Consumption</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={APPLIANCE_LIBRARY.slice(0, 10)}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '0.5rem' }}
              labelStyle={{ color: '#F3F4F6' }}
            />
            <Bar dataKey="watts" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const InfoView = () => {
  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-2xl font-bold mb-4">About KuryenteCalc</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          KuryenteCalc is a comprehensive electricity management tool designed specifically for Filipino households.
          Track your consumption, understand your carbon footprint, and discover ways to save on your monthly bills.
        </p>
        <h4 className="text-xl font-semibold mb-3">Features</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
          <li>Calculate monthly electricity costs based on regional rates</li>
          <li>Track carbon footprint with Philippine-specific emission factors</li>
          <li>Monitor usage patterns with historical data</li>
          <li>Get personalized energy-saving tips</li>
          <li>Family mode for tracking multiple household profiles</li>
          <li>Appliance library with typical power consumption data</li>
        </ul>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-2xl font-bold mb-4">All Energy Saving Tips</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {TIPS_DATA.map((tip, idx) => (
            <div key={idx} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <h4 className="font-semibold text-green-600 dark:text-green-400 mb-2">{tip.title}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;