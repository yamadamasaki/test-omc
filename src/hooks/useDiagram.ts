import { useState, useCallback, useRef, useMemo } from 'react';
import { Node, Edge } from '@xyflow/react';
import { DiagramNode, DiagramEdge, NodeData, EdgeData } from '../types';

function toReactFlowNode(node: DiagramNode): Node<NodeData> {
  return {
    id: node.id,
    type: 'custom',
    position: { x: node.x, y: node.y },
    data: { label: node.label },
  };
}

function fromReactFlowNode(node: Node<NodeData>): DiagramNode {
  return {
    id: node.id,
    x: node.position.x,
    y: node.position.y,
    label: node.data.label,
  };
}

function toReactFlowEdge(edge: DiagramEdge): Edge<EdgeData> {
  return {
    id: edge.id,
    source: edge.sourceNodeId,
    target: edge.targetNodeId,
    label: edge.label,
    type: 'custom',
    data: {
      label: edge.label,
      editingEdgeId: null,
      setEditingEdgeId: () => {},
      updateEdgeLabel: () => {},
    },
  };
}

function fromReactFlowEdge(edge: Edge<EdgeData>): DiagramEdge {
  return {
    id: edge.id,
    sourceNodeId: edge.source,
    targetNodeId: edge.target,
    label: edge.data?.label ?? '',
  };
}

export function useDiagram() {
  const [domainNodes, setDomainNodes] = useState<DiagramNode[]>([]);
  const [domainEdges, setDomainEdges] = useState<DiagramEdge[]>([]);
  const [editingEdgeId, setEditingEdgeId] = useState<string | null>(null);

  const nodeCounterRef = useRef(0);
  const edgeCounterRef = useRef(0);

  const addNode = useCallback((label = 'New Node') => {
    nodeCounterRef.current += 1;
    const count = nodeCounterRef.current;
    const newNode: DiagramNode = {
      id: `node-${count}`,
      x: 100 + count * 20,
      y: 100 + count * 20,
      label,
    };
    setDomainNodes((prev) => [...prev, newNode]);
  }, []);

  const updateNodePosition = useCallback((id: string, x: number, y: number) => {
    setDomainNodes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, x, y } : n))
    );
  }, []);

  const updateEdgeLabel = useCallback((id: string, label: string) => {
    setDomainEdges((prev) =>
      prev.map((e) => (e.id === id ? { ...e, label } : e))
    );
  }, []);

  const addEdge = useCallback(
    (sourceNodeId: string, targetNodeId: string, label = '') => {
      edgeCounterRef.current += 1;
      const count = edgeCounterRef.current;
      const newEdge: DiagramEdge = {
        id: `edge-${count}`,
        sourceNodeId,
        targetNodeId,
        label,
      };
      setDomainEdges((prev) => [...prev, newEdge]);
      setEditingEdgeId(`edge-${count}`);
    },
    []
  );

  const updateNodeLabel = useCallback((id: string, label: string) => {
    setDomainNodes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, label } : n))
    );
  }, []);

  const nodes = useMemo(() => domainNodes.map(toReactFlowNode), [domainNodes]);
  const edges = useMemo(() => domainEdges.map(toReactFlowEdge), [domainEdges]);

  return {
    nodes,
    edges,
    domainNodes,
    domainEdges,
    editingEdgeId,
    setEditingEdgeId,
    addNode,
    updateNodePosition,
    addEdge,
    updateEdgeLabel,
    updateNodeLabel,
    // expose adapter functions for testing
    toReactFlowNode,
    fromReactFlowNode,
    toReactFlowEdge,
    fromReactFlowEdge,
  };
}
