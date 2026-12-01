'use client';

import { useState, type FC, type KeyboardEvent } from 'react';
import { Sparkles, Layers, SearchCode, BookOpen } from 'lucide-react';

import ThemeToggle from '@/components/ThemeToggle';

import GenerateSingleUUID from './GenerateSingleUUID';
import GenerateMultipleUUID from './GenerateMultipleUUID';
import UuidInspector from './UuidInspector';
import UuidReference from './UuidReference';

type WorkspaceTab = 'single' | 'bulk' | 'inspector' | 'specs';

const TABS: { id: WorkspaceTab; label: string; icon: typeof Sparkles; secondary?: boolean }[] = [
  { id: 'single', label: 'Single', icon: Sparkles },
  { id: 'bulk', label: 'Bulk', icon: Layers },
  { id: 'inspector', label: 'Validate & Decode', icon: SearchCode },
  { id: 'specs', label: 'Standards', icon: BookOpen, secondary: true },
];

const Home: FC = () => {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('single');

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % TABS.length;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = TABS.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      const nextTab = TABS[nextIndex];
      setActiveTab(nextTab.id);
      document.getElementById(`tab-${nextTab.id}`)?.focus();
    }
  };

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6 md:py-14">
      <header className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
            UUID Generator
          </h1>
          <ThemeToggle />
        </div>
        <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Generate cryptographically random v4 and time-ordered v7 UUIDs, export batches, or decode timestamps locally
          in your browser.
        </p>
      </header>

      <div className="flex flex-col gap-6">
        <div
          role="tablist"
          aria-label="UUID workbench modes"
          className="flex flex-nowrap items-center gap-1 overflow-x-auto border-b border-[var(--border-hairline)] whitespace-nowrap"
        >
          {TABS.map((tab, index) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative flex shrink-0 cursor-pointer items-center gap-2 px-2.5 py-3 text-sm font-medium transition-colors duration-150 sm:px-3.5 ${
                  tab.secondary ? 'sm:ml-auto' : ''
                } ${
                  isSelected
                    ? 'text-[var(--accent-text)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                <span>{tab.label}</span>
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-0.5 bg-[var(--accent-yellow)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div id={`panel-${activeTab}`} role="tabpanel" aria-labelledby={`tab-${activeTab}`} className="w-full">
          {activeTab === 'single' && <GenerateSingleUUID />}
          {activeTab === 'bulk' && <GenerateMultipleUUID />}
          {activeTab === 'inspector' && <UuidInspector />}
          {activeTab === 'specs' && <UuidReference />}
        </div>
      </div>
    </main>
  );
};

export default Home;
