import { useApiData } from '../api/useApiData.js';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

const userEmail = 'mona@example.com';

type WorkoutSuggestion = {
  title: string;
  reason: string;
  focus?: string;
  minutes?: number;
};

export default function Workouts() {
  const state = useApiData<{ suggestions: WorkoutSuggestion[] }>(
    `/api/workouts/suggestions/${encodeURIComponent(userEmail)}`,
    getJson<{ suggestions: WorkoutSuggestion[] }>,
  );

  return (
    <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns.">
      {state.status === 'loading' && <p role="status">Loading workout suggestions...</p>}
      {state.status === 'error' && <p role="alert">Unable to load workout suggestions. Please try again.</p>}
      {state.status === 'loaded' && state.data.suggestions.length === 0 && <p>No workout suggestions yet.</p>}
      {state.status === 'loaded' && state.data.suggestions.length > 0 && (
        <ul className="list-group">
          {state.data.suggestions.map((suggestion) => (
            <li className="list-group-item" key={suggestion.title}>
              <strong>{suggestion.title}</strong>
              {suggestion.focus && <span> - {suggestion.focus}</span>}
              {suggestion.minutes !== undefined && <span>, {suggestion.minutes} minutes</span>}
              <p className="mb-0">{suggestion.reason}</p>
            </li>
          ))}
        </ul>
      )}
    </CapabilityCard>
  );
}
