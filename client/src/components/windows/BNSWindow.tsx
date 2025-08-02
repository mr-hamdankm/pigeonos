import { useQuery } from '@tanstack/react-query';
import { BreadcrumbLocation, SystemStats } from '@shared/schema';

export default function BNSWindow() {
  const { data: breadcrumbs = [] } = useQuery<BreadcrumbLocation[]>({
    queryKey: ['/api/breadcrumbs'],
    refetchInterval: 5000,
  });

  const { data: stats } = useQuery<SystemStats>({
    queryKey: ['/api/stats'],
    refetchInterval: 3000,
  });

  return (
    <div className="h-full flex flex-col">
      {/* Menu Bar */}
      <div className="text-xs mb-2 border-b border-gray-400 pb-1">
        <span className="retro-menu-item bg-gray-200 px-1 border border-gray-400">File</span>
        <span className="retro-menu-item bg-gray-200 px-1 border border-gray-400">View</span>
        <span className="retro-menu-item bg-gray-200 px-1 border border-gray-400">Breadcrumbs</span>
        <span className="retro-menu-item bg-gray-200 px-1 border border-gray-400">Help</span>
      </div>

      {/* Map Display */}
      <div className="relative park-map border-2 border-gray-400 h-48 overflow-hidden mb-2" style={{ borderStyle: 'inset' }}>
        {/* Paths */}
        <div className="path absolute top-12 left-4 w-80 h-1"></div>
        <div className="path absolute top-12 left-20 w-1 h-32"></div>
        <div className="path absolute top-32 left-4 w-60 h-1"></div>

        {/* Park Benches */}
        <div className="bench absolute top-8 left-16 w-4 h-2" title="Bench #1"></div>
        <div className="bench absolute top-28 left-32 w-4 h-2" title="Bench #2"></div>
        <div className="bench absolute top-36 left-8 w-4 h-2" title="Bench #3"></div>

        {/* Statues */}
        <div className="statue absolute top-20 left-48 w-3 h-3" title="Lincoln Statue"></div>
        <div className="statue absolute top-8 left-64 w-3 h-3" title="Pigeon Memorial"></div>

        {/* Breadcrumb Trails (Heatmap) */}
        {breadcrumbs.map((breadcrumb) => (
          <div
            key={breadcrumb.id}
            className="breadcrumb-trail absolute"
            style={{
              left: `${breadcrumb.x}px`,
              top: `${breadcrumb.y}px`,
              width: `${Math.max(6, parseInt(breadcrumb.intensity))}px`,
              height: `${Math.max(6, parseInt(breadcrumb.intensity))}px`,
            }}
            title={`${breadcrumb.type} - Intensity: ${breadcrumb.intensity}`}
          />
        ))}

        {/* Bread Locations */}
        <div className="absolute top-16 left-22 text-xs">🍞</div>
        <div className="absolute top-24 left-40 text-xs">🥖</div>
        <div className="absolute top-32 left-12 text-xs">🥯</div>
      </div>

      {/* Status Bar */}
      <div className="mt-auto text-xs bg-gray-200 border border-gray-400 p-1">
        <span className="status-online">● CONNECTED</span> | 
        <span className="ml-1">{stats?.activeTrails || 247} active trails</span> | 
        <span className="ml-1">{stats?.currentZone || 'Zone 3 (High Carb Density)'}</span>
      </div>
    </div>
  );
}
