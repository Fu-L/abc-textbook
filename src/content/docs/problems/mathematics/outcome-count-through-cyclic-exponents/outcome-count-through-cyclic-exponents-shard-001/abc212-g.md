---
title: "ABC212-G — Power Pair"
draft: true
authoringUnit: {"problemId":"abc212-g","docPath":"src/content/docs/problems/mathematics/outcome-count-through-cyclic-exponents/outcome-count-through-cyclic-exponents-shard-001/abc212-g.md","learningOutcomeIds":["outcome-count-through-cyclic-exponents"],"baselineId":"prereq-abc-advanced-v1","baselineVersion":"1.0.0","additionalPrerequisiteUnitIds":["unit-divisor-mobius-inversion","unit-gcd-structure","unit-multiplicative-order-periods","unit-prime-divisor"],"excludedTopics":["乗法的位数から最小周期だけを求める問題。"],"tagIds":["tag-cyclic-exponent-counting","tag-divisor-mobius-inversion","tag-gcd-structure","tag-prime-divisor-decomposition"],"sourceRevisionIds":["source-abc212-editorial-2289-49aaac05cb6d52e864368fbc58b708e72c1fec51fdad952bf09ce972fe3c3e05","source-abc212-g-problem-f65fb746f6879413a4cd941249813537299f67580d7a2dabd97fb9216f17b9d5"],"skill":{"name":"abc-explanation-author","version":"1.1.1","digest":"6bd0cedbc6c90633f956c417ce3444db244ddea7555e936896075a507a3349fa"},"revision":2,"claims":[{"key":"correctness","text":"原始根による対応は非零剰余と指数 $$0,\\ldots,L-1$$ の全単射です。底の指数を $$a$$ とすると、$$r^{an}$$ が繰り返す周期は $$an\\equiv 0\\pmod L$$ を満たす最小の正の $$n$$ で、$$L/\\gcd(a,L)$$ です。その周期内では指数が重複しないため、到達先数も同じ値です。\n\n約数 $$g$$ の倍数である指数は、最大公約数が $$g$$ の倍数であるグループに過不足なく分かれます。大きい約数から処理して真の倍数の確定個数を引くと、最大公約数がちょうど $$g$$ の指数を正しく数えられます。この個数に $$L/g$$ を掛けて合計すれば非零の底の組を一度ずつ数え、$$x=0$$ の1組を足せばすべての組が揃います。","sourceRevisionIds":["source-abc212-editorial-2289-49aaac05cb6d52e864368fbc58b708e72c1fec51fdad952bf09ce972fe3c3e05","source-abc212-g-problem-f65fb746f6879413a4cd941249813537299f67580d7a2dabd97fb9216f17b9d5"],"authorId":"person-codex","verificationStatus":"verified"}],"examples":[],"exercises":[],"kind":"full","primaryProblemId":null,"differenceSummary":null}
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

## 考察

素数 $$P$$ を法として、ある正整数 $$n$$ に対し $$x^n\equiv y\pmod P$$ となる組を数えます。同じ $$y$$ に何度到達しても、組として数えるのは1回だけです。そこで、指数を列挙せず、**底ごとに何種類の値へ到達するか**を数えます。

$$x=0$$ は $$(0,0)$$ の1組だけです。以下では $$x\neq 0$$ とし、$$L=P-1$$ と置きます。原始根 $$r$$ があれば、すべての非零剰余を $$r^a$$（$$0\leq a<L$$）で一意に表せます。実際に $$r$$ を求める必要はありません。$$x=r^a$$ に対して $$x^n=r^{an}$$ ですから、到達先を調べる問題は、**長さ $$L$$ の円周を幅 $$a$$ で何度も進む**問題になります。

たとえば $$P=13$$ なら円周の長さは12です。幅8で進むと $$8,4,0,8,\ldots$$ と3点で一周し、幅6なら $$6,0,6,\ldots$$ と2点で一周します。0も正の回数で戻ってくるので、到達先の一つです。一般に、初めて0へ戻る正の回数は、$$an$$ が $$L$$ の倍数になる最小の $$n$$、すなわち $$L/\gcd(a,L)$$ です。

残る問題は、同じ $$g=\gcd(a,L)$$ を持つ指数をまとめて数えることです。$$g$$ は $$L$$ の約数しか取りません。「最大公約数がちょうど $$g$$」は数えにくくても、「指数が $$g$$ の倍数」は $$0\leq a<L$$ に $$L/g$$ 個あります。そこから、最大公約数が $$g$$ の真の倍数であるグループを引けば、ちょうど $$g$$ の個数が残ります。そこで、約数を大きい順に処理します。

たとえば $$L=12,\ g=4$$ なら候補は指数 $$0,4,8$$ です。最大公約数が12の指数0を引くと、指数4と8だけが残ります。どちらも到達先は3個なので、このグループは合計6組を作ります。全グループの寄与と $$x=0$$ の1組を足して終了です。

## 典型の発動条件

### 原始根による指数化

素数を法とする非零剰余で、累乗や積が作る集合を数えるなら、原始根で「値」から「指数」に移せないか考えます。指数の加算は $$P-1$$ を法とするため、見慣れた倍数・合同式・最大公約数の問題に変わります。原始根を道具として存在だけ使う場合、それを探索する必要はありません。

### 約数上の包除的集計

「最大公約数がちょうどこの値」が知りたいときは、まず「この値で割り切れる」という緩い条件を数えます。上の約数で確定済みの個数を引けば、個別に指数を調べずに正確なグループサイズが分かります。この引き算が成り立つのは、指数がそれぞれ一つの最大公約数グループに属するからです。

## 問題固有の要素

指数0は非零剰余の値1を表します。底が0のケースとは無関係です。指数0のグループを $$\gcd(0,L)=L$$ として通常どおり数え、底が0の1組は最後に加えます。

## 正当性

原始根による対応は非零剰余と指数 $$0,\ldots,L-1$$ の全単射です。底の指数を $$a$$ とすると、$$r^{an}$$ が繰り返す周期は $$an\equiv 0\pmod L$$ を満たす最小の正の $$n$$ で、$$L/\gcd(a,L)$$ です。その周期内では指数が重複しないため、到達先数も同じ値です。

約数 $$g$$ の倍数である指数は、最大公約数が $$g$$ の倍数であるグループに過不足なく分かれます。大きい約数から処理して真の倍数の確定個数を引くと、最大公約数がちょうど $$g$$ の指数を正しく数えられます。この個数に $$L/g$$ を掛けて合計すれば非零の底の組を一度ずつ数え、$$x=0$$ の1組を足せばすべての組が揃います。

## 実装上の注意

約数の列挙では平方根が整数のときに同じ約数を二度入れないようにします。グループの個数そのものは64ビットで保持できますが、$$L/g$$ との積は64ビットに収まらない場合があるので、掛ける前にそれぞれを法で割った余りにします。

掲載用の [C++23実装例](/examples/abc212-g.cpp) を `main.cpp` として保存し、`g++ -std=c++23 -O2 main.cpp -o main` でコンパイルします。公式サンプル1の入力 `3` に対して `4` を出力します。

## 復習の核

- 同じ値への到達の重複を数えたくなければ、最初の一周に含まれる値の数を見る。
- 周期が最大公約数だけで決まったら、その最大公約数の候補は法の約数に限られる。

## 計算量と制約

### 時間

$$L$$ の約数の個数を $$D$$ とします。試し割りと約数の整列に $$O(\sqrt L + D\log D)$$、約数間の倍数チェックに $$O(D^2)$$、合計 $$O(\sqrt L+D^2)$$ です。

### 空間

約数と各グループの個数を持つので $$O(D)$$ です。

### 制約との対応

$$P\leq 10^{12}$$ では指数全体を調べられませんが、試し割りは最大約100万回です。公式解説が示すこの範囲の約数個数の上限は6720であり、約数ペアのチェックは最大でも約2260万回です。

## 出典

- [個別公式解説（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/editorial/2289) — source-abc212-editorial-2289-49aaac05cb6d52e864368fbc58b708e72c1fec51fdad952bf09ce972fe3c3e05
- [公式問題（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/tasks/abc212_g) — source-abc212-g-problem-f65fb746f6879413a4cd941249813537299f67580d7a2dabd97fb9216f17b9d5
