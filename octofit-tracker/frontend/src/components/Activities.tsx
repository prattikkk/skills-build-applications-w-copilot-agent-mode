import { useApiData } from '../api/useApiData.js';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Activity = {
  type: string;
  minutes: number;
  points: number;
};

export default function Activities() {
  const state = useApiData('/api/activities', getJson<{ activities: Activity[] }>);

  return (
    <CapabilityCard title="Activities" description="Track student activity minutes and points.">
      {state.status === 'loading' && <p role="status">Loading activities...</p>}
      {state.status === 'error' && <p role="alert">Unable to load activities. Please try again.</p>}
      {state.status === 'loaded' && state.data.activities.length === 0 && <p>No activities yet.</p>}
      {state.status === 'loaded' && state.data.activities.length > 0 && (
        <ul className="list-group">
          {state.data.activities.map((activity, index) => (
            <li className="list-group-item" key={`${activity.type}-${index}`}>
              {activity.type} - {activity.minutes} minutes, {activity.points} points
            </li>
          ))}
        </ul>
      )}
    </CapabilityCard>
  );
}
