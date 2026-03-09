import {
  ReactFlow,
  Background,
  Controls,
  ReactFlowProvider,
  NodeChange,
  EdgeChange,
  NodeTypes,
  EdgeTypes,
  Connection,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useDiagram } from '../hooks/useDiagram';
import { useCallback } from 'react';
import { CustomNode } from './CustomNode';
import { CustomEdge } from './CustomEdge';
import { Toolbar } from './Toolbar';
import { DiagramProvider } from '../context/DiagramContext';

const nodeTypes: NodeTypes = {
  custom: CustomNode,
};

const edgeTypes: EdgeTypes = {
  custom: CustomEdge,
};

function DiagramCanvasInner() {
  const diagram = useDiagram();
  const { nodes, edges, addNode, updateNodePosition, addEdge } = diagram;

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      changes.forEach((change) => {
        if (change.type === 'position' && change.position) {
          updateNodePosition(change.id, change.position.x, change.position.y);
        }
      });
    },
    [updateNodePosition]
  );

  const onEdgesChange = useCallback((_changes: EdgeChange[]) => {
    // エッジの変更は現状ドメイン状態で管理しているため、
    // React Flow の applyEdgeChanges は使わず変更を無視する
  }, []);

  const onConnect = useCallback(
    (connection: Connection) => {
      if (connection.source && connection.target) {
        addEdge(connection.source, connection.target);
      }
    },
    [addEdge]
  );

  const handleAddNode = useCallback(
    (label?: string) => {
      addNode(label);
    },
    [addNode]
  );

  return (
    <DiagramProvider value={diagram}>
      <div style={{ width: '100%', height: '100%', position: 'relative' }}>
        <Toolbar addNode={handleAddNode} />
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>
    </DiagramProvider>
  );
}

export function DiagramCanvas() {
  return (
    <ReactFlowProvider>
      <DiagramCanvasInner />
    </ReactFlowProvider>
  );
}
