import Leaderboard from './components/Leaderboard';
import RecentBurns from './components/RecentBurns';
import BurnForm from './components/BurnForm';
import WalletConnect from './components/WalletConnect';
import TokenCard from './components/TokenCard';

export default function HomePage() {
  return (
    <div className="w-full max-w-5xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold text-neon mb-6 text-center">MISSU Burn Bot</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <TokenCard />
        <BurnForm />
        <WalletConnect />
      </div>
      <Leaderboard />
      <RecentBurns />
    </div>
  );
}
