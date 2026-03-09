import { useState, useRef, useEffect, useCallback } from 'react';
import { Handle, Position, NodeProps, Node } from '@xyflow/react';
import styles from './CustomNode.module.css';
import { useDiagramContext } from '../context/DiagramContext';
import { NodeData } from '../types';

export function CustomNode({ id, data }: NodeProps<Node<NodeData>>) {
  const label = data.label;
  const { updateNodeLabel } = useDiagramContext();

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(label);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  // ラベルが外部から変わったとき draft を同期
  useEffect(() => {
    if (!editing) {
      setDraft(label);
    }
  }, [label, editing]);

  const commit = useCallback(() => {
    const trimmed = draft.trim();
    const next = trimmed.length > 0 ? trimmed : label;
    updateNodeLabel(id, next);
    setDraft(next);
    setEditing(false);
  }, [draft, id, label, updateNodeLabel]);

  const handleDoubleClick = useCallback(() => {
    setDraft(label);
    setEditing(true);
  }, [label]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        commit();
      } else if (e.key === 'Escape') {
        setDraft(label);
        setEditing(false);
      }
    },
    [commit, label]
  );

  return (
    <div className={styles.node}>
      <Handle type="target" position={Position.Top} />
      <Handle type="target" position={Position.Left} />
      {editing ? (
        <input
          ref={inputRef}
          className={styles.input}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <span className={styles.label} onDoubleClick={handleDoubleClick}>
          {label}
        </span>
      )}
      <Handle type="source" position={Position.Bottom} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
