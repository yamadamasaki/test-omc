import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDiagram } from './useDiagram';

describe('useDiagram', () => {
  it('ノード追加: addNode後にノード数が増加し正しいプロパティを持つ', () => {
    const { result } = renderHook(() => useDiagram());

    act(() => {
      result.current.addNode('テスト');
    });

    expect(result.current.domainNodes).toHaveLength(1);
    expect(result.current.domainNodes[0].label).toBe('テスト');
    expect(result.current.domainNodes[0].id).toBeTruthy();
  });

  it('位置更新: updateNodePosition後にノードのx,yが更新される', () => {
    const { result } = renderHook(() => useDiagram());

    act(() => {
      result.current.addNode('位置テスト');
    });

    const nodeId = result.current.domainNodes[0].id;

    act(() => {
      result.current.updateNodePosition(nodeId, 300, 400);
    });

    const updated = result.current.domainNodes.find((n) => n.id === nodeId);
    expect(updated?.x).toBe(300);
    expect(updated?.y).toBe(400);
  });

  it('エッジ追加: addEdge後にエッジ数が増加し正しいsourceNodeId, targetNodeIdを持つ', () => {
    const { result } = renderHook(() => useDiagram());

    act(() => {
      result.current.addNode('ノードA');
      result.current.addNode('ノードB');
    });

    const [nodeA, nodeB] = result.current.domainNodes;

    act(() => {
      result.current.addEdge(nodeA.id, nodeB.id, 'テストエッジ');
    });

    expect(result.current.domainEdges).toHaveLength(1);
    expect(result.current.domainEdges[0].sourceNodeId).toBe(nodeA.id);
    expect(result.current.domainEdges[0].targetNodeId).toBe(nodeB.id);
  });
});
