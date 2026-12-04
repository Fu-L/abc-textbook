# fullの執筆テンプレート

まず[執筆方針と比較例](../references/writing-policy.md)を読む。これは完成Markdownの雛形ではなく、`ProblemAuthoringUnit.sections`へ執筆するための案内である。

新規執筆・再執筆では他問と同じ典型でもこのテンプレートを使う。[入力契約](../references/input-output-contract.md)に従い`placementCandidate`の3欄をnullにし、準備結果が`explanationKind: full`であることを確認する。

入力packetのProblem・学習成果・baseline・前提・Tag・Source
Revisionを引き継ぎ、`kind: full`、`primaryProblemId: null`、`differenceSummary: null`とする。Claimは同じunitの`claims`へ置く。`examples`・`exercises`は必要なければ`[]`。完成unitを`validateAuthoringOutput`で検証し、`renderProblemAuthoringDocument`で本文にする。

新規執筆・全面再執筆では `sections.summary` を必ず書き、読者向けページを次の順にする。元原稿の小見出しや節順は設計に使わない。

1. **問題の要約**: 求めるもの、選べる操作、考察に効く制約を、自分の言葉で短く伝える。解法の核心紹介で代用しない。
2. **解法の考察**: 観察から方針を選ぶ理由、定義、小例、実際の手順をつなぐ。問題固有の理由や境界は、それが必要な説明に織り込む。
3. **C++23 実装例**: 読みやすい実行可能な実装を載せ、紛らわしい添字・整数幅・依存ライブラリを補足する。公式サンプルで実行確認する。
4. **復習ポイント**: 定型名だけでなく、どういう問題で候補に上げるか、成立条件をどう確かめるかを伝える。問題固有の着眼点も、別問へ移せる形にする。

`correctness` と `complexity` は内部検証に必要だが、独立した見出しを設けない。説明に必要な理由を短く述べ、制約との対応は解法の見通しを助ける長さに留める。外側の「学習の位置」「出典」はシステムが付ける。旧稿の読み込み互換のために残っている見出しを、新稿の構成に持ち込まない。

### 検証用のフィールド

- `reasoning`: 未定義の記号から始めず、読者が初見で再現できる判断順に書く。手順・状態・例は必要な場面で説明する。
- `problemSpecificElements`: 本問特有の着眼点を一文か短い段落で補う。必須でない閃きを作らない。
- `correctness`: 考察の繰り返しではなく、漏れ・重複・境界など正しさを支える要点を示す。本文と claim のテキストを一致させ、確認した出典に結び付ける。
- `complexity.time` / `complexity.space` / `constraintConsistency`: 前処理・本体・出力・保持データと、公式制約下で間に合う根拠を短く確認する。
- `implementationNotes`: C++23 のコードと注意点。コードの実行環境・入力・方法・期待値は例の検証情報に置く。
- `technique` / `reviewAdvice`: 手法の使いどころ、成立条件、よくある誤用と、次の未知問で思い出す着眼点。

数式は `$$…$$` または独立した `$$` 行で囲む。小見出し・例・比較は問題に合わせ、生成Markdownと公開ページを両方確認する。
