import React, { useState, useEffect } from 'react';
import { CheckSquare, Square, CheckCircle2 } from 'lucide-react';

const MIGRATION_CHECKLIST = [
  {
    id: 'nx-1',
    title: 'Provision Dedicated NEXVORA Firebase Project',
    description: 'Create a company-owned Firebase project separate from the legacy project before enabling live Admin CMS cloud reads.',
    completed: false,
  },
  {
    id: 'nx-2',
    title: 'Deploy Strict Firestore Security Rules',
    description: 'Restrict reads on leads, auditLogs, and users to verified NEXVORA admin custom claims; allow public create-only on leads.',
    completed: false,
  },
  {
    id: 'nx-3',
    title: 'Configure NEXVORA Environment Variables',
    description: 'Update .env VITE_FIREBASE_* keys to the new NEXVORA Firebase Web App credentials.',
    completed: false,
  },
  {
    id: 'nx-4',
    title: 'Replace Editable Showcase Placeholders',
    description: 'Update Featured Blueprints and Client Reviews placeholders with verified NEXVORA client engagements.',
    completed: false,
  },
];

export default function ChecklistView() {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('nexvora_admin_checklist');
      return saved ? JSON.parse(saved) : MIGRATION_CHECKLIST;
    } catch {
      return MIGRATION_CHECKLIST;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('nexvora_admin_checklist', JSON.stringify(items));
    } catch {
      // Ignored
    }
  }, [items]);

  const toggleItem = (id) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, completed: !it.completed } : it)));
  };

  const completedCount = items.filter((i) => i.completed).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
          NEXVORA Pre-Production &amp; Firebase Separation Checklist
        </h2>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
          {completedCount} of {items.length} separation tasks completed.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => toggleItem(item.id)}
            className="card"
            style={{
              padding: '16px 18px',
              background: 'var(--bg-surface-elevated)',
              border: item.completed ? '1px solid rgba(16, 185, 129, 0.35)' : '1px solid var(--border-subtle)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '14px',
            }}
          >
            <div style={{ paddingTop: '2px', color: item.completed ? '#10B981' : 'var(--text-muted)' }}>
              {item.completed ? <CheckSquare size={20} /> : <Square size={20} />}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.96rem', color: 'var(--text-primary)' }}>{item.title}</strong>
                {item.completed && (
                  <span style={{ fontSize: '0.74rem', color: '#10B981', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <CheckCircle2 size={13} /> Done
                  </span>
                )}
              </div>
              <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', margin: 0 }}>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
