import React from 'react';
import { useSettingsStore } from '../../stores/settings-store';

interface ToggleItemProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}

export const ToggleSwitch: React.FC<{ checked: boolean; onChange: (v: boolean) => void }> = ({
  checked,
  onChange,
}) => {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      style={{
        position: 'relative',
        width: 40,
        height: 22,
        borderRadius: 11,
        border: 'none',
        padding: 0,
        cursor: 'pointer',
        backgroundColor: checked ? 'var(--accent)' : 'var(--border)',
        transition: 'background-color 0.2s ease',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 2,
          left: checked ? 20 : 2,
          width: 18,
          height: 18,
          borderRadius: '50%',
          backgroundColor: '#ffffff',
          transition: 'left 0.2s ease',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2)',
        }}
      />
    </button>
  );
};

export const ToggleItem: React.FC<ToggleItemProps> = ({ label, description, checked, onChange }) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 0',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ flex: 1, marginRight: 16 }}>
        <div
          style={{
            fontSize: 14,
            fontWeight: 500,
            color: 'var(--text-primary)',
            marginBottom: 2,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontSize: 12,
            color: 'var(--text-muted)',
            lineHeight: 1.4,
          }}
        >
          {description}
        </div>
      </div>
      <ToggleSwitch checked={checked} onChange={onChange} />
    </div>
  );
};

export const GeneralSection: React.FC = () => {
  const showTrayIcon = useSettingsStore((s) => s.showTrayIcon);
  const autoCheckUpdates = useSettingsStore((s) => s.autoCheckUpdates);
  const preReleaseUpdates = useSettingsStore((s) => s.preReleaseUpdates);
  const autoCrashReport = useSettingsStore((s) => s.autoCrashReport);
  const updateSetting = useSettingsStore((s) => s.updateSetting);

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
        常规设置
      </h2>

      <ToggleItem
        label="显示托盘图标"
        description="允许应用在后台运行，减少同步冲突"
        checked={showTrayIcon}
        onChange={(v) => updateSetting('showTrayIcon', v)}
      />
      <ToggleItem
        label="自动检查更新"
        description="启动时自动检查新版本"
        checked={autoCheckUpdates}
        onChange={(v) => updateSetting('autoCheckUpdates', v)}
      />
      <ToggleItem
        label="获取预发行版本"
        description="在检查更新时包含预发行版本"
        checked={preReleaseUpdates}
        onChange={(v) => updateSetting('preReleaseUpdates', v)}
      />
      <ToggleItem
        label="自动上传崩溃报告"
        description="遇到崩溃时自动发送报告，需重启生效"
        checked={autoCrashReport}
        onChange={(v) => updateSetting('autoCrashReport', v)}
      />
    </div>
  );
};
