---
name: abc-explanation-author
description: 指定の「競プロ問題解説」スキルでABCの問題解説を白紙から執筆し、既存の教科書に収録する。
version: 3.0.0
---

# ABC Explanation Author

## 読者向け本文

執筆方針は[競プロ問題解説のリポジトリ版](references/writing-policy.md)だけを使う。旧スキルの方針、保存した品質サンプル、既存の見出し・本文・コードを新稿の見本にしない。[fullテンプレート](templates/full-explanation.md)は標準の読み順を示すもので、問題に応じて小見出しと説明の粒度を変えてよい。単元や章の本文には適用しない。

1. 対象と公式資料を確認し、旧原稿からはID、前提、配置、出典などのメタデータだけを取得する。
2. 問題の要約、解法にたどり着く考察、C++23 の実装例、別の問題で使える復習ポイントを、新しい原稿に直接書く。
3. 正当性・計算量・境界は別途検証する。内部のチェックリストを見出しや必須段落として出力しない。読者の理解に必要な理由だけを自然な箇所に置く。

## 収録・検証の手順

- 公式資料の確認と紐付けは[出典の扱い](references/source-policy.md)に従う。元の原稿の論証は、必要なら新稿の完成後に数学上の抜けやリンクを確かめるためだけに確認できる。
- 受け渡し形式は[入出力契約](references/input-output-contract.md)と[配置の扱い](references/placement-policy.md)に従う。新稿は単独で読める `full` とし、従来の `similar` / `supplement` は読み込み互換用。ID、公開URL、学習成果、所属、関連先、前提、掲載順は変更しない。
- 元の章立ては使わず、公開する要約を `sections.summary` に渡す。内部のclaim、計算量、出典、実行確認の情報は収録時に記録する。必須の値を推測で埋めない。
- `validateAuthoringOutput` と `renderProblemAuthoringDocument` を使い、[公開前の確認](references/review-policy.md)で入出力・実行結果・表示を確認する。確認できなかったことを明記し、検証済みと偽らない。

## 結果

未執筆の準備は `authoring_required`、検証した原稿は `authoring_unit_draft`。入力・出典・検証に問題が残るときは `blocked` と理由を返す。
