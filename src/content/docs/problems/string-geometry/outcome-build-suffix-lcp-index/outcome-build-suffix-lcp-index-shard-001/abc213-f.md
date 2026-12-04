---
title: "ABC213-F — Common Prefixes"
draft: true
readingFormat: cp-explanation-v1
headingAliases: {"考察":"解法の考察","正当性":"解法の考察","問題固有の要素":"解法の考察","計算量と制約":"解法の考察","時間":"解法の考察","空間":"解法の考察","制約との対応":"解法の考察","実装上の注意":"c23-実装例","典型の発動条件":"復習ポイント","復習の核":"復習ポイント"}
authoringUnit: {"problemId":"abc213-f","docPath":"src/content/docs/problems/string-geometry/outcome-build-suffix-lcp-index/outcome-build-suffix-lcp-index-shard-001/abc213-f.md","learningOutcomeIds":["outcome-build-suffix-lcp-index"],"baselineId":"prereq-abc-advanced-v1","baselineVersion":"1.0.0","additionalPrerequisiteUnitIds":["unit-monotone-stack-queue"],"excludedTopics":["rolling hashによる一致比較と回文半径。"],"tagIds":["tag-suffix-lcp-index","tag-monotone-stack-queue"],"sourceRevisionIds":["source-abc213-editorial-2391-534c84f6432876508004b5c292c65c02485f600cd78973b126d80cdd50be2a0d","source-abc213-f-problem-db1b92140a905bd0d6d2a457fed88756303e0d045ee8df1a5f163cd555443a82"],"skill":{"name":"abc-explanation-author","version":"1.1.1","digest":"6bd0cedbc6c90633f956c417ce3444db244ddea7555e936896075a507a3349fa"},"revision":4,"claims":[{"key":"correctness","text":"辞書順で二接尾辞が長さ $$d$$ の接頭辞を共有することと、それらの間の全隣接ペアが共有することは同値である。したがって全ペアの LCP は隣接区間の最小値に一致する。片方向の走査では、スタックが現在の右端で終わる各区間の最小値を個数ごとに表し、変数がそれらの総和を持つ。新しい値を追加すると既存区間の最小値はその値との最小になり、新しい長さ 1 の区間も加わるので、併合でこの不変条件を保つ。左右の走査は自己比較以外の相手を一度ずつ受け持ち、自己比較は初期値として数える。","sourceRevisionIds":["source-abc213-editorial-2391-534c84f6432876508004b5c292c65c02485f600cd78973b126d80cdd50be2a0d","source-abc213-f-problem-db1b92140a905bd0d6d2a457fed88756303e0d045ee8df1a5f163cd555443a82"],"authorId":"person-codex","verificationStatus":"verified"}],"examples":[{"key":"cpp23-reference","learningOutcomeIds":["outcome-build-suffix-lcp-index"],"kind":"executable","language":"cpp","omissions":[],"environment":"GNU g++ 14.2, C++23, AtCoder Library (864245a)","input":"3\nabb","procedure":["コードブロックを main.cpp に保存し、g++ -std=c++23 -O2 -I/path/to/ac-library main.cpp でコンパイルする。","公式入力例 1 を実行して公式出力例 1 と比較する。"],"executionTarget":"src/content/docs/problems/string-geometry/outcome-build-suffix-lcp-index/outcome-build-suffix-lcp-index-shard-001/abc213-f.md","expectedResult":"3\n3\n2","verificationStatus":"passed","learningUnitIds":[]}],"exercises":[],"kind":"full","primaryProblemId":null,"differenceSummary":null}
---

## 学習の位置

体系上の位置: [接尾辞の順序とLCPを索引化する](src/content/docs/learn/string/suffix-lcp-index.md)

- 接尾辞の辞書順とLCPを索引化し、出現範囲・部分文字列順位・distinct数・巡回shiftを処理できる。

先に読む単元:

- [支配関係から不要な候補を単調stack・queueで削る](src/content/docs/learn/query/monotone-stack-queue.md) — 候補の支配関係を証明し、不要になった要素を一度だけ捨てて線形処理へ変える。

この解説で扱わないこと:

- rolling hashによる一致比較と回文半径。

## 問題の要約

<!-- explanation:summary -->

長さ $$N$$ の英小文字列について、各開始位置から末尾までを接尾辞とする。各接尾辞を固定し、全接尾辞との最長共通接頭辞の長さを足した値を答える。自分自身も比較相手に含む。$$N\le10^6$$。

<!-- /explanation:summary -->

## 解法の考察

<!-- explanation:reasoning -->

すべての接尾辞を辞書順に並べると、二つの接尾辞の共通接頭辞長は、間にある隣接 LCP の最小値になる。そこで全ペアの文字列比較を、左右への「区間最小値の総和」に置き換える。

### 辞書順では、同じ接頭辞を持つ文字列が固まる

ある接頭辞を共有する文字列は辞書順の連続区間に並ぶ。端の二つが先頭 $$d$$ 文字を共有すれば、間に入った接尾辞も同じ $$d$$ 文字を共有する。逆に、間の隣接ペアがすべて先頭 $$d$$ 文字を共有すれば、その一致を端まで伝えられる。よって、辞書順位置 $$i<j$$ の LCP は、隣接 LCP 配列の $$i$$ から $$j-1$$ の最小値だ。

たとえば banana の接尾辞の順は「a, ana, anana, banana, na, nana」、隣接 LCP は $$[1,3,0,0,2]$$。anana の左側への LCP は、近い順に $$3,\min(3,1)=1$$。右側は最初に 0 を踏むので全て 0、自分自身の長さは 5。合計は 9 になる。

### 右端を一つ進めると、前の最小値はどう変わるか

各接尾辞の左側からの寄与をまとめて求める。辞書順で右隣へ進むとき、新しい隣接 LCP を $$h$$ とする。今までの各区間は右端が一つ伸びるので、その最小値 $$x$$ は $$\min(x,h)$$ に変わる。また、直前の接尾辞と組む区間が一つ増え、その最小値も $$h$$ になる。

左端を近い方から遠い方へ動かすと最小値は増えない。そこで同じ最小値の区間を「値と個数」の一組にまとめ、近い方をスタック上部に持つ。新しい $$h$$ 以上の組を上から取り出して個数を足し、一つの組にする。たとえば上記の例で $$1,3$$ を処理した時点の和は $$1+3=4$$。次に $$0$$ が来ると両組の値が 0 に下がり、新規区間も含めて「値 0、個数 3」の組にまとまる。

右側からの寄与は辞書順の逆向きに同じ処理で求められる。両方向の和を元の開始位置に加え、最後に自分との LCP を足す。

<!-- /explanation:reasoning -->

<!-- explanation:problemSpecificElements -->

自己比較だけは隣接 LCP の区間が空になるので、元の接尾辞の長さを別に足す。辞書順位置と文字列内の開始位置は異なり、答えを保存する添字には Suffix Array の値を使う。

<!-- /explanation:problemSpecificElements -->

<!-- explanation:correctness -->

辞書順で二接尾辞が長さ $$d$$ の接頭辞を共有することと、それらの間の全隣接ペアが共有することは同値である。したがって全ペアの LCP は隣接区間の最小値に一致する。片方向の走査では、スタックが現在の右端で終わる各区間の最小値を個数ごとに表し、変数がそれらの総和を持つ。新しい値を追加すると既存区間の最小値はその値との最小になり、新しい長さ 1 の区間も加わるので、併合でこの不変条件を保つ。左右の走査は自己比較以外の相手を一度ずつ受け持ち、自己比較は初期値として数える。

<!-- /explanation:correctness -->

<!-- explanation:time -->

固定アルファベットでの SA-IS と隣接 LCP の構築に $$O(N)$$、両方向の走査も各組を一度ずつ追加・削除するので $$O(N)$$。出力込みで $$O(N)$$。

<!-- /explanation:time -->

<!-- explanation:space -->

接尾辞配列・隣接 LCP 配列・スタック・答えを保持して $$O(N)$$。

<!-- /explanation:space -->

<!-- explanation:constraintConsistency -->

$$N\le 10^6$$ のため接尾辞を文字列としてコピーしない。文字が全て同じ場合、最長接尾辞の答えは $$N(N+1)/2$$ となるので 32 ビットでは足りない。

<!-- /explanation:constraintConsistency -->

## C++23 実装例

<!-- explanation:implementationNotes -->

AtCoder Library の `suffix_array` と `lcp_array` を使う。LCP 配列の要素数は N−1 で、N=1 ならどちらの走査にも入らない。答えと積は 64 ビット整数にする。スタックは同じ値も併合する。

```cpp
#include <bits/stdc++.h>
#include <atcoder/string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    auto sa = atcoder::suffix_array(s);
    auto lcp = atcoder::lcp_array(s, sa);
    vector<long long> ans(n);
    for (int i = 0; i < n; ++i) ans[i] = n - i;

    vector<pair<int, int>> st;
    st.reserve(n);
    for (int dir : {1, -1}) {
        st.clear();
        long long sum = 0;
        for (int i = (dir == 1 ? 1 : n-2); 0 <= i && i < n; i += dir) {
            int h = lcp[min(i, i-dir)], count = 1;
            while (!st.empty() && st.back().first >= h) {
                auto [value, size] = st.back();
                st.pop_back();
                count += size;
                sum -= 1LL * value * size;
            }
            st.emplace_back(h, count);
            sum += 1LL * h * count;
            ans[sa[i]] += sum;
        }
    }
    for (long long x : ans) cout << x << '\n';
}
```

<!-- /explanation:implementationNotes -->

## 復習ポイント

<!-- explanation:technique -->

### 辞書順で共通接頭辞の判定を区間最小値にする

対象が同じ文字列の接尾辞なら、Suffix Array と隣接 LCP の構築を使い回せる。任意の二接尾辞の LCP を少数回聞かれるなら区間最小値クエリが候補だが、全ペアの和では答える回数が二乗のまま。今回は区間を一つずつ取り出さず、右端が動いたときに変化する寄与をまとめる。

### 単調スタックで区間最小値を一括更新する

区間の端を一つ動かすと、追加要素より大きい最小値だけが同じ値へ変わる。区間を包含順に並べれば、更新されるのはスタックの末尾に連なる組だけ。和を持つときは取り除いた組の「値 × 個数」を引き、併合した組の分を足す。区間最小値に限らず、単調性で連続した一群を一つに置き換えられるかが目印になる。

<!-- /explanation:technique -->

<!-- explanation:reviewAdvice -->

辞書順で接頭辞が作る連続区間を思い出す。さらに、全ペアの区間量が欲しいときは、単発のクエリを高速化する前に「一端を動かすと、どのペアの寄与が同時に変わるか」を考える。

<!-- /explanation:reviewAdvice -->

## 出典

- [個別公式解説（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc213/editorial/2391) — source-abc213-editorial-2391-534c84f6432876508004b5c292c65c02485f600cd78973b126d80cdd50be2a0d
- [公式問題（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc213/tasks/abc213_f) — source-abc213-f-problem-db1b92140a905bd0d6d2a457fed88756303e0d045ee8df1a5f163cd555443a82
