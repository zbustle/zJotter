import React, { useCallback, useEffect, useState } from 'react';
import { useUIStore } from '../../stores/ui-store';
import { GeneralSection } from './GeneralSection';
import { AppearanceSection } from './AppearanceSection';
import { NotesSection } from './NotesSection';
import { StorageSection } from './StorageSection';
import { PluginsSection } from './PluginsSection';

type SectionId = 'general' | 'appearance' | 'notes' | 'storage' | 'plugins';

interface SectionDef {
  id: SectionId;
  label: string;
  icon: string;
}

const sections: SectionDef[] = [
  { id: 'general', label: '常规', icon: '⚙️' },
  { id: 'appearance', label: '外观', icon: '🎨' },
  { id: 'notes', label: '笔记', icon: '📝' },
  { id: 'storage', label: '存储', icon: '💾' },
  { id: 'plugins', label: '插件', icon: '🧩' },
];

const sectionComponents: Record<SectionId, React.FC> = {
  general: GeneralSection,
  appearance: AppearanceSection,
  notes: NotesSection,
  storage: StorageSection,
  plugins: PluginsSection,
};

export const SettingsDialog: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>('general');
  const setShowPreferences = useUIStore((s) => s.setShowPreferences);

  const handleClose = useCallback(() => {
    setShowPreferences(false);
  }, [setShowPreferences]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleClose]);

  const ActiveComponent = sectionComponents[activeSection];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
      }}
      onClick={handleClose}
    >
      <div
        style={{
          width: 700,
          height: 500,
          borderRadius: 12,
          overflow: 'hidden',
          display: 'flex',
          backgroundColor: 'var(--bg-primary)',
          border: '1px solid var(--border)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            zIndex: 10,
            width: 28,
            height: 28,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 6,
            border: 'none',
            background: 'transparent',
            color: 'var(--text-muted)',
            fontSize: 16,
            cursor: 'pointer',
            transition: 'background-color 0.15s, color 0.15s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--bg-hover)';
            e.currentTarget.style.color = 'var(--text-primary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = 'var(--text-muted)';
          }}
        >
          ✕
        </button>

        {/* Sidebar */}
        <div
          style={{
            width: 180,
            flexShrink: 0,
            backgroundColor: 'var(--bg-sidebar)',
            borderRight: '1px solid var(--border)',
            padding: '16px 0',
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          <div
            style={{
              padding: '8px 20px 16px',
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--text-muted)',
              letterSpacing: '0.02em',
            }}
          >
            设置
          </div>
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 20px',
                  margin: '0 8px',
                  borderRadius: 6,
                  border: 'none',
                  background: isActive ? 'var(--bg-selected)' : 'transparent',
                  color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                  fontSize: 14,
                  fontWeight: isActive ? 600 : 400,
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'background-color 0.15s, color 0.15s',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'var(--bg-hover)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                <span style={{ fontSize: 16 }}>{section.icon}</span>
                <span>{section.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content area */}
        <div
          style={{
            flex: 1,
            overflow: 'auto',
            padding: '24px 32px',
          }}
        >
          <ActiveComponent />
        </div>
      </div>
    </div>
  );
};
