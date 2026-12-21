import { useApiData } from '../api/useApiData.js';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type LeaderboardEntry = {
  teamName: string;
  totalPoints: number;
  rank: number;
};

export default function Leaderboard() {
  const state = useApiData('/api/leaderboard', getJson<{ leaderboard: LeaderboardEntry[] }>);

  return (
    <CapabilityCard title="Leaderboard" description="Compare team point totals.">
      {state.status === 'loading' && <p role="status">Loading leaderboard...</p>}
      {state.status === 'error' && <p role="alert">Unable to load leaderboard. Please try again.</p>}
      {state.status === 'loaded' && state.data.leaderboard.length === 0 && <p>No leaderboard rankings yet.</p>}
      {state.status === 'loaded' && state.data.leaderboard.length > 0 && (
        <ol className="list-group list-group-numbered">
          {state.data.leaderboard.map((entry) => (
            <li className="list-group-item" key={entry.rank}>
              <strong>{entry.teamName}</strong> - {entry.totalPoints} points
            </li>
          ))}
        </ol>
      )}
    </CapabilityCard>
  );
}
