---
title: "ABC213-H — Stroll"
draft: true
readingFormat: cp-explanation-v1
headingAliases: {"考察":"解法の考察","正当性":"解法の考察","問題固有の要素":"解法の考察","計算量と制約":"解法の考察","時間":"解法の考察","空間":"解法の考察","制約との対応":"解法の考察","実装上の注意":"c23-実装例","典型の発動条件":"復習ポイント","復習の核":"復習ポイント"}
authoringUnit: {"problemId":"abc213-h","docPath":"src/content/docs/problems/mathematics/outcome-compute-online-relaxed-convolution/outcome-compute-online-relaxed-convolution-shard-001/abc213-h.md","learningOutcomeIds":["outcome-compute-online-relaxed-convolution"],"baselineId":"prereq-abc-advanced-v1","baselineVersion":"1.0.0","additionalPrerequisiteUnitIds":["unit-polynomial-convolution","unit-recursive-divide-and-conquer"],"excludedTopics":["Relaxed・online convolutionの発動条件・不変量を使わず、実装部品だけを偶然共有する解法。"],"tagIds":["tag-relaxed-convolution","tag-recursive-divide-and-conquer"],"sourceRevisionIds":["source-abc213-editorial-2396-e053a5ddeaefef50ed297507ded11318df1661b6a53445324bb2fecb67ec32f5","source-abc213-h-problem-67e04f8bc5b8dac499f12a37a5e320099eff645eaa33ba256db445080344aac9"],"skill":{"name":"abc-explanation-author","version":"1.1.1","digest":"6bd0cedbc6c90633f956c417ce3444db244ddea7555e936896075a507a3349fa"},"revision":4,"claims":[{"key":"correctness","text":"長さ 0 の唯一の散歩を初期値とする。正の長さの散歩は最後の道を外すことで短い散歩と最後の道に一意に分かれ、遷移式はそれを過不足なく数える。遷移の長さを $$s<t$$ とすると、区間の分割で初めて $$s$$ が左、$$t$$ が右に入る箇所でちょうど一度その寄与が加算される。同じ直接計算区間に入った場合も、その区間の昇順処理で一度だけ加算される。各加算で使う出発値にはより短い散歩からの寄与がすでに入り、後から長い側からの寄与が入ることはない。よって終点の値が正しい。","sourceRevisionIds":["source-abc213-editorial-2396-e053a5ddeaefef50ed297507ded11318df1661b6a53445324bb2fecb67ec32f5","source-abc213-h-problem-67e04f8bc5b8dac499f12a37a5e320099eff645eaa33ba256db445080344aac9"],"authorId":"person-codex","verificationStatus":"verified"}],"examples":[{"key":"cpp23-reference","learningOutcomeIds":["outcome-compute-online-relaxed-convolution"],"kind":"executable","language":"cpp","omissions":[],"environment":"GNU g++ 14.2, C++23, AtCoder Library (864245a)","input":"3 2 2\n1 2\n1 0\n1 3\n2 0","procedure":["コードブロックを main.cpp に保存し、g++ -std=c++23 -O2 -I/path/to/ac-library main.cpp でコンパイルする。","公式入力例 1 を実行して公式出力例 1 と比較する。"],"executionTarget":"src/content/docs/problems/mathematics/outcome-compute-online-relaxed-convolution/outcome-compute-online-relaxed-convolution-shard-001/abc213-h.md","expectedResult":"5","verificationStatus":"passed","learningUnitIds":[]}],"exercises":[],"kind":"full","primaryProblemId":null,"differenceSummary":null}
---

## 学習の位置

体系上の位置: [Relaxed・online convolution](src/content/docs/learn/combinatorics-algebra/relaxed-convolution.md)

- 係数が順に確定する因果的畳み込みをblock分割し、確定済みblock間だけをNTTでまとめて更新する。その発動条件、正当性、計算量を説明し、未知問へ実装できる。

先に読む単元:

- [NTT・FFTで畳み込みと相互相関を求める](src/content/docs/learn/combinatorics-algebra/polynomial-convolution.md) — 係数積和を多項式積へ写し、NTT・FFTで畳み込みや反転した列との相互相関を高速に求める。
- [再帰分割・分割統治](src/content/docs/learn/modeling/recursive-divide-and-conquer.md) — pivot・bit・時刻区間・積木で部分問題へ再帰分割し、部分結果を重複なく合成する。その発動条件と正当化原理を比較可能な独立教材として学ぶ。

## 問題の要約

<!-- explanation:summary -->

各地点対について、長さごとに双方向の道路が何本あるかが与えられる。地点 1 から出発し、合計距離ちょうど $$T$$ で地点 1 に戻る散歩を数える。通った道の順序も、同じ長さのどの道を選んだかも区別する。距離は全て正で、地点・地点対はそれぞれ最大 10、$$T\le4\times10^4$$。 答えは $$998244353$$ で割った余り。

<!-- /explanation:summary -->

## 解法の考察

<!-- explanation:reasoning -->

同じ道路の組では、散歩の長さの差だけで増える経路数が決まる。これは畳み込みの形だ。ただし DP の列全体はまだ分からない。そこで、**値が確定した区間から、その右隣への遷移だけ**をまとめて計算する。

### 最後に通った道を切り離す

$$D_v(t)$$ を、地点 1 から長さ $$t$$ で地点 $$v$$ に着く散歩の本数とする。初期値は $$D_1(0)=1$$、他の長さ 0 の値は 0。地点 $$u,v$$ を結ぶ長さ $$d$$ の道の本数を $$p_{uv}(d)$$ とすると、長さ $$s<t$$ の散歩を地点 $$u$$ で終えた状態から、地点 $$v$$ の長さ $$t$$ の状態へ $$D_u(s)p_{uv}(t-s)$$ を足せる。道の長さが正なので、長さの昇順に値が確定する。答えは $$D_1(T)$$。

一つの道路の組だけに注目すれば、行き先側への寄与は「確定した DP の列」と「距離ごとの道の本数」の畳み込みだ。ただし単純に DP 全体を一度畳み込もうとすると、入力の DP 自身にまだその結果が必要になる。

### 左半分が解けたところで、右半分へ送る

時間軸の区間 $$[l,r)$$ を中央の $$m$$ で分ける。

1. 先に $$[l,m)$$ 内の遷移を処理し、左半分の値を確定する。
2. 各道路の組について、左半分を出発する遷移を畳み込み、右半分 $$[m,r)$$ に着く分だけ足す。
3. すでに左側からの寄与を受け取った右半分を解く。

例えば区間 $$[0,4)$$ の途中で $$D_u(0)=1,\ D_u(1)=2$$ が確定し、ある辺の長さ 1・2・3 の道路数が $$3,5,7$$ だとする。このとき右半分への追加は、長さ 2 には $$1\cdot5+2\cdot3=11$$、長さ 3 には $$1\cdot7+2\cdot5=17$$。左半分内の長さ 1 への遷移はすでに処理したので、同じ畳み込みに出てきても取り込まない。

一般の区間では出発長さ $$s$$ を $$s-l$$ にずらす。道の長さの添字はずらさない。畳み込みの係数 $$t-l$$ が、到着長さ $$t$$ への寄与だ。左右を分けられないほど短くなったら、長さを昇順に進めて直接掛け足す。

<!-- /explanation:reasoning -->

<!-- explanation:problemSpecificElements -->

道の本数は「最後にどの道を選んだか」の選択肢の数なので、到達経路の本数に掛ける。同じ地点対は双方向だが、出発地点の DP 列は異なる。したがって同じ道路数の列を使って、両方向の寄与を別々に計算する。

<!-- /explanation:problemSpecificElements -->

<!-- explanation:correctness -->

長さ 0 の唯一の散歩を初期値とする。正の長さの散歩は最後の道を外すことで短い散歩と最後の道に一意に分かれ、遷移式はそれを過不足なく数える。遷移の長さを $$s<t$$ とすると、区間の分割で初めて $$s$$ が左、$$t$$ が右に入る箇所でちょうど一度その寄与が加算される。同じ直接計算区間に入った場合も、その区間の昇順処理で一度だけ加算される。各加算で使う出発値にはより短い散歩からの寄与がすでに入り、後から長い側からの寄与が入ることはない。よって終点の値が正しい。

<!-- /explanation:correctness -->

<!-- explanation:time -->

幅 $$L$$ の区間では、各道路の組につき $$O(L\log L)$$。同じ深さの区間幅の合計は高々 $$T+1$$ なので、全体は $$O((M+N)(T+1)+M(T+1)\log^2(T+1))$$。

<!-- /explanation:time -->

<!-- explanation:space -->

道路数と DP に $$O((M+N)(T+1))$$。一時的な畳み込み配列は一方向ずつ解放して再帰するのでこの範囲に収まる。

<!-- /explanation:space -->

<!-- explanation:constraintConsistency -->

地点および道路の組はそれぞれ最大 10、距離は $$T\le 4\times10^4$$。距離の全ペアを列挙する $$O(MT^2)$$ ではなく、距離軸を準線形の畳み込みで処理する。

<!-- /explanation:constraintConsistency -->

## C++23 実装例

<!-- explanation:implementationNotes -->

AtCoder Library の `convolution` と `modint998244353` を使う。道の列の添字 0 は 0 のままにして、長さ 0 の遷移を作らない。配列に長さ T を含めるため、最初の区間は [0,T+1)。

```cpp
#include <bits/stdc++.h>
#include <atcoder/convolution>
#include <atcoder/modint>
using namespace std;
using mint = atcoder::modint998244353;

struct Edge {
    int u, v;
    vector<mint> p;
};

void send(const vector<mint>& from, vector<mint>& to,
          const vector<mint>& kernel, int l, int mid, int r) {
    vector<mint> a(from.begin() + l, from.begin() + mid);
    auto c = atcoder::convolution(std::move(a), kernel);
    for (int t = mid; t < r; ++t) to[t] += c[t-l];
}

void solve(int l, int r, const vector<Edge>& edges, vector<vector<mint>>& dp) {
    if (r - l <= 32) {
        for (int s = l; s < r; ++s) {
            for (const auto& [u, v, p] : edges) {
                for (int t = s + 1; t < r; ++t) {
                    dp[u][t] += dp[v][s] * p[t-s];
                    dp[v][t] += dp[u][s] * p[t-s];
                }
            }
        }
        return;
    }
    int mid = (l + r) / 2;
    solve(l, mid, edges, dp);
    for (const auto& [u, v, p] : edges) {
        vector<mint> kernel(p.begin(), p.begin() + (r-l));
        send(dp[u], dp[v], kernel, l, mid, r);
        send(dp[v], dp[u], kernel, l, mid, r);
    }
    solve(mid, r, edges, dp);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, t;
    cin >> n >> m >> t;
    vector<Edge> edges(m);
    for (auto& [u, v, p] : edges) {
        cin >> u >> v;
        --u; --v;
        p.resize(t + 1);
        for (int d = 1, x; d <= t; ++d) {
            cin >> x;
            p[d] = x;
        }
    }
    vector dp(n, vector<mint>(t + 1));
    dp[0][0] = 1;
    solve(0, t + 1, edges, dp);
    cout << dp[0][t].val() << '\n';
}
```

<!-- /explanation:implementationNotes -->

## 復習ポイント

<!-- explanation:technique -->

### 畳み込みの入力がまだ分からないときは、確定済みの区間を使う

遷移の重みが添字の差だけで決まるなら、まとめて計算する形は畳み込みになる。普通の畳み込みは両方の列がそろっている前提だが、DP で片方が答え自身なら、出発側がすでに確定した区間まで絞る必要がある。分割統治では各遷移を「始点と終点が初めて左右に分かれる区間」に割り当てれば、左を先に確定させながら各遷移を一度ずつ処理できる。

### 畳み込みの不要な係数を DP に戻さない

切り出しで添字をずらした場合、係数の意味もずれる。処理したい到着位置だけを明示してから、使う係数の範囲を求める。小区間での直接計算も同じ出発・到着の割当てで行えば、FFT 系の定数倍を避けつつ重複は増えない。

<!-- /explanation:technique -->

<!-- explanation:reviewAdvice -->

漸化式に「過去の値 × 添字差だけで決まる係数」が現れたら、畳み込みを候補にする。DP が畳み込み自身に依存するときは、どのペアをいつ一度だけ足すかと、出発値がその時点で確定しているかをセットで確認する。

<!-- /explanation:reviewAdvice -->

## 出典

- [個別公式解説（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc213/editorial/2396) — source-abc213-editorial-2396-e053a5ddeaefef50ed297507ded11318df1661b6a53445324bb2fecb67ec32f5
- [公式問題（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc213/tasks/abc213_h) — source-abc213-h-problem-67e04f8bc5b8dac499f12a37a5e320099eff645eaa33ba256db445080344aac9
