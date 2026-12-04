---
title: "ABC212-E — Safety Journey"
draft: true
readingFormat: cp-explanation-v1
headingAliases: {"考察":"解法の考察","正当性":"解法の考察","問題固有の要素":"解法の考察","計算量と制約":"解法の考察","時間":"解法の考察","空間":"解法の考察","制約との対応":"解法の考察","実装上の注意":"c23-実装例","典型の発動条件":"復習ポイント","復習の核":"復習ポイント"}
authoringUnit: {"problemId":"abc212-e","docPath":"src/content/docs/problems/dynamic-programming/outcome-subtract-exception-transitions/outcome-subtract-exception-transitions-shard-001/abc212-e.md","learningOutcomeIds":["outcome-subtract-exception-transitions"],"baselineId":"prereq-abc-advanced-v1","baselineVersion":"1.0.0","additionalPrerequisiteUnitIds":["unit-dp-state-design"],"excludedTopics":["固定線形遷移の巨大回累乗。"],"tagIds":["tag-dp-transition-acceleration"],"sourceRevisionIds":["source-abc212-e-problem-70d83985aae32c41e40c182e1f2c9800667a7e4b7106a19f9ea61b0cd85fc0a0","source-abc212-editorial-2357-e6909ba27957b7cf8a9986f14ea4ee3b5813f7d28b6303464500a50de64f973e"],"skill":{"name":"abc-explanation-author","version":"1.1.1","digest":"6bd0cedbc6c90633f956c417ce3444db244ddea7555e936896075a507a3349fa"},"revision":6,"claims":[{"key":"correctness","text":"初期状態は空の旅程を都市 1 に一つだけ数える。$$t$$ 日目までの各旅程を、翌日の各行き先に一度ずつ延ばすと仮定すると、毎回 $$S$$ 本になる。行き先と現在地が同じ場合と、両者を結ぶ道路が使用不可の場合は互いに重ならず、これらが不正な延長のすべてである。式はそれぞれを一度ずつ除くので $$D_{t+1}$$ が正しい。よって $$K$$ 日後の都市 1 の値が答えになる。","sourceRevisionIds":["source-abc212-e-problem-70d83985aae32c41e40c182e1f2c9800667a7e4b7106a19f9ea61b0cd85fc0a0","source-abc212-editorial-2357-e6909ba27957b7cf8a9986f14ea4ee3b5813f7d28b6303464500a50de64f973e"],"authorId":"person-codex","verificationStatus":"verified"}],"examples":[{"key":"cpp23-reference","learningOutcomeIds":["outcome-subtract-exception-transitions"],"kind":"executable","language":"cpp","omissions":[],"environment":"GNU g++ 14.2, C++23","input":"3 1 4\n2 3","procedure":["コードブロックを main.cpp に保存し、g++ -std=c++23 -O2 main.cpp でコンパイルする。","公式の入力例 1 を実行して出力例 1 と照合する。"],"executionTarget":"src/content/docs/problems/dynamic-programming/outcome-subtract-exception-transitions/outcome-subtract-exception-transitions-shard-001/abc212-e.md","expectedResult":"4","verificationStatus":"passed","learningUnitIds":[]}],"exercises":[],"kind":"full","primaryProblemId":null,"differenceSummary":null}
---

## 学習の位置

体系上の位置: [DP遷移を因数分解・集約して加速する](src/content/docs/learn/dynamic-programming/dp-transition-optimization.md)

- 全遷移の総和から禁止辺・禁止keyの集計値を引き、例外の総数で計算量を評価できる。

先に読む単元:

- [最小十分状態からDPを設計する](src/content/docs/learn/dynamic-programming/dp-state-design.md) — 初歩的な一次元DPを土台に、未来を決める情報だけを残す最小十分状態の設計原則を学ぶ。

この解説で扱わないこと:

- 固定線形遷移の巨大回累乗。

## 問題の要約

<!-- explanation:summary -->

都市 1 を出発し、ちょうど $$K$$ 日で都市 1 に戻る旅程を数える。毎日、今いる都市とは異なる都市へ、通れる道路で一度だけ移動する。異なる都市の間には原則として道路があり、使えない $$M$$ 本だけが与えられる。$$N,M,K\le 5000$$。 答えは $$998244353$$ で割った余り。

<!-- /explanation:summary -->

## 解法の考察

<!-- explanation:reasoning -->

通れる道路を全部たどると遷移が多すぎる。逆に、どの都市にも行けると仮定して、通れない分だけ引けば、入力に現れる道路だけで数えられる。

### 一歩前の「どこにいたか」だけ残す

旅程を一つずつ作ると分岐が多いが、同じ日数で同じ都市に着いた旅程は、その先で選べる道路がすべて同じだ。そこで、$$t$$ 歩で都市 $$v$$ に着く旅程の本数を $$D_t(v)$$ としてまとめる。最初は都市 1 だけが 1、それ以外は 0。最後に欲しいのは $$D_K(1)$$ だ。

### 道路をたどらず、通れない分を消す

行き先 $$v$$ への遷移で「どの都市から来られるか」を列挙すると、ほぼ完全グラフなので 1 日に $$N^2$$ 組近く調べる。入力が短いのは、道路が少ないからではなく、**道路のない組が少ないから**だ。

そこで行き先に関係なく、いったんすべての旅程を $$v$$ に延ばしたと考える。全都市の合計 $$S=\sum_u D_t(u)$$ はどの行き先にも共通だ。そこから「その場に留まる」分と「壊れた道路を通る」分だけ引けばよい。

$$
D_{t+1}(v)=S-D_t(v)-\sum_{\{u,v\}\text{ が通行不可}} D_t(u).
$$

例えば、その日の本数が都市順に $$[2,3,5,7]$$、壊れた道路が 1–3 だけなら、翌日の都市 3 には $$17-5-2=10$$ 本来る。都市 2 と 4 の本数を足す場合と同じだが、道路が密になるほど引く側のほうが短くなる。

### 壊れた道路を一度ずつ処理する

まず全都市について $$S-D_t(v)$$ を別配列に入れる。その後、通行不可の組 $$(u,v)$$ ごとに、次の $$u$$ から現在の $$v$$ の分を、次の $$v$$ から現在の $$u$$ の分を引く。道路は双方向なので 1 組につき二つ引く。引く値は必ず**現在**の配列から読む。途中の結果を元の配列に上書きすると、同じ日に二度移動した数が混ざる。

<!-- /explanation:reasoning -->

<!-- explanation:problemSpecificElements -->

通れない道路は無向・重複なしで入力される一方、同じ都市にとどまる一歩は入力の道路リストとは別に禁止されている。このため自己分は都市ごと、道路の分は組ごとに引ける。

<!-- /explanation:problemSpecificElements -->

<!-- explanation:correctness -->

初期状態は空の旅程を都市 1 に一つだけ数える。$$t$$ 日目までの各旅程を、翌日の各行き先に一度ずつ延ばすと仮定すると、毎回 $$S$$ 本になる。行き先と現在地が同じ場合と、両者を結ぶ道路が使用不可の場合は互いに重ならず、これらが不正な延長のすべてである。式はそれぞれを一度ずつ除くので $$D_{t+1}$$ が正しい。よって $$K$$ 日後の都市 1 の値が答えになる。

<!-- /explanation:correctness -->

<!-- explanation:time -->

各日で全都市を走査し、通行不可の各道路を一回処理するので $$O(K(N+M))$$。

<!-- /explanation:time -->

<!-- explanation:space -->

二日分の配列と通行不可の道路を保持して $$O(N+M)$$。

<!-- /explanation:space -->

<!-- explanation:constraintConsistency -->

$$N,M,K$$ はいずれも最大 5000。毎日全都市対を調べると最大約 1250 億組だが、都市数と通行不可の道路数の和に比例する処理なら、日数を掛けても数千万回の規模に収まる。

<!-- /explanation:constraintConsistency -->

## C++23 実装例

<!-- explanation:implementationNotes -->

各値は毎回 0 以上、法未満に保つ。二つの剰余の差が負なら法を一度足せばよい。次の配列は全要素を代入し直すので、交換後にゼロクリアする必要はない。

```cpp
#include <bits/stdc++.h>
using namespace std;

constexpr int MOD = 998244353;

int sub(int a, int b) {
    int c = a - b;
    return c < 0 ? c + MOD : c;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<pair<int, int>> closed(m);
    for (auto& [u, v] : closed) {
        cin >> u >> v;
        --u; --v;
    }

    vector<int> cur(n), nxt(n);
    cur[0] = 1;
    while (k--) {
        int sum = 0;
        for (int x : cur) {
            sum += x;
            if (sum >= MOD) sum -= MOD;
        }
        for (int v = 0; v < n; ++v) nxt[v] = sub(sum, cur[v]);
        for (auto [u, v] : closed) {
            nxt[u] = sub(nxt[u], cur[v]);
            nxt[v] = sub(nxt[v], cur[u]);
        }
        cur.swap(nxt);
    }
    cout << cur[0] << '\n';
}
```

<!-- /explanation:implementationNotes -->

## 復習ポイント

<!-- explanation:technique -->

### ほとんど同じ遷移は、共通部分と例外に分ける

各行き先で加算元の集合が少しずつ違うときは、全行き先で共有できる基準値を探す。本問の基準は前日の合計で、禁止条件はその補集合にある。「全体 − 一部」を使うには、取り除く各項の重みが分かり、例外の重複を避けられることが必要だ。逆に、通れる道路のほうが少ないグラフなら、全体を作らず隣接リストの辺だけをたどるほうが自然だ。

<!-- /explanation:technique -->

<!-- explanation:reviewAdvice -->

- 遷移の候補がほぼ全体なら、全体の寄与を共通化して、入力が明示している例外だけを処理できないか考える。
- 補集合から引くときは、入力で与えられる禁止条件だけでなく、自分自身のように暗黙に除外される候補も確認する。

<!-- /explanation:reviewAdvice -->

## 出典

- [公式問題（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/tasks/abc212_e) — source-abc212-e-problem-70d83985aae32c41e40c182e1f2c9800667a7e4b7106a19f9ea61b0cd85fc0a0
- [個別公式解説（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/editorial/2357) — source-abc212-editorial-2357-e6909ba27957b7cf8a9986f14ea4ee3b5813f7d28b6303464500a50de64f973e
