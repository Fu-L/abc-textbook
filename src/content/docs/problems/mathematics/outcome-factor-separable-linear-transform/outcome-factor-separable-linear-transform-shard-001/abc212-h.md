---
title: "ABC212-H — Nim Counting"
draft: true
authoringUnit: {"problemId":"abc212-h","docPath":"src/content/docs/problems/mathematics/outcome-factor-separable-linear-transform/outcome-factor-separable-linear-transform-shard-001/abc212-h.md","learningOutcomeIds":["outcome-factor-separable-linear-transform"],"baselineId":"prereq-abc-advanced-v1","baselineVersion":"1.0.0","additionalPrerequisiteUnitIds":["unit-dp-game","unit-modular-arithmetic"],"excludedTopics":["分離可能線形変換・Walsh–Hadamard変換の発動条件・不変量を使わず、実装部品だけを偶然共有する解法。"],"tagIds":["tag-separable-linear-transform","tag-game-grundy-dp","tag-modular-arithmetic"],"sourceRevisionIds":["source-abc212-editorial-2359-f9d87ccd5416d18dffb837aeec421ac629ded4d482abbc978a9039a7e7de81bc","source-abc212-h-problem-6d59df27e1ea2613396368476fb4fd191681ddd9c65d0af29f3e91fed9a03e93"],"skill":{"name":"abc-explanation-author","version":"1.1.1","digest":"6bd0cedbc6c90633f956c417ce3444db244ddea7555e936896075a507a3349fa"},"revision":2,"claims":[{"key":"correctness","text":"山の並びのXOR値を $$x$$ とすると、マスク $$s$$ における符号は各山の符号の積です。よって長さ $$m$$ の全並びについて符号を足した値は $$F_s^m$$ です。長さ1から $$N$$ まで足し、さらに全マスクで平均すると、$$x=0$$ の並びは1を寄与し、$$x\\neq 0$$ の並びは符号が対で相殺されて0を寄与します。したがってこの平均は後手必勝の配置数です。全配置数から引くと先手必勝の配置だけが残ります。","sourceRevisionIds":["source-abc212-editorial-2359-f9d87ccd5416d18dffb837aeec421ac629ded4d482abbc978a9039a7e7de81bc","source-abc212-h-problem-6d59df27e1ea2613396368476fb4fd191681ddd9c65d0af29f3e91fed9a03e93"],"authorId":"person-codex","verificationStatus":"verified"}],"examples":[{"key":"cpp23-sample","learningOutcomeIds":["outcome-factor-separable-linear-transform"],"kind":"executable","language":"cpp","omissions":[],"environment":"GNU g++ 14.2.0 / C++23","input":"2 2\n1 2","procedure":["掲載コードを main.cpp に保存する。","g++ -std=c++23 -O2 main.cpp -o main","./main に入力を与える。"],"executionTarget":"src/content/docs/problems/mathematics/outcome-factor-separable-linear-transform/outcome-factor-separable-linear-transform-shard-001/abc212-h.md","expectedResult":"4","verificationStatus":"passed","learningUnitIds":[]}],"exercises":[],"kind":"full","primaryProblemId":null,"differenceSummary":null}
---

## 学習の位置

体系上の位置: [分離可能線形変換・Walsh–Hadamard変換](src/content/docs/learn/combinatorics-algebra/separable-linear-transform.md)

- Kronecker積で表される多次元線形変換を各軸の小変換へ分離し、stride走査で正変換または逆変換を計算できる。

先に読む単元:

- [ゲーム状態の勝敗とGrundy数](src/content/docs/learn/dynamic-programming/dp-game.md) — 状態遷移を設計できることを前提に、後続状態の勝敗やGrundy数から現在局面を分類する。
- [法上の四則演算・高速累乗・逆元](src/content/docs/learn/number-theory/modular-arithmetic.md) — 剰余を正規化して加減乗算し、二分累乗と逆元の存在条件を使って法上の除算や確率を計算する。

## 考察

使える山の大きさが $$K$$ 種類あり、山の個数を1個から $$N$$ 個まで選びます。山の並びは順序付きです。Nimでは、山の大きさをすべてXORした値が0なら後手勝ち、0でなければ先手勝ちです。そこで **全配置から、XORが0になる配置だけを引く** ことにします。

まず山の数を固定しましょう。各大きさが使えれば1、使えなければ0を入れた配列を $$C$$ とします。たとえば使える大きさが1と2なら、山が2個のとき、$$1\oplus1$$ と $$2\oplus2$$ は0、$$1\oplus2$$ と $$2\oplus1$$ は3です。XORごとに並びの個数を配列に入れれば、山を一つ追加する操作は「現在のXORと次の山の大きさをXORし、同じ結果をまとめる」ことになります。これがXOR畳み込みです。

ただし、この畳み込みを山の個数だけ繰り返すことはできません。和の畳み込みをFFTで積へ変えるのと同じように、**XORで組み合わせたときに値が掛け算になる物差し**を作ります。マスク $$s$$ を一つ固定し、整数 $$x$$ に、$$s$$ と $$x$$ が共有する立ったビットが偶数なら $$+1$$、奇数なら $$-1$$ を割り当てます。この符号を $$\chi_s(x)$$ と書きます。XORは各ビットの偶奇の足し算なので、$$\chi_s(x\oplus y)=\chi_s(x)\chi_s(y)$$ です。

各マスクについて、使える山の符号を足した値を $$F_s$$ とします。山を $$m$$ 個選んで得られる各並びの符号を足すと、各山の選択が独立なので $$F_s^m$$ になります。すべてのマスクに対する $$F_s$$ をまとめて計算するのがWalsh–Hadamard変換です。1ビットごとに配列をペアへ分け、値 $$(a,b)$$ を $$(a+b,a-b)$$ に置き換えます。マスクでそのビットを見ない場合は和、見る場合は差が必要だからです。

最後に、マスクを平均します。XORが0の並びは全マスクで符号が $$+1$$ なので平均が1になります。XORが0でない並びは、XOR値の立っているビットを一つ選ぶと、そのビットだけが違う二つのマスクで符号が反転して打ち消し合います。したがって、各マスクで $$F_s+\cdots+F_s^N$$ を求め、その平均を取るだけで、全長のXORが0の配置数が求まります。分布全部が不要なので、逆変換を最後まで行う必要はありません。

## 典型の発動条件

### Nim 和による勝敗判定

一手で一つの山だけを小さくする通常のNimなら、個々の手順を追わず、山の大きさのXORで勝敗を判定できます。XORが0の局面から一つの山を変えると必ず非零になり、非零からは最高位の立ったビットを持つ山を適切に減らして0に戻せます。今回はこの判定を、配置の分類に使います。

### XOR 畳み込みと Walsh–Hadamard 変換

選択を連結したときの添字が和ではなくXORなら、XOR畳み込みが対応します。マスクごとの符号はXORに対し積を保つので、同じ配列の畳み込みを何度も取る処理が成分ごとの累乗になります。欲しいのがXOR 0の個数だけなら、すべての成分を復元せず、変換値の平均だけを取れます。

## 問題固有の要素

長さが一つに固定されていないため、変換後の各値を1乗から $$N$$ 乗まで足します。畳み込みを長さごとに実行する必要はなく、各マスクの等比和を計算するだけです。マスク0では全部の符号が $$+1$$ なので、$$F_0=K$$。この成分の等比和が全配置数になります。

## 正当性

山の並びのXOR値を $$x$$ とすると、マスク $$s$$ における符号は各山の符号の積です。よって長さ $$m$$ の全並びについて符号を足した値は $$F_s^m$$ です。長さ1から $$N$$ まで足し、さらに全マスクで平均すると、$$x=0$$ の並びは1を寄与し、$$x\neq 0$$ の並びは符号が対で相殺されて0を寄与します。したがってこの平均は後手必勝の配置数です。全配置数から引くと先手必勝の配置だけが残ります。

## 実装上の注意

配列長は最大の山より大きい最小の2冪とします。法は奇素数で配列長が2冪なので、その逆元を使って平均を取れます。等比和を除算で求めるなら、比が法上で1のときは $$N$$、0のときは0です。比が負になることもあるので、剰余は非負に正規化します。

C++23の実装例です。コードを `main.cpp` に保存し、`g++ -std=c++23 -O2 main.cpp -o main` でコンパイルします。公式サンプル1を標準入力に与えると、公式の出力例1と一致します。

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

constexpr ll mod = 998244353;

ll power(ll a, ll n) {
    ll res = 1;
    for (; n > 0; n >>= 1, a = a * a % mod)
        if (n & 1) res = res * a % mod;
    return res;
}

ll geometric(ll a, int n) {
    if (a == 0) return 0;
    if (a == 1) return n;
    return a * (power(a, n) + mod - 1) % mod * power(a - 1, mod - 2) % mod;
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(k);
    for (int& x : a) cin >> x;
    int w = bit_ceil(unsigned(ranges::max(a) + 1));
    vector<ll> f(w);
    for (int x : a) f[x] = 1;

    for (int step = 1; step < w; step *= 2)
        for (int i = 0; i < w; i += 2 * step)
            for (int j = 0; j < step; ++j) {
                ll x = f[i + j], y = f[i + j + step];
                f[i + j] = (x + y) % mod;
                f[i + j + step] = (x - y + mod) % mod;
            }

    ll sum = 0;
    for (ll x : f) sum = (sum + geometric(x, n)) % mod;
    ll lose = sum * power(w, mod - 2) % mod;
    cout << (geometric(f[0], n) - lose + mod) % mod << '\n';
}
```

## 復習の核

- XORの状態を何度も合成するときは、ビットの内積の偶奇を符号に写すと、XORを積として扱える。
- 最終分布の一部しか要らないなら、逆変換全体が必要かを考える。XOR 0だけなら平均で取り出せる。

## 計算量と制約

### 時間

配列長を $$W$$ とします。変換は $$O(W\log W)$$、各マスクと全配置数の等比和はべき乗を使って $$O(W\log(N+1))$$ です。法の逆元の計算も各マスク当たり $$O(\log 998244353)$$ で、固定法なら定数です。

### 空間

変換は同じ配列を上書きするので $$O(W)$$ です。

### 制約との対応

山の大きさは $$2^{16}$$ 未満なので $$W\leq 2^{16}$$。山の個数が大きくても、その個数を1ずつ増やす処理はしません。

## 出典

- [個別公式解説（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/editorial/2359) — source-abc212-editorial-2359-f9d87ccd5416d18dffb837aeec421ac629ded4d482abbc978a9039a7e7de81bc
- [公式問題（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/tasks/abc212_h) — source-abc212-h-problem-6d59df27e1ea2613396368476fb4fd191681ddd9c65d0af29f3e91fed9a03e93
