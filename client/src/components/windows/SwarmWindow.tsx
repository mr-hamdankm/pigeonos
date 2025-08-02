import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { SwarmOperation, SwarmParticipant } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';

export default function SwarmWindow() {
  const queryClient = useQueryClient();

  const { data: operations = [] } = useQuery<SwarmOperation[]>({
    queryKey: ['/api/swarm/operations'],
    refetchInterval: 3000,
  });

  const activeOperation = operations[0]; // Get the first active operation

  const { data: participants = [] } = useQuery<SwarmParticipant[]>({
    queryKey: ['/api/swarm/operations', activeOperation?.id, 'participants'],
    enabled: !!activeOperation,
    refetchInterval: 2000,
  });

  const joinSwarmMutation = useMutation({
    mutationFn: async () => {
      if (!activeOperation) return;
      await apiRequest('POST', '/api/swarm/participants', {
        swarmId: activeOperation.id,
        pigeonName: 'Player',
        status: 'online',
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ 
        queryKey: ['/api/swarm/operations', activeOperation?.id, 'participants'] 
      });
    },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'status-online';
      case 'away':
        return 'status-away';
      case 'offline':
        return 'status-offline';
      default:
        return 'text-gray-500';
    }
  };

  const renderFormation = () => {
    const onlineParticipants = participants.filter(p => p.status === 'online').slice(0, 5);
    
    return (
      <div className="flex justify-center items-center space-x-1">
        <div className="text-xs">🐦</div>
        <div className="flex flex-col space-y-0.5">
          <div className="text-xs">🐦</div>
          <div className="text-xs">🐦</div>
        </div>
        <div className="flex flex-col space-y-0.5">
          <div className="text-xs">🐦</div>
          <div className="text-xs">🐦</div>
        </div>
      </div>
    );
  };

  if (!activeOperation) {
    return (
      <div className="h-full flex items-center justify-center text-center">
        <div>
          <div className="text-lg mb-2">🐦</div>
          <div>No active swarm operations</div>
          <button className="retro-button px-3 py-1 mt-2 text-xs">
            Create New Swarm
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-400 h-full p-2 text-xs">
      <div className="mb-2">
        <div className="font-bold border-b border-gray-300 pb-1 mb-2">
          Active Swarm: "{activeOperation.name}"
        </div>
        <div className="text-xs text-gray-600 mb-2">
          Target: {activeOperation.target} | ETA: {activeOperation.eta}
        </div>
      </div>

      {/* Connected Pigeons */}
      <div className="space-y-1 mb-3">
        {participants.map((participant) => (
          <div key={participant.id} className="flex items-center justify-between">
            <span>🐦 {participant.pigeonName}</span>
            <span className={getStatusColor(participant.status)}>●</span>
          </div>
        ))}
      </div>

      {/* Formation Pattern */}
      <div className="border border-gray-300 p-2 bg-gray-50 mb-2">
        <div className="text-xs font-bold mb-1">Formation: {activeOperation.formation}</div>
        {renderFormation()}
      </div>

      <div className="flex space-x-1">
        <button
          className="retro-button px-2 py-1 text-xs"
          onClick={() => joinSwarmMutation.mutate()}
          disabled={joinSwarmMutation.isPending}
        >
          {joinSwarmMutation.isPending ? 'Joining...' : 'Join Swarm'}
        </button>
        <button className="retro-button px-2 py-1 text-xs">Abort</button>
      </div>
    </div>
  );
}
