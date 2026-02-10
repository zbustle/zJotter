import React from 'react';
import { useSettingsStore } from '../../stores/settings-store';
import { ToggleItem } from './GeneralSection';

export const NotesSection: React.FC = () => {
  const autoPairBrackets = useSettingsStore((s) => s.autoPairBrackets);
  const saveGeolocation = useSettingsStore((s) => s.saveGeolocation);
  const resizeLargeImages = useSettingsStore((s) => s.resizeLargeImages);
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
        笔记设置
      </h2>

      <ToggleItem
        label="自动配对括号"
        description="自动配对花括号、圆括号、引号等"
        checked={autoPairBrackets}
        onChange={(v) => updateSetting('autoPairBrackets', v)}
      />
      <ToggleItem
        label="保存地理位置"
        description="在笔记中保存地理位置信息"
        checked={saveGeolocation}
        onChange={(v) => updateSetting('saveGeolocation', v)}
      />
      <ToggleItem
        label="缩小大尺寸图片"
        description="添加大尺寸图片前自动缩小到合适尺寸"
        checked={resizeLargeImages}
        onChange={(v) => updateSetting('resizeLargeImages', v)}
      />
    </div>
  );
};
