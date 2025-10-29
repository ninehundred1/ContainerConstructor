import { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { configurationService } from '../services/configurationService';

interface Configuration {
  id: string;
  name: string;
  status: string;
  is_submitted: boolean;
  created_at: string;
  config_data: any;
}

interface LoadConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoad: (config: Configuration) => void;
  onStartNew: () => void;
}

export const LoadConfigModal = ({ isOpen, onClose, onLoad, onStartNew }: LoadConfigModalProps) => {
  const [configs, setConfigs] = useState<Configuration[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      loadConfigs();
    }
  }, [isOpen]);

  const loadConfigs = async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await configurationService.list();
      setConfigs(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load configurations');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadConfig = (config: Configuration) => {
    onLoad(config);
    onClose();
  };

  const handleStartNew = () => {
    onStartNew();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Load Configuration">
      <div className="space-y-4">
        {isLoading && (
          <p className="text-gray-400 text-center py-4">Loading your configurations...</p>
        )}

        {error && (
          <p className="text-red-500 text-sm">{error}</p>
        )}

        {!isLoading && configs.length === 0 && (
          <div className="text-center py-4">
            <p className="text-gray-400 mb-4">No saved configurations found.</p>
            <button
              onClick={handleStartNew}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Start New Configuration
            </button>
          </div>
        )}

        {!isLoading && configs.length > 0 && (
          <>
            <div className="max-h-96 overflow-y-auto space-y-2">
              {configs.map((config) => (
                <div
                  key={config.id}
                  onClick={() => handleLoadConfig(config)}
                  className="p-3 bg-gray-800 hover:bg-gray-700 rounded-md cursor-pointer border border-gray-700 hover:border-blue-500 transition-all"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-white">{config.name}</h3>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(config.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`text-xs px-2 py-1 rounded capitalize ${
                        config.status === 'submitted' ? 'bg-green-600/30 text-green-400' :
                        config.status === 'reviewed' ? 'bg-blue-600/30 text-blue-400' :
                        config.status === 'approved' ? 'bg-purple-600/30 text-purple-400' :
                        'bg-gray-600/30 text-gray-400'
                      }`}>
                        {config.status}
                      </span>
                      {config.is_submitted && (
                        <span className="text-xs text-yellow-400">(Submitted)</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleStartNew}
              className="w-full bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors"
            >
              Start New Configuration
            </button>
          </>
        )}
      </div>
    </Modal>
  );
};
