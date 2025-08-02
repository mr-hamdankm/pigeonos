import { useQuery } from '@tanstack/react-query';
import { WeatherAlert } from '@shared/schema';

export default function WeatherWindow() {
  const { data: alerts = [] } = useQuery<WeatherAlert[]>({
    queryKey: ['/api/weather/alerts'],
    refetchInterval: 10000,
  });

  const getAlertClass = (type: string) => {
    switch (type) {
      case 'threat':
        return 'alert-threat border p-2 rounded';
      case 'bread':
        return 'alert-bread border p-2 rounded';
      case 'clear':
        return 'alert-clear border p-2 rounded';
      default:
        return 'border border-gray-300 p-2 rounded';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'threat':
        return '⚠️';
      case 'bread':
        return '🍞';
      case 'clear':
        return '✅';
      default:
        return 'ℹ️';
    }
  };

  const currentCondition = alerts.find(alert => alert.type === 'clear');

  return (
    <div className="h-full text-xs">
      <div className="border border-gray-400 bg-white p-2 h-full overflow-y-auto retro-scrollbar">
        {/* Current Conditions */}
        {currentCondition && (
          <div className="mb-3 pb-2 border-b border-gray-300">
            <div className="font-bold text-sm mb-1">Current Conditions - {currentCondition.zone}</div>
            <div className="flex items-center">
              <span className="text-lg mr-2">🌦️</span>
              <div>
                <div>{currentCondition.message}</div>
                <div className="text-gray-600">Temp: 64°F | Wind: 3mph NE</div>
              </div>
            </div>
          </div>
        )}

        {/* Alerts */}
        <div className="space-y-2">
          {alerts.filter(alert => alert.type !== 'clear').map((alert) => (
            <div key={alert.id} className={getAlertClass(alert.type)}>
              <div className="font-bold flex items-center">
                <span className="mr-1">{getAlertIcon(alert.type)}</span>
                {alert.title}
              </div>
              <div className="mt-1">{alert.message}</div>
              <div className="text-xs text-gray-500 mt-1">
                {alert.zone} - {new Date(alert.timestamp).toLocaleTimeString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
