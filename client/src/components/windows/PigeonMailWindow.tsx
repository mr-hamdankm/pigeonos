import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { PigeonMessage } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { useState } from 'react';

export default function PigeonMailWindow() {
  const queryClient = useQueryClient();
  const [selectedMessage, setSelectedMessage] = useState<PigeonMessage | null>(null);
  const [activeTab, setActiveTab] = useState('Inbox');

  const { data: messages = [] } = useQuery<PigeonMessage[]>({
    queryKey: ['/api/messages'],
    refetchInterval: 5000,
  });

  const markAsReadMutation = useMutation({
    mutationFn: async (messageId: string) => {
      await apiRequest('PUT', `/api/messages/${messageId}/read`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/messages'] });
    },
  });

  const handleMessageClick = (message: PigeonMessage) => {
    setSelectedMessage(message);
    if (!message.read) {
      markAsReadMutation.mutate(message.id);
    }
  };

  const getTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(timestamp).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return new Date(timestamp).toLocaleDateString();
  };

  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div className="h-full text-xs flex">
      {/* Sidebar */}
      <div className="w-24 border-r border-gray-400 pr-2">
        <div className="space-y-1">
          <div 
            className={`retro-button p-1 text-center cursor-pointer ${activeTab === 'Inbox' ? 'bg-blue-200' : ''}`}
            onClick={() => setActiveTab('Inbox')}
          >
            Inbox ({unreadCount})
          </div>
          <div 
            className={`retro-button p-1 text-center cursor-pointer ${activeTab === 'Sent' ? 'bg-blue-200' : ''}`}
            onClick={() => setActiveTab('Sent')}
          >
            Sent
          </div>
          <div 
            className={`retro-button p-1 text-center cursor-pointer ${activeTab === 'Flock' ? 'bg-blue-200' : ''}`}
            onClick={() => setActiveTab('Flock')}
          >
            Flock
          </div>
          <div 
            className={`retro-button p-1 text-center cursor-pointer ${activeTab === 'Alerts' ? 'bg-blue-200' : ''}`}
            onClick={() => setActiveTab('Alerts')}
          >
            Alerts
          </div>
        </div>
      </div>

      {/* Message List */}
      <div className="flex-1 pl-2">
        <div className="bg-white border border-gray-400 h-full p-1">
          {selectedMessage ? (
            // Message View
            <div className="h-full flex flex-col">
              <div className="border-b border-gray-200 pb-2 mb-2">
                <button 
                  className="retro-button px-2 py-1 text-xs mb-2"
                  onClick={() => setSelectedMessage(null)}
                >
                  ← Back to Inbox
                </button>
                <div className="font-bold">{selectedMessage.subject}</div>
                <div className="text-gray-600">From: {selectedMessage.from}</div>
                <div className="text-gray-500 text-xs">{getTimeAgo(selectedMessage.timestamp)}</div>
              </div>
              <div className="flex-1 overflow-y-auto retro-scrollbar">
                {selectedMessage.content}
              </div>
            </div>
          ) : (
            // Message List
            <div className="space-y-1 h-full overflow-y-auto retro-scrollbar">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`p-1 cursor-pointer border-b border-gray-200 hover:bg-gray-50 ${
                    !message.read ? 'bg-blue-100 font-bold' : ''
                  }`}
                  onClick={() => handleMessageClick(message)}
                >
                  <div className="font-bold">{message.from}</div>
                  <div className="truncate">{message.subject}</div>
                  <div className="text-gray-500 text-xs">{getTimeAgo(message.timestamp)}</div>
                </div>
              ))}
              {messages.length === 0 && (
                <div className="text-center text-gray-500 mt-4">No messages</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
