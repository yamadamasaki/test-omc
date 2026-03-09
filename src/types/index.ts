export interface DiagramNode {
  id: string;
  x: number;
  y: number;
  label: string;
}

export interface DiagramEdge {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
  label: string;
}

export interface DiagramCanvas {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export type NodeData = { label: string };

export type EdgeData = {
  label: string;
  editingEdgeId: string | null;
  setEditingEdgeId: (id: string | null) => void;
  updateEdgeLabel: (id: string, label: string) => void;
};
