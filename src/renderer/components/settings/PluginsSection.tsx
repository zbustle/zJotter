import React from 'react';

export const PluginsSection: React.FC = () => {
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
        插件管理
      </h2>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: 300,
          gap: 16,
        }}
      >
        <div style={{ fontSize: 56, lineHeight: 1 }}>🧩</div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 600,
            color: 'var(--text-primary)',
          }}
        >
          插件系统即将推出
        </div>
        <div
          style={{
            fontSize: 14,
            color: 'var(--text-muted)',
          }}
        >
          敬请期待更多扩展功能
        </div>
      </div>
    </div>
  );
};
