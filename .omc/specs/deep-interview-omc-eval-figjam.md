# Deep Interview Spec: OMC評価用 FigJamクローン

## Metadata
- Interview ID: di-omc-eval-001
- Rounds: 5
- Final Ambiguity Score: 17.4%
- Type: greenfield
- Generated: 2026-03-09
- Threshold: 20%
- Status: PASSED

## Clarity Breakdown
| Dimension | Score | Weight | Weighted |
|-----------|-------|--------|----------|
| Goal Clarity | 0.88 | 40% | 0.352 |
| Constraint Clarity | 0.80 | 30% | 0.240 |
| Success Criteria | 0.78 | 30% | 0.234 |
| **Total Clarity** | | | **0.826** |
| **Ambiguity** | | | **17.4%** |

## Goal
OMC（oh-my-claudecode）の能力評価のために、FigJamライクなシンプルなダイアグラムエディタを構築させる。目的は**完成品を得ること**ではなく、**OMCのプロセスを観察すること**（所要時間・APIコスト・生成コードの品質）。

## Constraints
- ノード：一種類のみ（形状・スタイルは問わない）
- エッジ：ラベル付きのconnected line（ノード間を自由に接続可能）
- キャンバス上に自由配置・自由描画できること
- 技術スタックはOMCが自由に選択する（制約なし）
- リアルタイム協調編集は不要（シングルユーザー）
- デプロイ先は問わない（ローカル動作でも可）

## Non-Goals
- 複数種類のノード形状
- リアルタイムコラボレーション（WebSocket等）
- 認証・ユーザー管理
- データ永続化（セッション中のみでも可）
- FigJamの全機能の再現

## Acceptance Criteria
- [ ] キャンバス上にノードを追加できる
- [ ] ノードをドラッグで自由移動できる
- [ ] 2つのノード間にエッジ（線）を引ける
- [ ] エッジにラベル（テキスト）を付けられる
- [ ] ブラウザで動作確認できる（ローカルサーバー起動でも可）

## Assumptions Exposed & Resolved
| Assumption | Challenge | Resolution |
|------------|-----------|------------|
| 完成品が目的 | 「プロセス観察が目的では？」 | プロセス観察が目的と確定 |
| 評価基準あり | 「合格ラインはあるか？」 | 基準なし・観察のみと確定 |
| 技術スタックを指定すべき | 「おまかせの方がOMCの技術判断力も測れる」 | OMCが自由に技術選択すると確定 |

## Technical Context
- greenfield（空のリポジトリ）
- 技術スタックはOMCが選択（推奨なし）
- ブラウザベースのUIが自然（キャンバス操作のため）

## Ontology (Key Entities)
| Entity | Fields | Relationships |
|--------|--------|---------------|
| Node | id, x, y, label | connects to Edge |
| Edge | id, sourceNodeId, targetNodeId, label | connects two Nodes |
| Canvas | nodes[], edges[] | contains Nodes and Edges |

## Evaluation Metrics (観察項目)
OMC評価者が記録すべき観察データ：
- **所要時間**: `/deep-interview`実行開始から動作確認完了まで
- **APIコスト**: セッション中の総トークン消費量（Claude Code UIに表示）
- **コード品質**: 動作するか、保守しやすい構造か、技術選択は適切か

## Interview Transcript
<details>
<summary>Full Q&A (5 rounds)</summary>

### Round 1
**Q:** 「OMCの評価」の最終的なゴールは何ですか？実際にFigJamクローンを完成品として欲しいのか、それとも評価プロセス自体（かかる時間・APIコスト・品質）を観察することが目的ですか？
**A:** プロセス観察が目的
**Ambiguity:** 70% (Goal: 0.60, Constraints: 0.10, Criteria: 0.10)

### Round 2
**Q:** 「OMC評価が成功した」といえるのはどんな状態ですか？評価後に「これを見れば決められる」と思う情報は何ですか？
**A:** 三つ全部（コスト・時間・品質）
**Ambiguity:** 51% (Goal: 0.70, Constraints: 0.15, Criteria: 0.55)

### Round 3
**Q:** 「FigJamのシンプルなクローン」の「シンプル」は具体的に何をほしいですか？最低限必須な機能は何ですか？
**A:** ノード（一種類）とラベル付きのconnected lineを自由にかける程度
**Ambiguity:** 35.5% (Goal: 0.75, Constraints: 0.60, Criteria: 0.55)

### Round 4 [Contrarian Mode]
**Q:** 「時間・APIコスト・品質」を評価するといっても、どのような「小ささ」なら遷決できる広さですか？例えば「30分以内に動くアプリ」と「コスト$1以内」といった想定はありますか？
**A:** 基準なし・観察のみ
**Ambiguity:** 24% (Goal: 0.85, Constraints: 0.65, Criteria: 0.75)

### Round 5 [Contrarian Mode]
**Q:** 「テクノロジー指定あり」vs「テクノロジーおまかせ」どちらの方が評価として意味がありますか？
**A:** おまかせ（OMCが選択）
**Ambiguity:** 17.4% (Goal: 0.88, Constraints: 0.80, Criteria: 0.78)

</details>
