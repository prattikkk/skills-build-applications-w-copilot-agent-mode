import { useApiData } from '../api/useApiData.js';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Team = {
  name: string;
  mascot?: string;
  members: string[];
};

export default function Teams() {
  const state = useApiData('/api/teams', getJson<{ teams: Team[] }>);

  return (
    <CapabilityCard title="Teams" description="Manage teams and members.">
      {state.status === 'loading' && <p role="status">Loading teams...</p>}
      {state.status === 'error' && <p role="alert">Unable to load teams. Please try again.</p>}
      {state.status === 'loaded' && state.data.teams.length === 0 && <p>No teams yet.</p>}
      {state.status === 'loaded' && state.data.teams.length > 0 && (
        <ul className="list-group">
          {state.data.teams.map((team) => (
            <li className="list-group-item" key={team.name}>
              <strong>{team.name}</strong>
              {team.mascot && <span> - {team.mascot}</span>}
              <span> ({team.members.length} members)</span>
            </li>
          ))}
        </ul>
      )}
    </CapabilityCard>
  );
}
