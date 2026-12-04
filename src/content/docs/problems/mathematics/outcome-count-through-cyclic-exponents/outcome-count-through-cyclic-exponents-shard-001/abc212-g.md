---
title: "ABC212-G — Power Pair"
draft: true
readingFormat: cp-explanation-v1
headingAliases: {"考察":"解法の考察","正当性":"解法の考察","問題固有の要素":"解法の考察","計算量と制約":"解法の考察","時間":"解法の考察","空間":"解法の考察","制約との対応":"解法の考察","実装上の注意":"c23-実装例","典型の発動条件":"復習ポイント","復習の核":"復習ポイント"}
authoringUnit: {"problemId":"abc212-g","docPath":"src/content/docs/problems/mathematics/outcome-count-through-cyclic-exponents/outcome-count-through-cyclic-exponents-shard-001/abc212-g.md","learningOutcomeIds":["outcome-count-through-cyclic-exponents"],"baselineId":"prereq-abc-advanced-v1","baselineVersion":"1.0.0","additionalPrerequisiteUnitIds":["unit-divisor-mobius-inversion","unit-gcd-structure","unit-multiplicative-order-periods","unit-prime-divisor"],"excludedTopics":["乗法的位数から最小周期だけを求める問題。"],"tagIds":["tag-cyclic-exponent-counting","tag-divisor-mobius-inversion","tag-gcd-structure","tag-prime-divisor-decomposition"],"sourceRevisionIds":["source-abc212-editorial-2289-49aaac05cb6d52e864368fbc58b708e72c1fec51fdad952bf09ce972fe3c3e05","source-abc212-g-problem-f65fb746f6879413a4cd941249813537299f67580d7a2dabd97fb9216f17b9d5"],"skill":{"name":"abc-explanation-author","version":"1.1.1","digest":"6bd0cedbc6c90633f956c417ce3444db244ddea7555e936896075a507a3349fa"},"revision":4,"claims":[{"key":"correctness","text":"非零剰余は原始根の指数と一対一に対応する。指数の歩幅 $$a$$ の周期は、$$L$$ が $$da$$ を割る最小の正の $$d$$、すなわち $$L/\\gcd(L,a)$$ である。周期が $$d$$ となる歩幅は、$$a=(L/d)b$$ かつ $$\\gcd(d,b)=1$$ を満たすものにちょうど対応するので $$\\varphi(d)$$ 個ある。周期内の到達先は全て相異なり、正の指数 $$1,\\ldots,d$$ だけで全て出現する。したがって非零の答えは約数ごとの重みの和になる。約数の素因数ごとの指数選択は独立で、互いに素な因子の間では重みも掛け合わせられるので、展開前の積を計算して同じ和を得る。あとは唯一のゼロの組を足す。","sourceRevisionIds":["source-abc212-editorial-2289-49aaac05cb6d52e864368fbc58b708e72c1fec51fdad952bf09ce972fe3c3e05","source-abc212-g-problem-f65fb746f6879413a4cd941249813537299f67580d7a2dabd97fb9216f17b9d5"],"authorId":"person-codex","verificationStatus":"verified"}],"examples":[],"exercises":[],"kind":"full","primaryProblemId":null,"differenceSummary":null}
---

## 学習の位置

体系上の位置: [巡回群を指数化して数える](src/content/docs/learn/number-theory/cyclic-group-exponent-counting.md)

- 巡回部分群を指数と約数格子で分類し、重複を補正して対象を数えられる。

先に読む単元:

- [約数格子のzeta・Möbius反転](src/content/docs/learn/combinatorics-algebra/divisor-mobius-inversion.md) — 素因数・約数分解で得た考え方と実装を再利用し、約数格子のzeta・Möbius反転の発動条件・正当化・境界を重複なく学ぶ。
- [gcd不変量・差分構造](src/content/docs/learn/number-theory/gcd-structure.md) — 差・周期・range条件に共通するgcd不変量を抽出し、共通因子や剰余classを分離する。その発動条件と正当化原理を比較可能な独立教材として学ぶ。
- [乗法的位数から最小周期を求める](src/content/docs/learn/number-theory/multiplicative-order-periods.md) — 合同算術と約数分解を使えることを前提に、最小周期を乗法的位数へ帰着して約数から絞る。
- [素因数分解と約数構造](src/content/docs/learn/number-theory/prime-divisor.md) — 初歩的な素因数分解を、指数vectorと約数格子へ条件を分解する道具として発展させる。

この解説で扱わないこと:

- 乗法的位数から最小周期だけを求める問題。

## 問題の要約

<!-- explanation:summary -->

素数 $$P$$ に対し、$$0\le x,y<P$$ の順序つきの組のうち、ある正整数 $$n$$ について $$x^n\equiv y\pmod{P}$$ となるものを数える。$$P\le10^{12}$$ なので全ての底を試すことはできない。 答えは $$998244353$$ で割った余り。

<!-- /explanation:summary -->

## 解法の考察

<!-- explanation:reasoning -->

すべての底を試す代わりに、べきが何回で一周するかで底を分類する。同じ周期の底はまとめて数えられ、最後は素因数ごとの小さな和の積になる。

### 何乗で着くかではなく、何種類に着くか

例えば $$P=7,\ x=2$$ なら、正のべきは $$2,4,1,2,\dots$$ と巡る。到達先は 3 種類で、「その $$y$$ に到達する指数はいくつあるか」は関係ない。この一周の長さを $$x$$ の位数と呼ぶ。$$x=0$$ は別扱いで、組 $$(0,0)$$ 一つを加えればよい。

### 原始根の指数の上では、掛け算が足し算

$$L=P-1$$ とする。素数を法とする非零剰余には、べきを並べると全要素を一周できる数 $$g$$（原始根）が存在する。各 $$x$$ を $$x=g^a$$、$$0\le a<L$$ と置くと、べき乗の列は指数の円周上を $$a$$ ずつ進む列になる。$$g$$ の値や、入力値を指数に直す処理は不要だ。円周上の全ての出発幅 $$a$$ を数えるためだけに使う。

一周の長さが $$d$$ なら、$$d$$ は $$L$$ の約数で、歩幅は $$a=(L/d)b$$ と書ける。このとき、縮めた長さ $$d$$ の円周で歩幅 $$b$$ がきっかり一周を作る条件は $$\gcd(b,d)=1$$。例えば長さ 6 では歩幅 2 と 4 がともに長さ 3 の周期を作る。共通の 2 を除くと、長さ 3 に対する歩幅 1 と 2 だ。

よって位数 $$d$$ の $$x$$ は、$$0\le b<d$$ で $$d$$ と互いに素なものの個数、すなわちオイラーのトーシェント $$\varphi(d)$$ 個ある。$$d=1$$ では歩幅 0 だけで、$$\varphi(1)=1$$ と合う。一つの $$x$$ が $$d$$ 個の $$y$$ を作るため、残る式は $$1+\sum_{d\mid L}d\varphi(d)$$ だ。

### 約数を並べなくても総和を作れる

$$L$$ の素因数分解を $$L=\prod_i q_i^{e_i}$$ とすると、約数を選ぶことは、各素数の指数を独立に $$0$$ から $$e_i$$ の間で選ぶことと同じだ。さらに互いに素な数の間では $$\varphi$$ が乗法的なので、重み $$d\varphi(d)$$ 自体も各素数の重みの積になる。和の中の全組を展開する代わりに、先に素数ごとに足してから掛ければよい。

$$
1+\prod_i\left(1+\sum_{j=1}^{e_i}q_i^j(q_i^j-q_i^{j-1})\right).
$$

ここで $$\varphi(q_i^j)$$ は、$$q_i^j$$ 個の剰余から $$q_i$$ の倍数を外した個数。例えば $$L=6$$ なら、素数 2 の因子は $$1+2\cdot1=3$$、3 の因子は $$1+3\cdot2=7$$。非零の組が $$21$$、ゼロの組も入れて $$22$$ になる。

<!-- /explanation:reasoning -->

<!-- explanation:problemSpecificElements -->

底が 0 の場合は正の指数しか選べないので到達先は 0 だけ。底が非零の場合は到達先も非零になる。したがって、非零の巡回構造を壊さず最後に 1 を足せる。

<!-- /explanation:problemSpecificElements -->

<!-- explanation:correctness -->

非零剰余は原始根の指数と一対一に対応する。指数の歩幅 $$a$$ の周期は、$$L$$ が $$da$$ を割る最小の正の $$d$$、すなわち $$L/\gcd(L,a)$$ である。周期が $$d$$ となる歩幅は、$$a=(L/d)b$$ かつ $$\gcd(d,b)=1$$ を満たすものにちょうど対応するので $$\varphi(d)$$ 個ある。周期内の到達先は全て相異なり、正の指数 $$1,\ldots,d$$ だけで全て出現する。したがって非零の答えは約数ごとの重みの和になる。約数の素因数ごとの指数選択は独立で、互いに素な因子の間では重みも掛け合わせられるので、展開前の積を計算して同じ和を得る。あとは唯一のゼロの組を足す。

<!-- /explanation:correctness -->

<!-- explanation:time -->

$$P-1$$ の試し割りに $$O(\sqrt{P})$$。各素因数の指数にわたる和の計算に $$O(\log P)$$、全体は $$O(\sqrt P)$$。

<!-- /explanation:time -->

<!-- explanation:space -->

素因数を見つけた時点で局所和を掛けるため、追加領域は $$O(1)$$。

<!-- /explanation:space -->

<!-- explanation:constraintConsistency -->

$$P\le10^{12}$$ でも試し割りの範囲は最大 $$10^6$$。原始根の探索や約数の全列挙は行わない。

<!-- /explanation:constraintConsistency -->

## C++23 実装例

<!-- explanation:implementationNotes -->

$$q^j$$ と $$q^j-q^{j-1}$$ は剰余だけ更新する。両者をそのまま掛けると 64 ビットを超えうるが、法を取った値の積なら符号付き 64 ビットに収まる。$$P=2$$ では素因数がないので、空積 1 とゼロの組で答えは 2。

[C++23 の実装例を開く][cpp-example]

[cpp-example]: /examples/abc212-g.cpp

<!-- /explanation:implementationNotes -->

## 復習ポイント

<!-- explanation:technique -->

### 原始根で指数の加法に移す

値の乗法に規則が見えないときでも、対象全体が巡回群なら一つの生成元の指数で表せる。離散対数を実際に求めるのは一般に重いが、本問のように全要素にわたる個数を数えるだけなら、指数全体との一対一対応だけで十分。合成数を法にした場合や逆元がない値を含む場合に、全体が同じように一周するとは限らない。

### 乗法的な重みの約数和を、素数ごとの積へ

重みが互いに素な二因子に分解できるなら、約数の素因数指数を一つずつ独立に足せる。トーシェントの乗法性は、互いに素な二つの法について、元の剰余と二つの剰余の組が中国剰余定理で一対一に対応することから分かる。両方の法と互いに素という条件も独立なので、個数も積になる。逆に、約数の桁数のように素因数をまたいで決まる重みには、この分解をそのまま使えない。

<!-- /explanation:technique -->

<!-- explanation:reviewAdvice -->

- 素数を法とするべき乗で、具体的な値ではなく全要素の周期分布だけを知りたいなら、原始根を仮定して指数の円周に移せないか考える。
- 約数和が素因数ごとの重みの積なら、各指数の選び方を総当たりせず、局所和の積を組み立てる。

<!-- /explanation:reviewAdvice -->

## 出典

- [個別公式解説（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/editorial/2289) — source-abc212-editorial-2289-49aaac05cb6d52e864368fbc58b708e72c1fec51fdad952bf09ce972fe3c3e05
- [公式問題（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/tasks/abc212_g) — source-abc212-g-problem-f65fb746f6879413a4cd941249813537299f67580d7a2dabd97fb9216f17b9d5
