---
title: "ABC212-H — Nim Counting"
draft: true
readingFormat: cp-explanation-v1
headingAliases: {"考察":"解法の考察","正当性":"解法の考察","問題固有の要素":"解法の考察","計算量と制約":"解法の考察","時間":"解法の考察","空間":"解法の考察","制約との対応":"解法の考察","実装上の注意":"c23-実装例","典型の発動条件":"復習ポイント","復習の核":"復習ポイント"}
authoringUnit: {"problemId":"abc212-h","docPath":"src/content/docs/problems/mathematics/outcome-factor-separable-linear-transform/outcome-factor-separable-linear-transform-shard-001/abc212-h.md","learningOutcomeIds":["outcome-factor-separable-linear-transform"],"baselineId":"prereq-abc-advanced-v1","baselineVersion":"1.0.0","additionalPrerequisiteUnitIds":["unit-dp-game","unit-modular-arithmetic"],"excludedTopics":["分離可能線形変換・Walsh–Hadamard変換の発動条件・不変量を使わず、実装部品だけを偶然共有する解法。"],"tagIds":["tag-separable-linear-transform","tag-game-grundy-dp","tag-modular-arithmetic"],"sourceRevisionIds":["source-abc212-editorial-2359-f9d87ccd5416d18dffb837aeec421ac629ded4d482abbc978a9039a7e7de81bc","source-abc212-h-problem-6d59df27e1ea2613396368476fb4fd191681ddd9c65d0af29f3e91fed9a03e93"],"skill":{"name":"abc-explanation-author","version":"1.1.1","digest":"6bd0cedbc6c90633f956c417ce3444db244ddea7555e936896075a507a3349fa"},"revision":4,"claims":[{"key":"correctness","text":"Nim では XOR が 0 の局面から合法手で 0 を保つことはできない。非零なら XOR の最高位ビットが立つ山を一つ選び、その大きさと現在の XOR の排他的論理和へ減らせば、全体を 0 にできる。その山では最高の変化ビットが 1 から 0 になるので合法な減少である。終局は XOR 0 だから勝敗判定が成り立つ。XOR が非零のとき、立っているビットを一つ選んでマスクの同じビットを反転すると、符号和の項が反対符号のペアに分かれる。XOR が 0 なら全項が 1 で、符号和を $$B$$ で割ると判定になる。マスクごとの符号は山ごとの積に分解でき、各山の選択が独立で順序付きなので、その和は山の個数 $$m$$ に対して $$W_s^m$$ になる。従って全マスク・全長に足した式は敗北配置をちょうど一度ずつ数え、全配置から除けばよい。","sourceRevisionIds":["source-abc212-editorial-2359-f9d87ccd5416d18dffb837aeec421ac629ded4d482abbc978a9039a7e7de81bc","source-abc212-h-problem-6d59df27e1ea2613396368476fb4fd191681ddd9c65d0af29f3e91fed9a03e93"],"authorId":"person-codex","verificationStatus":"verified"}],"examples":[{"key":"cpp23-reference","learningOutcomeIds":["outcome-factor-separable-linear-transform"],"kind":"executable","language":"cpp","omissions":[],"environment":"GNU g++ 14.2, C++23","input":"2 2\n1 2","procedure":["コードブロックを main.cpp に保存し、g++ -std=c++23 -O2 main.cpp でコンパイルする。","公式の入力例 1 を実行して出力例 1 と照合する。"],"executionTarget":"src/content/docs/problems/mathematics/outcome-factor-separable-linear-transform/outcome-factor-separable-linear-transform-shard-001/abc212-h.md","expectedResult":"4","verificationStatus":"passed","learningUnitIds":[]}],"exercises":[],"kind":"full","primaryProblemId":null,"differenceSummary":null}
---

## 学習の位置

体系上の位置: [分離可能線形変換・Walsh–Hadamard変換](src/content/docs/learn/combinatorics-algebra/separable-linear-transform.md)

- Kronecker積で表される多次元線形変換を各軸の小変換へ分離し、stride走査で正変換または逆変換を計算できる。

先に読む単元:

- [ゲーム状態の勝敗とGrundy数](src/content/docs/learn/dynamic-programming/dp-game.md) — 状態遷移を設計できることを前提に、後続状態の勝敗やGrundy数から現在局面を分類する。
- [法上の四則演算・高速累乗・逆元](src/content/docs/learn/number-theory/modular-arithmetic.md) — 剰余を正規化して加減乗算し、二分累乗と逆元の存在条件を使って法上の除算や確率を計算する。

## 問題の要約

<!-- explanation:summary -->

山を 1 個以上 $$N$$ 個以下並べ、各山の石の数を $$K$$ 種類の候補から独立に選ぶ。双方が最善を尽くしたとき、Nim で先手が勝つ並べ方を数える。山の順序は区別する。石の数は 16 ビットに収まり、$$N\le2\times10^5$$。 答えは $$998244353$$ で割った余り。

<!-- /explanation:summary -->

## 解法の考察

<!-- explanation:reasoning -->

先手が負ける配置だけに絞ると、知りたいのは XOR が 0 になる個数。ビットの偶奇を符号で表すと、配置全体の計算を山一つの計算へ分けられる。

### XOR の値を全部知る必要はない

Nim では全ての山の XOR が 0 のときだけ先手が負ける。したがって全配置数から XOR が 0 のものだけ引けばよい。XOR を状態にして山を一つ足す DP も書けるが、最大 65536 種類の状態から山の候補すべてを試す遷移を、山の個数だけ繰り返すのは重い。そこでゴールを「XOR が 0 かを判定する」ことに絞る。

### ビットの偶奇を、掛け合わせられる符号にする

まず 1 ビットだけなら、偶数回現れたかどうかは $$\bigl(1+(-1)^{\text{出現回数}}\bigr)/2$$ で表せる。奇数回なら符号が打ち消し合って 0、偶数回なら二つとも正で 1 になる。複数ビットでもこの判定をビットごとに掛け合わせればよい。分子の積を展開すると、各項は「どのビットで符号を取るか」を表すマスク $$s$$ に対応する。

$$B=2^{16}$$ とし、$$c_s(x)=(-1)^{\mathrm{popcount}(s\mathbin{\&}x)}$$ とすると、XOR の結果を $$x$$ としたときの判定は次の形になる。

$$
[x=0]=\frac{1}{B}\sum_{s=0}^{B-1}c_s(x).
$$

大事なのは $$c_s(x\oplus y)=c_s(x)c_s(y)$$ となることだ。同じビットが二回立てば、XOR では消え、符号でもマイナスが二回掛かって消える。マスクを固定して全配置へ足し上げると、各山を独立に選べるので、山 $$m$$ 個の寄与は $$W_s^m$$ になる。ただし $$W_s=\sum_{i=1}^K c_s(A_i)$$ は、山一つを選んだときの符号の総和だ。

例えば山の候補が 1 と 3 だけなら、マスク 2 で見る上位ビットの符号はそれぞれ $$+1,-1$$、よって $$W_2=0$$。山を二つ選ぶ四通りの符号は $$+,-,-,+$$ で、足し合わせるとやはり 0。全組を足してから打ち消す計算を、山一つの段階に押し戻せている。

### 二つの繰り返しをまとめる

マスク全部の $$W_s$$ を直接作ると $$O(BK)$$ かかる。候補値の出現表を作り、ビットを一つずつ処理しよう。そのビットだけ違う二つの値から、マスクの対応ビットが 0 なら和、1 なら差を取る。これを全ビットに対して繰り返すと、各マスクについて選んだビットだけに符号を付けた和ができる。これが XOR 用の高速 Walsh–Hadamard 変換だ。

もう一つは山の個数のループだ。$$G(w)=w+w^2+\cdots+w^N$$ を一度求める処理を用意する。等比数列の割り算を使う代わりに、「長さ $$n$$ のブロックが持つべき $$w^n$$ と和」を組にする。後ろのブロックの各項を前の長さだけずらせば、二つのブロックを連結できる。倍々で伸ばし、$$N$$ の二進表示に必要な長さだけつなげると $$O(\log N)$$。$$W_0=K$$ なので、全配置数と引くべき配置数を同じ配列から取得できる。

$$
\text{答え}=G(K)-B^{-1}\sum_{s=0}^{B-1}G(W_s).
$$

<!-- /explanation:reasoning -->

<!-- explanation:problemSpecificElements -->

各山の候補は同じで、どの場所でも独立に選べる。この二条件があるため、マスクごとの寄与が異なる和の積ではなく、同じ値のべきになる。値が相異なるので、出現表は値が候補かどうかの 0/1 でよい。

<!-- /explanation:problemSpecificElements -->

<!-- explanation:correctness -->

Nim では XOR が 0 の局面から合法手で 0 を保つことはできない。非零なら XOR の最高位ビットが立つ山を一つ選び、その大きさと現在の XOR の排他的論理和へ減らせば、全体を 0 にできる。その山では最高の変化ビットが 1 から 0 になるので合法な減少である。終局は XOR 0 だから勝敗判定が成り立つ。XOR が非零のとき、立っているビットを一つ選んでマスクの同じビットを反転すると、符号和の項が反対符号のペアに分かれる。XOR が 0 なら全項が 1 で、符号和を $$B$$ で割ると判定になる。マスクごとの符号は山ごとの積に分解でき、各山の選択が独立で順序付きなので、その和は山の個数 $$m$$ に対して $$W_s^m$$ になる。従って全マスク・全長に足した式は敗北配置をちょうど一度ずつ数え、全配置から除けばよい。

<!-- /explanation:correctness -->

<!-- explanation:time -->

変換に $$O(B\log B)$$、全成分の等比和に $$O(B\log(N+1))$$。入力も含め $$O(K+B(\log B+\log(N+1)))$$。

<!-- /explanation:time -->

<!-- explanation:space -->

長さ $$B$$ の配列をその場で変換するので $$O(B)$$。

<!-- /explanation:space -->

<!-- explanation:constraintConsistency -->

$$B=65536$$ で変換は 16 段、$$N\le2\times10^5$$ なので等比和は最大 18 段。各成分で $$N$$ 項を列挙したり、山候補とマスクの全組を調べたりする必要はない。

<!-- /explanation:constraintConsistency -->

## C++23 実装例

<!-- explanation:implementationNotes -->

変換中は負の符号も法の剰余として扱う。$$B$$ での割り算は、$$B$$ が法と互いに素なので逆元を掛ける。`geom` は現在選んだブロックの前に次のブロックを付け、後ろにある項をその長さだけずらす。長さ 0 の和を初期値 0 とし、最後も定数項は含めない。

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;
constexpr int MOD = 998244353, B = 1 << 16;

int add(int a, int b) {
    int c = a + b;
    return c >= MOD ? c - MOD : c;
}

int sub(int a, int b) { return add(a, MOD - b); }
int mul(int a, int b) { return ll(a) * b % MOD; }

int power(int a, int n) {
    int r = 1;
    for (; n; n >>= 1, a = mul(a, a))
        if (n & 1) r = mul(r, a);
    return r;
}

// Sum of w^1 through w^n, with no division.
int geom(int w, int n) {
    int sum = 0, block_sum = w, block_power = w;
    for (; n; n >>= 1) {
        if (n & 1) sum = add(block_sum, mul(block_power, sum));
        block_sum = add(block_sum, mul(block_power, block_sum));
        block_power = mul(block_power, block_power);
    }
    return sum;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> w(B);
    for (int i = 0, a; i < k; ++i) {
        cin >> a;
        w[a] = 1;
    }
    for (int len = 1; len < B; len *= 2)
        for (int i = 0; i < B; i += 2 * len)
            for (int j = 0; j < len; ++j) {
                int x = w[i+j], y = w[i+j+len];
                w[i+j] = add(x, y);
                w[i+j+len] = sub(x, y);
            }
    int sum = 0;
    for (int x : w) sum = add(sum, geom(x, n));
    cout << sub(geom(w[0], n), mul(sum, power(B, MOD - 2))) << '\n';
}
```

<!-- /explanation:implementationNotes -->

## 復習ポイント

<!-- explanation:technique -->

### 独立な選択を、変換で積に変える

XOR のように添字の合成に規則がある数え上げでは、その合成を積に写す関数を探す。XOR ならビットの線形な偶奇が使える。マスクごとの符号和を作る変換は、各ビットについて同じ和・差を適用するので、全マスクと全値を組み合わせずに済む。XOR ではない添字の合成に、この符号が使えるとは限らない。

### 等比和も、長い操作の前計算と同じ発想でまとめる

固定した $$w$$ について、長さ $$a$$ と $$b$$ の等比和を連結すれば、後半には $$w^a$$ 倍を掛ける。長さごとにべきと和をそろえて持てば、同じ長さを二つ合わせる操作と、必要な長さを足す操作が同じ式で書ける。剰余環で除算が難しい場合にも使える。

<!-- /explanation:technique -->

<!-- explanation:reviewAdvice -->

- ビットごとの偶奇を数えたいときは、偶奇を符号にして、XOR の結合を掛け算に移せないか考える。
- XOR 畳み込みを使う問題でも、欲しいのが特定の値だけなら、逆変換全体ではなくその係数を取り出す式を探す。
- 等比和の割り算で特殊値が出るなら、べきと和を一組にしてブロックを連結する。

<!-- /explanation:reviewAdvice -->

## 出典

- [個別公式解説（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/editorial/2359) — source-abc212-editorial-2359-f9d87ccd5416d18dffb837aeec421ac629ded4d482abbc978a9039a7e7de81bc
- [公式問題（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/tasks/abc212_h) — source-abc212-h-problem-6d59df27e1ea2613396368476fb4fd191681ddd9c65d0af29f3e91fed9a03e93
