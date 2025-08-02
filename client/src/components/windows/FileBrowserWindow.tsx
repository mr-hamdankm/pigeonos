import { useState } from 'react';

interface FileItem {
  name: string;
  type: 'folder' | 'file';
  icon: string;
}

const files: FileItem[] = [
  { name: 'Breadcrumb Maps', type: 'folder', icon: '📁' },
  { name: 'Flight Logs', type: 'folder', icon: '📁' },
  { name: 'Coo Recordings', type: 'folder', icon: '📁' },
  { name: 'Nest Photos', type: 'folder', icon: '📁' },
  { name: 'Bird_Flu.exe', type: 'file', icon: '📄' },
  { name: 'Antiviral_Seed.exe', type: 'file', icon: '📄' },
  { name: 'Migration_Routes.map', type: 'file', icon: '📄' },
];

export default function FileBrowserWindow() {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const handleFileClick = (fileName: string) => {
    setSelectedFile(fileName);
  };

  const handleFileDoubleClick = (fileName: string) => {
    if (fileName === 'Bird_Flu.exe') {
      // Trigger virus effect
      console.log('Bird Flu.exe executed!');
    } else if (fileName === 'Antiviral_Seed.exe') {
      // Stop virus effect
      console.log('Antiviral executed!');
    }
  };

  return (
    <div className="h-full text-xs">
      <div className="bg-white border border-gray-400 h-full p-1 overflow-y-auto retro-scrollbar">
        <div className="space-y-1">
          {files.map((file) => (
            <div
              key={file.name}
              className={`flex items-center space-x-2 p-1 cursor-pointer ${
                selectedFile === file.name ? 'bg-blue-100' : 'hover:bg-blue-50'
              }`}
              onClick={() => handleFileClick(file.name)}
              onDoubleClick={() => handleFileDoubleClick(file.name)}
            >
              <span>{file.icon}</span>
              <span>{file.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
