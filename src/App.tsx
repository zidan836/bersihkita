import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { SplashScreen } from './components/screens/SplashScreen';
import { OnboardingScreen } from './components/screens/OnboardingScreen';
import { AuthScreens } from './components/screens/AuthScreens';
import { HomeScreen } from './components/screens/HomeScreen';
import { EdukasiScreen } from './components/screens/EdukasiScreen';
import { SetorSampahFlow } from './components/screens/SetorSampahFlow';
import { BankSampahScreen } from './components/screens/BankSampahScreen';
import { JadwalScreen } from './components/screens/JadwalScreen';
import { PoinSaldoScreen } from './components/screens/PoinSaldoScreen';
import { RiwayatScreen } from './components/screens/RiwayatScreen';
import { ProfilScreen } from './components/screens/ProfilScreen';
import { AppView, UserProfile, TransactionItem, WasteCategoryType } from './types';
import { INITIAL_USER_PROFILE, INITIAL_TRANSACTIONS } from './data/mockData';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('splash');
  const [user, setUser] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [transactions, setTransactions] = useState<TransactionItem[]>(INITIAL_TRANSACTIONS);

  // Setor Flow temporary state
  const [activeDepositCategory, setActiveDepositCategory] = useState<WasteCategoryType>('plastik');
  const [activeDepositWeight, setActiveDepositWeight] = useState<number>(2.5);

  // Quick withdrawal modal state for Home shortcut
  const [showDirectWithdrawModal, setShowDirectWithdrawModal] = useState(false);

  // Check if we are in unauthenticated/intro flow
  const isAuthOrIntro = ['splash', 'onboarding', 'login', 'register', 'otp'].includes(currentView);

  // Handle deposit completion
  const handleCompleteDeposit = (
    pointsEarned: number,
    weightKg: number,
    categoryName: string,
    methodName: string
  ) => {
    // 1. Update user profile points and stats
    setUser((prev) => ({
      ...prev,
      points: prev.points + pointsEarned,
      totalPointsEarned: prev.totalPointsEarned + pointsEarned,
      totalWeightKg: parseFloat((prev.totalWeightKg + weightKg).toFixed(1))
    }));

    // 2. Add to transactions list
    const newTx: TransactionItem = {
      id: `TX-${Date.now().toString().slice(-6)}`,
      title: `Setoran ${categoryName} (${methodName})`,
      date: 'Hari ini, baru saja',
      points: pointsEarned,
      valueRp: pointsEarned, // 1 Poin = Rp1
      type: 'setor',
      status: 'selesai',
      weightKg: weightKg
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  // Handle points withdrawal
  const handleWithdrawPoints = (amount: number, method: string, targetNumber: string) => {
    setUser((prev) => ({
      ...prev,
      points: prev.points - amount,
      totalPointsWithdrawn: prev.totalPointsWithdrawn + amount
    }));

    const newTx: TransactionItem = {
      id: `TX-${Date.now().toString().slice(-6)}`,
      title: `Pencairan Poin ke ${method}`,
      date: 'Hari ini, baru saja',
      points: -amount,
      valueRp: -amount,
      type: 'pencairan',
      status: 'selesai'
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const handleStartSetor = (cat: WasteCategoryType, weight: number) => {
    setActiveDepositCategory(cat);
    setActiveDepositWeight(weight);
    setCurrentView('setor-flow');
  };

  const handleSelectBankToDeposit = (bankName: string) => {
    setActiveDepositCategory('plastik');
    setActiveDepositWeight(3.0);
    setCurrentView('setor-flow');
  };

  const handleUpdateUser = (updated: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...updated }));
  };

  const handleLogout = () => {
    setCurrentView('login');
  };

  const handleLoginSuccess = (name: string) => {
    setUser((prev) => ({ ...prev, name: name || prev.name }));
    setCurrentView('home');
  };

  return (
    <div className="min-h-screen bg-[#fcf9f8] text-[#1b1c1c] font-sans antialiased flex flex-col selection:bg-[#c9e7ca] selection:text-[#002204]">
      {/* 1. Header (shown on main screens) */}
      {!isAuthOrIntro && (
        <Header
          user={user}
          currentView={currentView}
          onNavigate={setCurrentView}
        />
      )}

      {/* 2. Main Screen Area */}
      <main className={`flex-1 ${!isAuthOrIntro ? 'px-4 sm:px-6 md:px-8 py-4' : ''}`}>
        {currentView === 'splash' && (
          <SplashScreen onFinish={() => setCurrentView('onboarding')} />
        )}

        {currentView === 'onboarding' && (
          <OnboardingScreen onComplete={() => setCurrentView('login')} />
        )}

        {['login', 'register', 'otp'].includes(currentView) && (
          <AuthScreens
            currentView={currentView as 'login' | 'register' | 'otp'}
            onNavigate={setCurrentView}
            onLoginSuccess={handleLoginSuccess}
          />
        )}

        {currentView === 'home' && (
          <HomeScreen
            user={user}
            transactions={transactions}
            onNavigate={setCurrentView}
            onOpenWithdraw={() => setCurrentView('poin-saldo')}
          />
        )}

        {currentView === 'edukasi' && (
          <EdukasiScreen
            onStartSetor={handleStartSetor}
            onNavigate={setCurrentView}
          />
        )}

        {currentView === 'setor-flow' && (
          <SetorSampahFlow
            initialCategory={activeDepositCategory}
            initialWeight={activeDepositWeight}
            onNavigate={setCurrentView}
            onCompleteDeposit={handleCompleteDeposit}
            currentBalance={user.points}
          />
        )}

        {currentView === 'bank-sampah' && (
          <BankSampahScreen
            onSelectBankToDeposit={handleSelectBankToDeposit}
            onNavigate={setCurrentView}
          />
        )}

        {currentView === 'jadwal' && (
          <JadwalScreen onNavigate={setCurrentView} />
        )}

        {currentView === 'poin-saldo' && (
          <PoinSaldoScreen
            user={user}
            transactions={transactions}
            onNavigate={setCurrentView}
            onWithdrawPoints={handleWithdrawPoints}
          />
        )}

        {currentView === 'riwayat' && (
          <RiwayatScreen
            transactions={transactions}
            onNavigate={setCurrentView}
          />
        )}

        {currentView === 'profil' && (
          <ProfilScreen
            user={user}
            onUpdateUser={handleUpdateUser}
            onLogout={handleLogout}
            onNavigate={setCurrentView}
          />
        )}
      </main>

      {/* 3. Bottom Navigation Bar for Mobile */}
      {!isAuthOrIntro && (
        <BottomNav
          currentView={currentView}
          onNavigate={setCurrentView}
        />
      )}
    </div>
  );
}
