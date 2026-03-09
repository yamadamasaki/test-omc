# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

The official language of this repository is Japanese.

## Project: FigJamライク ダイアグラムエディタ

### 技術スタック
- React 18 + TypeScript + Vite
- @xyflow/react（ダイアグラム）
- Vitest + @testing-library/react（テスト）

### コマンド
- 開発サーバー起動: `npm run dev`
- ビルド: `npm run build`
- テスト: `npm test` または `npx vitest run`
- 型チェック: `npx tsc -b`

### アーキテクチャ
- `src/types/index.ts`: ドメイン型（DiagramNode, DiagramEdge）
- `src/hooks/useDiagram.ts`: 状態管理 + Adapterパターン
- `src/context/DiagramContext.tsx`: React Context
- `src/components/`: UI コンポーネント
