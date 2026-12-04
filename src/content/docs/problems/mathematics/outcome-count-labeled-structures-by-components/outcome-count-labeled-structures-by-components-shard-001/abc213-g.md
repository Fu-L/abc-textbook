---
title: "ABC213-G — Connectivity 2"
draft: true
readingFormat: cp-explanation-v1
headingAliases: {"考察":"解法の考察","正当性":"解法の考察","問題固有の要素":"解法の考察","計算量と制約":"解法の考察","時間":"解法の考察","空間":"解法の考察","制約との対応":"解法の考察","実装上の注意":"c23-実装例","典型の発動条件":"復習ポイント","復習の核":"復習ポイント"}
authoringUnit: {"problemId":"abc213-g","docPath":"src/content/docs/problems/mathematics/outcome-count-labeled-structures-by-components/outcome-count-labeled-structures-by-components-shard-001/abc213-g.md","learningOutcomeIds":["outcome-count-labeled-structures-by-components"],"baselineId":"prereq-abc-advanced-v1","baselineVersion":"1.0.0","additionalPrerequisiteUnitIds":["unit-dp-subset-state","unit-generating-functions"],"excludedTopics":["label付き連結成分分解・exponential formulaの発動条件・不変量を使わず、実装部品だけを偶然共有する解法。"],"tagIds":["tag-labeled-component-decomposition","tag-subset-bitmask-dp"],"sourceRevisionIds":["source-abc213-editorial-2392-a77f364b1e7b177ec3f179dad0c14139860b6d91d40d6a428c5e19b73c58347f","source-abc213-g-problem-a41d6e24a828cd97f8c0228d9c72e22bc66ef598cc2ab9f59f3781e016a642d2"],"skill":{"name":"abc-explanation-author","version":"1.1.1","digest":"6bd0cedbc6c90633f956c417ce3444db244ddea7555e936896075a507a3349fa"},"revision":3,"claims":[{"key":"correctness","text":"頂点 1 を含む集合 $$S$$ 内で辺を選んだどの結果にも、1 が属する成分 $$U$$ が一意にある。成分内は連結、成分外は任意、両者をまたぐ辺は全て不採用である。この三条件を満たす選択は逆にすべて成分 $$U$$ を与え、個数は積 $$C(U)A(S\\setminus U)$$ になる。真部分集合の項を自由な選択総数から除けば、成分が $$S$$ 全体である結果だけが残る。同じ分解を全頂点で行い、$$k$$ を含む成分について足せば、1 と $$k$$ が連結な結果に過不足がない。","sourceRevisionIds":["source-abc213-editorial-2392-a77f364b1e7b177ec3f179dad0c14139860b6d91d40d6a428c5e19b73c58347f","source-abc213-g-problem-a41d6e24a828cd97f8c0228d9c72e22bc66ef598cc2ab9f59f3781e016a642d2"],"authorId":"person-codex","verificationStatus":"verified"}],"examples":[{"key":"cpp23-reference","learningOutcomeIds":["outcome-count-labeled-structures-by-components"],"kind":"executable","language":"cpp","omissions":[],"environment":"GNU g++ 14.2, C++23","input":"3 2\n1 2\n2 3","procedure":["コードブロックを main.cpp に保存し、g++ -std=c++23 -O2 main.cpp でコンパイルする。","公式入力例 1 を実行して公式出力例 1 と比較する。"],"executionTarget":"src/content/docs/problems/mathematics/outcome-count-labeled-structures-by-components/outcome-count-labeled-structures-by-components-shard-001/abc213-g.md","expectedResult":"2\n1","verificationStatus":"passed","learningUnitIds":[]}],"exercises":[],"kind":"full","primaryProblemId":null,"differenceSummary":null}
---

## 学習の位置

体系上の位置: [label付き連結成分分解・exponential formula](src/content/docs/learn/combinatorics-algebra/labeled-component-decomposition.md)

- 最小labelを含む成分を一意に切り出し、全構造とconnected構造の関係をsubset DPまたは指数型母関数で解ける。

先に読む単元:

- [部分集合・bitmask状態DP](src/content/docs/learn/dynamic-programming/dp-subset-state.md) — DPの最小十分状態で得た考え方と実装を再利用し、部分集合・bitmask状態DPの発動条件・正当化・境界を重複なく学ぶ。
- [組合せを生成関数へ符号化する](src/content/docs/learn/combinatorics-algebra/generating-functions.md) — 高速畳み込みを前提にせず、係数の意味を定義して和・積・sequence・set・cycleが表す組合せ構造を欲しい係数へ翻訳する。

## 問題の要約

<!-- explanation:summary -->

$$N\le17$$ 頂点の単純無向グラフで、元の辺を一本ずつ残すか消すか選ぶ。各 $$k=2,\ldots,N$$ について、頂点 1 から $$k$$ へ到達できるような辺の選び方を数える。 答えは $$998244353$$ で割った余り。

<!-- /explanation:summary -->

## 解法の考察

<!-- explanation:reasoning -->

辺を残すかどうかではなく、**頂点 1 の連結成分に誰が入るか**で分類する。成分が決まれば、その外側は自由に辺を選べる。この「外側は自由」を使うと、連結な選び方だけを全体から引き算で取り出せる。

### 小さいのは辺数ではなく頂点数

辺の部分集合は最大 $$2^{136}$$ あるので直接試せない。一方、頂点集合ならすべてで $$2^N$$ 個しかない。選んだ辺の集合から「頂点 1 が到達できる頂点」を取り出せば、答えに必要な相手が一斉に分かる。

頂点集合 $$S$$ の内部にある元の辺の本数を $$e(S)$$、内部での自由な選び方を $$A(S)=2^{e(S)}$$ とする。また、1 を含む集合 $$S$$ について、内部の辺だけから選んで $$S$$ 全体が連結になる個数を $$C(S)$$ とする。$$C(S)$$ が分かれば、全頂点集合 $$V$$ で 1 の成分がちょうど $$S$$ となる個数は $$C(S)A(V\setminus S)$$。成分の境界をまたぐ辺は全て消す必要があるので、境界からは倍率が付かない。

### 連結でない場合を、根の成分で振り分ける

集合 $$S$$ 内の辺を自由に選んだとき、頂点 1 の成分を $$U$$ とする。$$U$$ が $$S$$ の真部分集合なら、連結部分の個数はすでに小さい集合で求めた $$C(U)$$、残りの部分は $$A(S\setminus U)$$。異なる $$U$$ の間に重複はない。したがって、

$$
C(S)=A(S)-\sum_{\{1\}\subseteq U\subsetneq S}C(U)A(S\setminus U).
$$

例えば辺が 1–2 と 2–3 だけのとき、全体の選び方は 4。1 の成分が $$\{1\}$$ なら 2–3 を自由に選べるので 2 通り、$$\{1,2\}$$ なら 1 通り、$$\{1,3\}$$ なら 0 通り。差し引いて全体が連結なのは 1 通り。頂点 2 の答えには成分 $$\{1,2\}$$ と $$\{1,2,3\}$$ の寄与が入り、2 になる。

実装では 1 のビットを固定し、残りのビットについてマスクを昇順に処理する。真部分集合のマスクは元のマスクより小さい。最後に各集合の寄与を、その集合に入っている 1 以外の頂点すべてへ加える。

<!-- /explanation:reasoning -->

<!-- explanation:problemSpecificElements -->

全ての問いが同じ頂点 1 を共有する。そのため、頂点ごとに連結性を数え直す必要はなく、1 の成分を一つ決めた時点で、その成分に含まれる相手全てへ同じ寄与を足せる。

<!-- /explanation:problemSpecificElements -->

<!-- explanation:correctness -->

頂点 1 を含む集合 $$S$$ 内で辺を選んだどの結果にも、1 が属する成分 $$U$$ が一意にある。成分内は連結、成分外は任意、両者をまたぐ辺は全て不採用である。この三条件を満たす選択は逆にすべて成分 $$U$$ を与え、個数は積 $$C(U)A(S\setminus U)$$ になる。真部分集合の項を自由な選択総数から除けば、成分が $$S$$ 全体である結果だけが残る。同じ分解を全頂点で行い、$$k$$ を含む成分について足せば、1 と $$k$$ が連結な結果に過不足がない。

<!-- /explanation:correctness -->

<!-- explanation:time -->

内部辺数の前計算は $$O(2^N+M)$$。根以外の部分マスク列挙に $$O(3^{N-1})$$、最後の配布に $$O(N2^{N-1})$$。

<!-- /explanation:time -->

<!-- explanation:space -->

内部辺数・自由選択数・根を含む集合の DP を保持して $$O(2^N)$$。

<!-- /explanation:space -->

<!-- explanation:constraintConsistency -->

$$N=17$$ でも根を除いた全包含ペアは $$3^{16}=43\,046\,721$$ 個。辺の採否を直接列挙するのとは異なり、頂点数の上限を使っている。

<!-- /explanation:constraintConsistency -->

## C++23 実装例

<!-- explanation:implementationNotes -->

内部辺数は集合から頂点を一つ外し、その頂点と残りの集合を結ぶ辺の数だけ増やして求める。部分マスク 0 は「根だけの成分」を表すため除外しない。全体が根だけの場合は引く項がなく、連結な選択数は 1。

```cpp
#include <bits/stdc++.h>
using namespace std;
constexpr int MOD = 998244353;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<unsigned> adj(n);
    for (int i = 0, a, b; i < m; ++i) {
        cin >> a >> b;
        --a; --b;
        adj[a] |= 1u << b;
        adj[b] |= 1u << a;
    }
    int lim = 1 << n, full = lim - 1;
    vector<int> power(m + 1, 1), edges(lim), all(lim, 1), conn(lim), ans(n);
    for (int i = 1; i <= m; ++i) power[i] = 2 * power[i-1] % MOD;
    for (int s = 1; s < lim; ++s) {
        int v = countr_zero(static_cast<unsigned>(s));
        int rest = s & (s - 1);
        edges[s] = edges[rest] + popcount(adj[v] & static_cast<unsigned>(rest));
        all[s] = power[edges[s]];
    }
    for (int s = 1; s < lim; s += 2) {
        int x = all[s];
        int rest = s ^ 1;
        for (int t = rest; t != 0;) {
            t = (t - 1) & rest;  // Proper submask; also process t = 0.
            int u = t | 1;
            x -= 1LL * conn[u] * all[s ^ u] % MOD;
            if (x < 0) x += MOD;
        }
        conn[s] = x;
        int ways = 1LL * x * all[full ^ s] % MOD;
        for (int t = rest; t != 0; t &= t - 1) {
            int v = countr_zero(static_cast<unsigned>(t));
            ans[v] += ways;
            if (ans[v] >= MOD) ans[v] -= MOD;
        }
    }
    for (int v = 1; v < n; ++v) cout << ans[v] << '\n';
}
```

<!-- /explanation:implementationNotes -->

## 復習ポイント

<!-- explanation:technique -->

### 根の成分で分解すると、非連結を重複なく引ける

「ある切断をまたぐ辺がない」だけで非連結を数えると、一つのグラフに複数の切り方があり、重複する。根を固定し、根から到達できる集合を分類キーにすると、各グラフが一か所だけに入る。部分の選択が独立かどうかは、境界の辺が全て不採用に固定されることから確認できる。

### 部分集合の内側も列挙する

各頂点が「外側の集合にいない」「外側だけにいる」「内側にもいる」の三択を取ると考えると、集合とその部分集合の全ペアは $$3^n$$ 個。根のビットを固定できる本問では、三択が必要なのは $$N-1$$ 頂点だけになる。二つの集合が自由なら $$4^n$$ なので、包含制約を使って列挙することが重要。

<!-- /explanation:technique -->

<!-- explanation:reviewAdvice -->

非連結を引くとき、正規の分解がなければ部分集合による分類は重複する。到達集合や最小番号を持つ成分など、どの結果からも一意に決まる要素を先に固定できるか考える。

<!-- /explanation:reviewAdvice -->

## 出典

- [個別公式解説（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc213/editorial/2392) — source-abc213-editorial-2392-a77f364b1e7b177ec3f179dad0c14139860b6d91d40d6a428c5e19b73c58347f
- [公式問題（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc213/tasks/abc213_g) — source-abc213-g-problem-a41d6e24a828cd97f8c0228d9c72e22bc66ef598cc2ab9f59f3781e016a642d2
