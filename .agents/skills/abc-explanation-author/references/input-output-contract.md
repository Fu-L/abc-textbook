# Input / output contract

## Required input

`problemId`、`learningOutcomeIds`、`baseline`、`additionalPrerequisiteUnitIds`、`excludedTopics`、`tagIds`、`constraints`、`placementCandidate`、`technicalClaims`、`sources`を必須とする。空の必須値、未解決sourceはholdとし、推測で補完しない。`skill`は旧入力を読むための任意欄であり、存在するときname/version/digestの型を検証して保持する。現在のskill
version/digestとの一致やmanifestは要求しない。

新規執筆・再執筆のpacketは、他問との類似性にかかわらず次の値を明示する。`kind`は入力欄ではなく、準備関数がこの値から返す`explanationKind: full`と、完成unitの`kind: full`に対応する。

```json
{
  "placementCandidate": {
    "primaryProblemId": null,
    "comparison": null,
    "additionalElement": null
  }
}
```

この断片を必須metadata・公式制約・検証済みsource・technical claimと合わせてpacketにする。正本の主配置・関連先・前提を引き継ぎ、`primaryOutcomeId`（主題の学習成果）を`primaryProblemId`（短縮形式の参照元問題）と混同しない。比較結果を全trueで埋めてfullを指定すると、既存分類器はsimilar/supplementと判定するため、出力との不一致になる。`prepareExplanationAuthoring`でfullとfullテンプレートが返ることを確認して執筆する。

旧similar/supplementのpacketは、参照元と5項目の比較、補強要素を保持して検証する。全fullという執筆方針は呼出側の入力作成規則であり、`classifyExplanationKind`やschemaを全full専用に変更しない。旧入力を検証時にnullへ上書きしない。比較による互換判定は`placement-policy.md`を参照する。

Source Revisionは`source-policy.md`に従い、正本のschema、fingerprint、official
task、確認日時を検証してからpacketへ渡す。対象Problemと同じofficial
taskを持つ公式問題文revisionを必須とする。Ex表示と公式`_h`の対応は同じContest内だけで正規化する。

各technical claimは入力packet内のSource Revisionを一つ以上参照し、そのsourceのallowed
useに`technical_claim`が含まれなければならない。claim sourceは対象Problemと同じofficial
taskに属し、別Problemのsourceで代用しない。公式解説indexは個別claimの根拠にしない。

## Required output

正本は`src/lib/domain/schema-parts/authoring-unit.ts`の`ProblemAuthoringUnitSchema`である。skill内に別schemaを複製しない。テンプレートは執筆の骨組みであり、空欄のまま完成出力へ渡さない。

新規執筆・再執筆の完成unitは `kind: full`、`primaryProblemId: null`、`differenceSummary: null`。公開本文は[指定の執筆方針](writing-policy.md)で先に書き、収録に必要な値を `sections` へ対応付ける。四つの標準パートの起点となる要約は `sections.summary` に渡す。既存の必須フィールドは検証と読み込みの契約であり、独立した見出しや長い説明を要求するものではない。旧短縮形式のフィールドは既存原稿の読み込みにだけ使う。

全種類でsource-backed
Claimを同じ文書へ置く。`examples`と`exercises`は必要な場合だけ要素を持ち、不要なら`[]`とする。独立した例題・演習・Assessment・Answerを毎問設けない。置いた場合は従来の型・学習成果・再現性を確認する。実行コードは環境・入力・手順・期待結果・execution
targetを記し、実行してpassedを確認する。擬似コード・説明例は省略を明示し`not_applicable`とする。

`validateAuthoringInput(input)`、`prepareExplanationAuthoring(input)`、`validateAuthoringOutput(unit, input)`を使う。出力のProblem、学習成果、baseline、追加前提、対象外、Tag、kind、primary
Problemは入力と一致させる。参照sourceは入力packetに含まれ、各Claimのsource集合は入力technical
claimへ対応し、対象taskと用途許可を満たす。Claimはverified、実行可能Exampleと存在する演習Answerはpassedを要する。

`skill`は出力でも任意。旧値を現在のdigestへ書き換えず、存在する旧欄は型検証する。旧`ProblemAuthoringDetails.reviewMode`は`self`/`third_party`の型で読めるが、承認要件を発生させない。

`prepareExplanationAuthoring`の`authoring_required`は、執筆前に読む`writingPolicyPath`と形式ごとの`templatePath`を返す。両方を読んでから内容を執筆し、完成unitを`renderProblemAuthoringDocument`でMarkdownへ変換する。準備関数・生成器は説明内容を自動で執筆しない。入力不足の`blocked`では両pathは`null`である。

空の必須フィールド、本文のない小見出しはfieldと理由を持つ診断で保留する。自動検証は構造的な不足を検出するものであり、論証・状態の十分性・計算量の正しさは`review-policy.md`に従ってCodexが確認する。
