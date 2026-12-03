---
title: "ABC212-E — Safety Journey"
draft: true
authoringUnit: {"problemId":"abc212-e","docPath":"src/content/docs/problems/dynamic-programming/outcome-subtract-exception-transitions/outcome-subtract-exception-transitions-shard-001/abc212-e.md","learningOutcomeIds":["outcome-subtract-exception-transitions"],"baselineId":"prereq-abc-advanced-v1","baselineVersion":"1.0.0","additionalPrerequisiteUnitIds":["unit-dp-state-design"],"excludedTopics":["固定線形遷移の巨大回累乗。"],"tagIds":["tag-dp-transition-acceleration"],"sourceRevisionIds":["source-abc212-e-problem-70d83985aae32c41e40c182e1f2c9800667a7e4b7106a19f9ea61b0cd85fc0a0","source-abc212-editorial-2357-e6909ba27957b7cf8a9986f14ea4ee3b5813f7d28b6303464500a50de64f973e"],"skill":{"name":"abc-explanation-author","version":"1.1.1","digest":"6bd0cedbc6c90633f956c417ce3444db244ddea7555e936896075a507a3349fa"},"revision":4,"claims":[{"key":"correctness","text":"初期値は、移動前に都市1にいる唯一の旅を表します。$$t$$ 回目まで正しく数えているとします。到着先 $$v$$ を固定すると、全体和に含まれる各旅は現在地から $$v$$ への延長の候補を一つずつ与えます。その延長ができないのは、現在地が $$v$$ 自身であるか、$$v$$ への道が壊れている場合だけです。この二種類は重ならず、壊れた道も重複しないので、禁止分を一度ずつ除けば、許される旅だけが一度ずつ残ります。したがって $$K$$ 回後の都市1の値が答えです。","sourceRevisionIds":["source-abc212-e-problem-70d83985aae32c41e40c182e1f2c9800667a7e4b7106a19f9ea61b0cd85fc0a0","source-abc212-editorial-2357-e6909ba27957b7cf8a9986f14ea4ee3b5813f7d28b6303464500a50de64f973e"],"authorId":"person-codex","verificationStatus":"verified"}],"examples":[{"key":"cpp23-sample","learningOutcomeIds":["outcome-subtract-exception-transitions"],"kind":"executable","language":"cpp","omissions":[],"environment":"GNU g++ 14.2.0 / C++23","input":"3 1 4\n2 3","procedure":["掲載コードを main.cpp に保存する。","g++ -std=c++23 -O2 main.cpp -o main","./main に入力を与える。"],"executionTarget":"src/content/docs/problems/dynamic-programming/outcome-subtract-exception-transitions/outcome-subtract-exception-transitions-shard-001/abc212-e.md","expectedResult":"4","verificationStatus":"passed","learningUnitIds":[]}],"exercises":[],"kind":"full","primaryProblemId":null,"differenceSummary":null}
---

## 学習の位置

体系上の位置: [DP遷移を因数分解・集約して加速する](src/content/docs/learn/dynamic-programming/dp-transition-optimization.md)

- 全遷移の総和から禁止辺・禁止keyの集計値を引き、例外の総数で計算量を評価できる。

先に読む単元:

- [最小十分状態からDPを設計する](src/content/docs/learn/dynamic-programming/dp-state-design.md) — 初歩的な一次元DPを土台に、未来を決める情報だけを残す最小十分状態の設計原則を学ぶ。

この解説で扱わないこと:

- 固定線形遷移の巨大回累乗。

## 考察

都市1からちょうど $$K$$ 回移動し、都市1へ戻る旅を数えます。大半の都市へ移動できるので、通れる道を全部調べると遅くなります。そこで **いったんすべての出発元を足し、使えない分だけ引く** と考えます。

$$dp_t[v]$$ を、都市1から $$t$$ 回移動して都市 $$v$$ に着く旅の数とします。次の一歩の可否は現在地だけで決まるので、それまでの経路は覚えなくて構いません。移動前は $$dp_0[1]=1$$、ほかは0です。

到着先を $$v$$ に固定すると、本来は $$v$$ に来られる都市の値を足します。ただ、入力が列挙するのは**壊れた道だけ**です。たとえば前日の値が都市1から順に $$(2,3,5,7)$$、都市2へ行く壊れた道が都市4からの1本だけだとします。都市2へ来られるのは1と3なので答えは $$2+5=7$$。同じ値を、全体和17から「都市2に留まる分」3と「都市4から来る分」7を引いても求められます。

$$B(v)$$ を壊れた道で $$v$$ と結ばれる都市の集合、$$S_t$$ を前日の全都市の値の合計とすると、遷移は次のとおりです。

$$
dp_{t+1}[v]=S_t-dp_t[v]-\sum_{u\in B(v)}dp_t[u]
$$

まず全都市の次の値を $$S_t-dp_t[v]$$ にします。壊れた無向辺 $$(u,v)$$ を一度ずつ見て、次の $$v$$ から前日の $$u$$ の値を、次の $$u$$ から前日の $$v$$ の値を引けば、次の日の配列が完成します。これを $$K$$ 回繰り返し、都市1の値を出します。

## 典型の発動条件

### 補集合を使う遷移高速化

ほとんどの候補が移動可能で、例外だけが少ないときは、許された遷移より禁止された遷移を持つ方が小さくなります。今回のように全候補の寄与が到着先に依存せず、和から不要分を引けると、全体和を共有できます。最小値のように寄与を単純な引き算で取り消せない演算へは、そのまま使えません。

### ローリング DP

各日の更新は直前の日の値しか読みません。前日用と翌日用を分け、すべての引き算を終えてから交換します。前日の配列を途中で書き換えると、同じ日の新旧の値が混ざります。

## 問題固有の要素

自分自身に移動できないことは壊れた道の一覧には出ません。各都市の遷移から自分の値を別に一度引きます。一方、壊れた道は無向なので、その両方向を引きます。

## 正当性

初期値は、移動前に都市1にいる唯一の旅を表します。$$t$$ 回目まで正しく数えているとします。到着先 $$v$$ を固定すると、全体和に含まれる各旅は現在地から $$v$$ への延長の候補を一つずつ与えます。その延長ができないのは、現在地が $$v$$ 自身であるか、$$v$$ への道が壊れている場合だけです。この二種類は重ならず、壊れた道も重複しないので、禁止分を一度ずつ除けば、許される旅だけが一度ずつ残ります。したがって $$K$$ 回後の都市1の値が答えです。

## 実装上の注意

前日の合計を取るときは64ビット整数で足します。剰余を持った値から引くと負になり得るので、引くたびに必要なら法を足して戻します。

C++23の実装例です。コードを `main.cpp` に保存し、`g++ -std=c++23 -O2 main.cpp -o main` でコンパイルします。公式サンプル1を標準入力に与えると、公式の出力例1と一致します。

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    constexpr int mod = 998244353;
    int n, m, k;
    cin >> n >> m >> k;
    vector<pair<int, int>> broken(m);
    for (auto& [u, v] : broken) {
        cin >> u >> v;
        --u;
        --v;
    }
    vector<int> dp(n), nxt(n);
    dp[0] = 1;
    auto sub = [](int x, int y) { return x >= y ? x - y : x - y + mod; };
    while (k--) {
        int sum = accumulate(dp.begin(), dp.end(), 0LL) % mod;
        for (int v = 0; v < n; ++v) nxt[v] = sub(sum, dp[v]);
        for (auto [u, v] : broken) {
            nxt[u] = sub(nxt[u], dp[v]);
            nxt[v] = sub(nxt[v], dp[u]);
        }
        dp.swap(nxt);
    }
    cout << dp[0] << '\n';
}
```

## 復習の核

- 密な遷移が遅いときは「全部の寄与は共有できるか」「例外は何件か」を先に調べる。
- 補集合に切り替えたら、入力に現れない禁止項と、無向辺の両方向を確認する。

## 計算量と制約

### 時間

1日につき全都市と壊れた道を1回ずつ見るので、全体で $$O(K(N+M))$$ です。

### 空間

都市ごとの配列2本と壊れた道の一覧で $$O(N+M)$$ です。

### 制約との対応

$$N,M,K\leq 5000$$。通れる辺を列挙する $$O(KN^2)$$ ではなく、1日当たりの処理を都市数と壊れた道の本数に抑えます。

## 出典

- [公式問題（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/tasks/abc212_e) — source-abc212-e-problem-70d83985aae32c41e40c182e1f2c9800667a7e4b7106a19f9ea61b0cd85fc0a0
- [個別公式解説（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/editorial/2357) — source-abc212-editorial-2357-e6909ba27957b7cf8a9986f14ea4ee3b5813f7d28b6303464500a50de64f973e
