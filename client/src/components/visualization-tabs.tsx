import { Button } from '@/components/ui/button';

interface VisualizationTabsProps {
  activeTab: 'variables' | 'stack' | 'heap' | 'complexity' | 'ai';
  onTabChange: (tab: 'variables' | 'stack' | 'heap' | 'complexity' | 'ai') => void;
}

export default function VisualizationTabs({ activeTab, onTabChange }: VisualizationTabsProps) {
  const tabs = [
    { id: 'variables' as const, label: 'Variables' },
    { id: 'stack' as const, label: 'Call Stack' },
    { id: 'heap' as const, label: 'Heap Graph' },
    { id: 'complexity' as const, label: 'Complexity' },
    { id: 'ai' as const, label: 'AI Assistant' },
  ];

  return (
    <div className="border-b border-macos-gray-200 dark:border-macos-gray-800 macos-vibrancy">
      <nav className="flex space-x-8 px-6 py-3" aria-label="Tabs" data-testid="visualization-tabs">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            variant="ghost"
            onClick={() => onTabChange(tab.id)}
            className={`pb-3 px-1 text-sm font-medium border-b-2 ${
              activeTab === tab.id
                ? 'text-blue-600 dark:text-blue-400 border-blue-600 dark:border-blue-400'
                : 'text-macos-gray-500 dark:text-macos-gray-400 hover:text-macos-gray-700 dark:hover:text-macos-gray-200 border-transparent'
            }`}
            data-testid={`tab-${tab.id}`}
          >
            {tab.label}
          </Button>
        ))}
      </nav>
    </div>
  );
}
