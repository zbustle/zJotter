import React, { useEffect, useState } from 'react';

export const StorageSection: React.FC = () => {
  const [dbPath, setDbPath] = useState('');

  useEffect(() => {
    window.api.getDbPath().then((path: string) => setDbPath(path));
  }, []);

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
        存储设置
      </h2>

      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontSize: 14,
            fontWeight: 500,
            color: 'var(--text-primary)',
            marginBottom: 8,
          }}
        >
          数据库路径
        </div>
        <div
          style={{
            fontSize: 12,
            color: 'var(--text-muted)',
            marginBottom: 10,
            lineHeight: 1.4,
          }}
        >
          所有笔记数据存储在此 SQLite 数据库文件中
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <input
            type="text"
            readOnly
            value={dbPath}
            style={{
              flex: 1,
              padding: '8px 12px',
              borderRadius: 6,
              border: '1px solid var(--border)',
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-secondary)',
              fontSize: 12,
              fontFamily: 'monospace',
              outline: 'none',
            }}
          />
          <button
            onClick={() => {
              if (dbPath) navigator.clipboard.writeText(dbPath);
            }}
            style={{
              padding: '8px 14px',
              borderRadius: 6,
              border: '1px solid var(--border)',
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              fontSize: 12,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'background-color 0.15s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-hover)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
            }}
          >
            复制路径
          </button>
        </div>
      </div>

      <div
        style={{
          padding: 16,
          borderRadius: 8,
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
        }}
      >
        <div
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: 'var(--text-primary)',
            marginBottom: 8,
          }}
        >
          数据安全提示
        </div>
        <ul
          style={{
            fontSize: 12,
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            margin: 0,
            paddingLeft: 16,
          }}
        >
          <li>建议定期备份数据库文件</li>
          <li>请勿在应用运行时手动修改数据库</li>
          <li>数据库使用 WAL 模式，可能存在 .db-wal 和 .db-shm 辅助文件</li>
        </ul>
      </div>
    </div>
  );
};
