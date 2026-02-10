import React from 'react';
import { useSettingsStore } from '../../stores/settings-store';
import { getAllThemes } from '../../assets/styles/themes/theme-manager';

interface FontOption {
  label: string;
  value: string;
}

const fontOptions: FontOption[] = [
  { label: '系统默认', value: 'system-ui' },
  { label: 'Inter', value: 'Inter' },
  { label: 'Georgia', value: 'Georgia' },
  { label: 'Merriweather', value: 'Merriweather' },
  { label: 'JetBrains Mono', value: 'JetBrains Mono' },
];

export const AppearanceSection: React.FC = () => {
  const themeId = useSettingsStore((s) => s.themeId);
  const setTheme = useSettingsStore((s) => s.setTheme);
  const fontSize = useSettingsStore((s) => s.fontSize);
  const setFontSize = useSettingsStore((s) => s.setFontSize);
  const fontFamily = useSettingsStore((s) => s.fontFamily);
  const setFontFamily = useSettingsStore((s) => s.setFontFamily);

  const themes = getAllThemes();

  return (
    <div>
      <h2
        style={{
          fontSize: 18,
          fontWeight: 600,
          color: 'var(--text-primary)',
          marginTop: 0,
          marginBottom: 20,
        }}
      >
        外观设置
      </h2>

      {/* Theme selection */}
      <div style={{ marginBottom: 28 }}>
        <div
          style={{
            fontSize: 14,
            fontWeight: 500,
            color: 'var(--text-primary)',
            marginBottom: 12,
          }}
        >
          主题
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 10,
          }}
        >
          {themes.map((theme) => {
            const isSelected = themeId === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() => setTheme(theme.id)}
                style={{
                  padding: 10,
                  borderRadius: 8,
                  border: isSelected
                    ? '2px solid var(--accent)'
                    : '1px solid var(--border)',
                  backgroundColor: 'var(--bg-secondary)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'border-color 0.15s, background-color 0.15s',
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.backgroundColor = 'var(--bg-hover)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
                  }
                }}
              >
                {/* Color preview */}
                <div
                  style={{
                    width: '100%',
                    height: 32,
                    borderRadius: 4,
                    backgroundColor: theme.colors.bgPrimary,
                    marginBottom: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      backgroundColor: theme.colors.accent,
                    }}
                  />
                </div>
                {/* Theme name and badge */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 4,
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {theme.name}
                  </span>
                  <span
                    style={{
                      fontSize: 10,
                      padding: '1px 6px',
                      borderRadius: 4,
                      backgroundColor: theme.type === 'dark'
                        ? 'rgba(255, 255, 255, 0.1)'
                        : 'rgba(0, 0, 0, 0.06)',
                      color: 'var(--text-muted)',
                      flexShrink: 0,
                    }}
                  >
                    {theme.type === 'dark' ? '深色' : '浅色'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Font size slider */}
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}
        >
          <span
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: 'var(--text-primary)',
            }}
          >
            字体大小
          </span>
          <span
            style={{
              fontSize: 13,
              color: 'var(--accent)',
              fontWeight: 600,
              minWidth: 36,
              textAlign: 'right',
            }}
          >
            {fontSize}px
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>12</span>
          <input
            type="range"
            min={12}
            max={24}
            step={1}
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            style={{
              flex: 1,
              height: 4,
              accentColor: 'var(--accent)',
              cursor: 'pointer',
            }}
          />
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>24</span>
        </div>
      </div>

      {/* Font family dropdown */}
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontSize: 14,
            fontWeight: 500,
            color: 'var(--text-primary)',
            marginBottom: 10,
          }}
        >
          字体
        </div>
        <select
          value={fontFamily}
          onChange={(e) => setFontFamily(e.target.value)}
          style={{
            width: '100%',
            padding: '8px 12px',
            borderRadius: 6,
            border: '1px solid var(--border)',
            backgroundColor: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
            fontSize: 13,
            cursor: 'pointer',
            outline: 'none',
            appearance: 'auto',
          }}
        >
          {fontOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
