import { useRef, useEffect } from 'react';
import { BaseEdge, getBezierPath, EdgeProps, Edge } from '@xyflow/react';
import { useDiagramContext } from '../context/DiagramContext';
import { EdgeData } from '../types';

export function CustomEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}: EdgeProps<Edge<EdgeData>>) {
  const { editingEdgeId, setEditingEdgeId, updateEdgeLabel } = useDiagramContext();
  const inputRef = useRef<HTMLInputElement>(null);

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const isEditing = editingEdgeId === id;
  const label = data?.label ?? '';

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleConfirm = (value: string) => {
    updateEdgeLabel(id, value);
    setEditingEdgeId(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleConfirm(e.currentTarget.value);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    handleConfirm(e.currentTarget.value);
  };

  const handleDoubleClick = () => {
    setEditingEdgeId(id);
  };

  return (
    <>
      <BaseEdge path={edgePath} />
      <foreignObject
        width={120}
        height={40}
        x={labelX - 60}
        y={labelY - 20}
        style={{ overflow: 'visible', pointerEvents: 'all' }}
        onDoubleClick={handleDoubleClick}
      >
        {isEditing ? (
          <input
            ref={inputRef}
            defaultValue={label}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            style={{
              width: '120px',
              height: '28px',
              fontSize: '12px',
              textAlign: 'center',
              border: '1px solid #3b82f6',
              borderRadius: '4px',
              outline: 'none',
              background: '#fff',
              padding: '0 4px',
            }}
          />
        ) : label ? (
          <div
            style={{
              width: '120px',
              height: '28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: '4px',
              padding: '0 4px',
              cursor: 'pointer',
            }}
          >
            {label}
          </div>
        ) : null}
      </foreignObject>
    </>
  );
}
