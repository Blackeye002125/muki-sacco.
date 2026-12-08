import { useState } from 'react';
import Sidebar from './components/layout/Sidebar.jsx';
import TopBar from './components/layout/TopBar.jsx';
import BottomNav from './components/layout/BottomNav.jsx';
import MpesaModal from './components/mpesa/MpesaModal.jsx';
import Modal from './components/ui/Modal.jsx';
import Toast from './components/ui/Toast.jsx';
import Badge from './components/ui/Badge.jsx';
import Login from './screens/Login.jsx';
import Register from './screens/Register.jsx';
import Dashboard from './screens/Dashboard.jsx';
import Accounts from './screens/Accounts.jsx';
import Loans from './screens/Loans.jsx';
import Transactions from './screens/Transactions.jsx';
import Savings from './screens/Savings.jsx';
import Profile from './screens/Profile.jsx';
import { notifications } from './data/mock.js';

/**
 * App shell + router.
 * Auth state is local for the prototype — swap `authed` for your session
 * provider (JWT in memory + refresh cookie is the recommended pattern).
 */
export default function App() {
  const [authed, setAuthed] = useState(false);
  const [screen, setScreen] = useState('dashboard');
  const [showRegister, setShowRegister] = useState(false);

  const [mpesaOpen, setMpesaOpen] = useState(false);
  const [mpesaDestination, setMpesaDestination] = useState('fosa');
  const [notifOpen, setNotifOpen] = useState(false);
  const [toast, setToast] = useState(null);

  /* ------------------------------ AUTH ------------------------------ */
  if (showRegister) return <Register onBackToLogin={() => setShowRegister(false)} />;

  if (!authed) {
    return (
      <Login
        onAuthenticated={(target) => {
          if (target === 'register') setShowRegister(true);
          else setAuthed(true);
        }}
      />
    );
  }

  /* --------------------------- ACTIONS ------------------------------ */
  const openMpesa = (destination = 'fosa') => {
    setMpesaDestination(destination);
    setMpesaOpen(true);
  };

  const handleAction = (key) => {
    switch (key) {
      case 'deposit':
        return openMpesa('fosa');
      case 'shares':
        return openMpesa('shares');
      case 'loan':
        return setScreen('loans');
      case 'withdraw':
        return setToast({
          tone: 'info',
          title: 'Withdrawal to M-Pesa',
          body: 'Connect this to POST /api/v1/withdrawals (B2C). FOSA balance must cover the amount.',
        });
      case 'transfer':
        return setToast({
          tone: 'info',
          title: 'Internal transfer',
          body: 'Connect this to POST /api/v1/transfers for FOSA ⇄ BOSA ⇄ specialised accounts.',
        });
      case 'statement':
        return setToast({
          tone: 'success',
          title: 'Mini-statement ready',
          body: 'PDF generated for the last 90 days. Hook this to GET /api/v1/statements/pdf.',
        });
      case 'support':
        return setToast({
          tone: 'info',
          title: 'Support',
          body: 'Call +254 700 469 988 or email support@mukisacco.co.ke',
        });
      default:
        return null;
    }
  };

  const navigate = (key) => {
    if (key === 'mpesa') return openMpesa('fosa');
    setScreen(key);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ---------------------------- SCREENS ----------------------------- */
  const screens = {
    dashboard: <Dashboard onAction={handleAction} onNavigate={navigate} />,
    accounts: <Accounts onAction={handleAction} />,
    loans: <Loans notify={setToast} />,
    transactions: <Transactions onExport={() => handleAction('statement')} />,
    savings: <Savings onAction={handleAction} notify={setToast} />,
    profile: <Profile onLogout={() => setAuthed(false)} onAction={handleAction} />,
  };

  return (
    <div className="flex min-h-screen bg-ice">
      <Sidebar active={screen} onNavigate={navigate} onLogout={() => setAuthed(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar onOpenNotifications={() => setNotifOpen(true)} />

        <main className="flex-1 px-4 py-4 pb-28 lg:px-8 lg:py-6 lg:pb-8">
          <div className="mx-auto max-w-[1200px]">{screens[screen]}</div>
        </main>
      </div>

      <BottomNav active={screen} onNavigate={navigate} />

      <MpesaModal
        open={mpesaOpen}
        onClose={() => setMpesaOpen(false)}
        defaultDestination={mpesaDestination}
        onSuccess={(amount, destination) =>
          setToast({
            tone: 'success',
            title: 'Deposit confirmed',
            body: `Ksh ${amount.toLocaleString()} credited to ${destination}.`,
          })
        }
      />

      <Modal open={notifOpen} onClose={() => setNotifOpen(false)} title="Notifications" subtitle={`${notifications.length} updates`}>
        <ul className="space-y-2.5">
          {notifications.map((n) => (
            <li key={n.id} className="rounded-xl bg-ice p-3">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[12.5px] font-bold text-ink">{n.title}</p>
                <Badge tone={n.tone}>{n.time}</Badge>
              </div>
              <p className="mt-1 text-[11.5px] leading-relaxed text-ink/55">{n.body}</p>
            </li>
          ))}
        </ul>
      </Modal>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
