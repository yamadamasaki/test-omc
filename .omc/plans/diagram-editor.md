# FigJamライク ダイアグラムエディタ 実装計画

**作成日:** 2026-03-08
**改訂日:** 2026-03-08
**ステータス:** APPROVED（Planner→Architect→Critic コンセンサス達成 / 反復2回）

---

## RALPLAN-DR Summary

### Principles（5個）

1. **最小実行可能性** - 仕様に定義された5つの受け入れ基準を満たす最小構成で実装する
2. **依存関係の最小化** - ビルドツールやフレームワークの複雑さを必要最小限に抑える
3. **即座に動作確認可能** - `npm run dev` 一発でブラウザ確認できる状態を維持する
4. **データモデル駆動** - Ontology（Node, Edge, Canvas）を先に定義し、UIはそれに従う
5. **観察可能性** - OMC評価目的のため、実装過程が追跡しやすい粒度で進める

### Decision Drivers（上位3個）

1. **開発速度** - 評価目的のため、迅速に動作するプロトタイプを得ることが最優先
2. **Canvas操作の実装容易性** - ドラッグ、ノード接続などのインタラクションを少ないコードで実現できること
3. **セットアップの軽さ** - 空リポジトリから最短で開発開始できること

### Viable Options（2個）

#### Option A: React + React Flow（推奨）

- **概要:** Vite + React + React Flow ライブラリを使用
- **Pros:**
  - React Flowがノード/エッジ/ドラッグ/接続をほぼ標準機能として提供
  - カスタムノード・エッジの定義が容易
  - TypeScriptとの親和性が高い
  - 広く使われており、ドキュメントが充実
- **Cons:**
  - React Flow自体の依存サイズがやや大きい
  - 「自作」の割合が少なく、OMC評価としてのコード量が少なくなる可能性

#### Option B: Vanilla TypeScript + HTML Canvas / SVG

- **概要:** フレームワーク不使用、SVG要素を直接操作して実装
- **Pros:**
  - 依存ゼロ、完全自作で評価向きのコード量になる
  - バンドルサイズが極小
  - Canvas/SVGの学習教材としても有用
- **Cons:**
  - ドラッグ&ドロップ、ヒットテスト、接続線の計算を全て自前実装する必要がある
  - 開発時間がOption Aの2-3倍になる見込み
  - エッジケース（重なり、リサイズ等）の処理が煩雑

### ADR: 技術選択

- **Decision:** Option A（React + React Flow）を採用
- **Drivers:** 開発速度が最優先、Canvas操作の実装容易性
- **Alternatives considered:** Vanilla TS + SVG（Option B）
- **Why chosen:** 受け入れ基準の5項目全てがReact Flowの標準機能でカバーでき、評価目的の「プロセス観察」にはコード品質と構造の方がコード量より重要
- **Consequences:** React Flowへの依存が生まれる。ただしシンプルなラッパーとして使うため、ロックインリスクは低い
- **Follow-ups:** なし

---

## 技術スタック

| 区分 | 選択 | 理由 |
|------|------|------|
| ランタイム | Node.js | 標準的な開発環境 |
| ビルドツール | Vite | 高速、設定最小 |
| フレームワーク | React 18 + TypeScript | 型安全性、コンポーネント設計 |
| ダイアグラム | React Flow (@xyflow/react) | ノード/エッジ/ドラッグを標準提供 |
| テスト | Vitest | Viteネイティブ、高速、設定最小 |
| スタイリング | CSS Modules | シンプル、追加依存なし |

## ディレクトリ構造

```
/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── src/
│   ├── main.tsx                  # エントリーポイント
│   ├── App.tsx                   # アプリルート
│   ├── App.module.css            # アプリスタイル
│   ├── types/
│   │   └── index.ts              # Node, Edge, Canvas 型定義
│   ├── components/
│   │   ├── DiagramCanvas.tsx     # React Flowラッパー（メインキャンバス）
│   │   ├── DiagramCanvas.module.css
│   │   ├── CustomNode.tsx        # カスタムノードコンポーネント
│   │   ├── CustomNode.module.css
│   │   ├── CustomEdge.tsx        # ラベル付きカスタムエッジ
│   │   ├── Toolbar.tsx           # ノード追加ボタン等のツールバー
│   │   └── Toolbar.module.css
│   └── hooks/
│       ├── useDiagram.ts         # Canvas状態管理カスタムフック
│       └── useDiagram.test.ts    # useDiagramのユニットテスト（Vitest）
```

---

## 実装ステップ

### Step 1: プロジェクトセットアップ

**作業内容:**
- Vite + React + TypeScript プロジェクトの初期化
- React Flow (`@xyflow/react`) のインストール
- Vitest のインストールとテスト設定（`vite.config.ts` に `test` セクション追加）
- `tsconfig.json`、`vite.config.ts` の設定
- 不要なボイラープレートの削除

**対象ファイル:**
- `package.json`
- `tsconfig.json`
- `vite.config.ts`
- `index.html`
- `src/main.tsx`

**受け入れ基準:**
- [ ] `npm run dev` でブラウザに空のページが表示される
- [ ] TypeScriptのコンパイルエラーがない
- [ ] `npx vitest run` が正常に実行できる（テストケースはまだ0件でよい）

---

### Step 2: データモデル・Adapterパターン・Canvas基盤

**作業内容:**
- ドメイン型（`DiagramNode`, `DiagramEdge`）をOntologyに基づき `src/types/index.ts` に定義する
  - `DiagramNode`: `id`, `x`, `y`, `label`
  - `DiagramEdge`: `id`, `sourceNodeId`, `targetNodeId`, `label`
- React Flow型への変換関数（adapterパターン）を `useDiagram.ts` 内に実装する
  - `toReactFlowNode(node: DiagramNode): Node` — ドメイン型からReact Flow型への変換
  - `fromReactFlowNode(node: Node): DiagramNode` — React Flow型からドメイン型への逆変換
  - `toReactFlowEdge(edge: DiagramEdge): Edge` / `fromReactFlowEdge(edge: Edge): DiagramEdge` — エッジの双方向変換
- `useDiagram` フックの実装（状態管理: ノード追加、エッジ追加、位置更新）
  - 内部状態はドメイン型（`DiagramNode[]`, `DiagramEdge[]`）で保持し、React Flowへの受け渡し時にadapterで変換する
- `DiagramCanvas` コンポーネント（React Flowの初期化、空のキャンバス表示）
- `App.tsx` でCanvasをマウント

**対象ファイル:**
- `src/types/index.ts`
- `src/hooks/useDiagram.ts`
- `src/components/DiagramCanvas.tsx`
- `src/components/DiagramCanvas.module.css`
- `src/App.tsx`
- `src/App.module.css`

**受け入れ基準:**
- [ ] ブラウザにReact Flowのキャンバス（グリッド背景）が表示される
- [ ] ドメイン型（`DiagramNode`, `DiagramEdge`）がOntologyと一致する
- [ ] adapter関数（`toReactFlowNode` / `fromReactFlowNode` 等）が `useDiagram.ts` に実装されている
- [ ] `useDiagram` フックの内部状態がドメイン型で管理されている

---

### Step 3: ノード操作（追加・ドラッグ移動）とユニットテスト

**作業内容:**
- `CustomNode` コンポーネントの実装（ラベル表示、接続ハンドル付き）
- `Toolbar` コンポーネント（「ノード追加」ボタン）
- ノード追加ロジック（クリックでキャンバス中央付近にノード生成）
- ドラッグ移動（React Flow標準機能の有効化）
- `useDiagram.test.ts` の作成（Vitestによるユニットテスト）
  - テストケース1: ノード追加 — `addNode()` 呼び出し後にノード配列の要素数が増加し、正しいプロパティを持つこと
  - テストケース2: 位置更新 — `updateNodePosition()` 呼び出し後にノードの `x`, `y` が更新されること
  - テストケース3: エッジ追加 — `addEdge()` 呼び出し後にエッジ配列の要素数が増加し、正しい `sourceNodeId`, `targetNodeId` を持つこと

**対象ファイル:**
- `src/components/CustomNode.tsx`
- `src/components/CustomNode.module.css`
- `src/components/Toolbar.tsx`
- `src/components/Toolbar.module.css`
- `src/hooks/useDiagram.ts`（ノード追加ロジック追加）
- `src/hooks/useDiagram.test.ts`（新規作成）
- `src/components/DiagramCanvas.tsx`（CustomNode登録）

**受け入れ基準:**
- [ ] ツールバーの「ノード追加」ボタンでキャンバスにノードが出現する
- [ ] ノードをマウスドラッグで自由に移動できる
- [ ] ノードにラベルが表示される
- [ ] `npx vitest run` で3件のテストケース（ノード追加・位置更新・エッジ追加）が全てパスする

---

### Step 4: エッジ操作（接続・インラインラベル入力）

**作業内容:**
- `CustomEdge` コンポーネント（ラベル表示付きエッジ、インラインテキスト入力対応）
- ノード間のエッジ接続（ハンドルからのドラッグ接続、React Flow標準機能）
- エッジ作成時のラベル入力: **インライン入力**で実装する（`window.prompt` は使用しない）
  - エッジ接続直後にエッジ上にテキスト入力フィールドを表示し、Enter or フォーカスアウトで確定
- `useDiagram` フックにエッジ追加/ラベル編集ロジック追加

**対象ファイル:**
- `src/components/CustomEdge.tsx`
- `src/hooks/useDiagram.ts`（エッジ追加・ラベル編集ロジック追加）
- `src/components/DiagramCanvas.tsx`（CustomEdge登録、onConnect設定）

**受け入れ基準:**
- [ ] ノードのハンドルからドラッグして別ノードに接続できる
- [ ] 接続時にエッジ上にインラインテキスト入力フィールドが表示され、ラベルを入力できる
- [ ] Enter またはフォーカスアウトでラベルが確定される
- [ ] エッジ上にラベルテキストが表示される

---

### Step 5: 仕上げと動作確認

**作業内容:**
- UIの調整（キャンバスサイズ、ノードの見た目、ツールバー配置）
- エッジラベルのダブルクリック編集対応
- ノードラベルの編集対応（ダブルクリック）
- 全受け入れ基準の手動テスト実施
- CLAUDE.md の更新（ビルド・起動コマンドの記載）

**対象ファイル:**
- 既存の全コンポーネントの微調整
- `CLAUDE.md`

**受け入れ基準:**
- [ ] キャンバス上にノードを追加できる
- [ ] ノードをドラッグで自由移動できる
- [ ] 2つのノード間にエッジ（線）を引ける
- [ ] エッジにラベル（テキスト）を付けられる
- [ ] ノードラベルをダブルクリックで編集できる
- [ ] エッジラベルをダブルクリックで編集できる
- [ ] `npx vitest run` で全テストがパスする
- [ ] ブラウザで `npm run dev` → localhost で動作確認できる

---

## テスト方法

| テスト種別 | 方法 | 備考 |
|-----------|------|------|
| ユニットテスト | `npx vitest run` | `useDiagram` フックの状態管理ロジックを検証 |
| 動作確認 | `npm run dev` でブラウザ手動確認 | UI操作の検証手段 |
| ビルド確認 | `npm run build` が成功すること | TypeScriptエラーの検出 |
| 型チェック | `npx tsc --noEmit` | コンパイルエラーがないこと |

### ユニットテスト詳細（`src/hooks/useDiagram.test.ts`）

| テストケース | 検証内容 |
|-------------|----------|
| ノード追加 | `addNode()` 呼び出し後にノード配列の要素数が増加し、正しいプロパティ（id, x, y, label）を持つ |
| 位置更新 | `updateNodePosition()` 呼び出し後にノードの `x`, `y` が指定値に更新される |
| エッジ追加 | `addEdge()` 呼び出し後にエッジ配列の要素数が増加し、正しい `sourceNodeId`, `targetNodeId` を持つ |

## 受け入れ基準の検証方法

| 基準 | 検証手順 |
|------|----------|
| ノード追加 | ツールバーの「ノード追加」ボタンをクリック → キャンバスにノードが出現 |
| ドラッグ移動 | ノードをマウスでドラッグ → 位置が変わる |
| エッジ接続 | ノードのハンドル(接続点)からドラッグ → 別ノードにドロップ → 線が引かれる |
| エッジラベル | エッジ作成時にインライン入力フィールドが表示 → テキスト入力 → Enter で確定 → エッジ上にテキスト表示 |
| ダブルクリック編集 | ノード/エッジのラベルをダブルクリック → インライン編集フィールドが表示 → 編集 → 確定 |
| ユニットテスト | `npx vitest run` → 3件のテストケースが全てパス |
| ブラウザ動作 | `npm run dev` → ブラウザでlocalhost表示 → 上記操作が全て可能 |

---

## 見積もり

- **ステップ数:** 5
- **推定ファイル数:** 約16ファイル（テストファイル含む）
- **推定複雑度:** LOW（React Flowが重い処理を担当するため）
