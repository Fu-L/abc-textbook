---
title: "ABC212-F — Greedy Takahashi"
draft: true
readingFormat: cp-explanation-v1
headingAliases: {"考察":"解法の考察","正当性":"解法の考察","問題固有の要素":"解法の考察","計算量と制約":"解法の考察","時間":"解法の考察","空間":"解法の考察","制約との対応":"解法の考察","実装上の注意":"c23-実装例","典型の発動条件":"復習ポイント","復習の核":"復習ポイント"}
authoringUnit: {"problemId":"abc212-f","docPath":"src/content/docs/problems/graph-search/outcome-jump-deterministic-transition/outcome-jump-deterministic-transition-shard-001/abc212-f.md","learningOutcomeIds":["outcome-jump-deterministic-transition"],"baselineId":"prereq-abc-advanced-v1","baselineVersion":"1.0.0","additionalPrerequisiteUnitIds":[],"excludedTopics":["doubling・binary liftingの発動条件・不変量を使わず、実装部品だけを偶然共有する解法。"],"tagIds":["tag-binary-lifting"],"sourceRevisionIds":["source-abc212-editorial-2362-aea76636a7c36404d7fbd71626002882ba2187c3d8d979b8c9005a8cb482628a","source-abc212-f-problem-62eaab628a2d9150c7f51b5a8a376dc3f779544501a3fe52df15eaafa0ea3e2b"],"skill":{"name":"abc-explanation-author","version":"1.1.1","digest":"6bd0cedbc6c90633f956c417ce3444db244ddea7555e936896075a507a3349fa"},"revision":5,"claims":[{"key":"correctness","text":"都市別の下限探索は、開始時点および各便の到着時点で問題の規則どおりの便を一意に返す。各後続便の到着時刻は前の便より遅く、観測前に到着する便は連鎖の接頭辞になる。最初の便がその接頭辞に入る場合、残りに進める回数を上位の二進桁から試せば、その接頭辞の末尾まで進む。次便が観測前に出発済みならその車内、そうでなければ最後に降りた都市にいる。接頭辞が空の場合も、同じ出発判定を最初の便に適用すれば、車内と開始都市を区別できる。","sourceRevisionIds":["source-abc212-editorial-2362-aea76636a7c36404d7fbd71626002882ba2187c3d8d979b8c9005a8cb482628a","source-abc212-f-problem-62eaab628a2d9150c7f51b5a8a376dc3f779544501a3fe52df15eaafa0ea3e2b"],"authorId":"person-codex","verificationStatus":"verified"}],"examples":[{"key":"cpp23-reference","learningOutcomeIds":["outcome-jump-deterministic-transition"],"kind":"executable","language":"cpp","omissions":[],"environment":"GNU g++ 14.2, C++23","input":"3 2 3\n1 2 1 3\n2 3 3 5\n1 1 5\n2 2 3\n1 3 2","procedure":["コードブロックを main.cpp に保存し、g++ -std=c++23 -O2 main.cpp でコンパイルする。","公式の入力例 1 を実行して出力例 1 と照合する。"],"executionTarget":"src/content/docs/problems/graph-search/outcome-jump-deterministic-transition/outcome-jump-deterministic-transition-shard-001/abc212-f.md","expectedResult":"2 3\n2\n3","verificationStatus":"passed","learningUnitIds":[]}],"exercises":[],"kind":"full","primaryProblemId":null,"differenceSummary":null}
---

## 学習の位置

体系上の位置: [doubling・binary lifting](src/content/docs/learn/graph/binary-lifting.md)

- 一意な遷移の2の冪回先を前計算し、巨大回数後の状態または区間到達を求められる。

## 問題の要約

<!-- explanation:summary -->

都市ごとのバスの時刻表がある。各クエリでは、時刻 $$X$$ に都市 $$Y$$ を出発点として、その時点から乗れる最も早い便への乗り継ぎを繰り返す。時刻 $$Z$$ にいる都市、または乗車中の便の出発都市と到着都市を答える。バスの出発・到着は半整数時刻、クエリは整数時刻で、同時刻の乗り継ぎは可能。都市・便・クエリはいずれも最大 $$10^5$$。

<!-- /explanation:summary -->

## 解法の考察

<!-- explanation:reasoning -->

同じバスに乗った後の旅程は、どこから何時に来たかに依存しない。次便へのつながりを共有し、観測時刻までに降りた便をまとめて飛ばせば、クエリごとに全旅程を追わずに済む。

### 都市ではなく「乗った便」に次の矢印を引く

都市だけを状態にすると、同じ都市へ戻ってもその時刻次第で次に乗る便が違う。一方、一度ある便に乗れば、降りる都市と到着時刻が両方確定する。つまり、開始条件が異なる二人でも、同じ便に乗ったところからは旅程が合流する。クエリごとに旅程を作り直す代わりに、各便の**すぐ次に乗る便**を一回だけ求めよう。

都市ごとに出発便を時刻順に並べておく。便 $$i$$ からの次便は、到着都市のリストで出発ラベル $$S_j$$ が到着ラベル $$T_i$$ 以上となる最初の便だ。実時刻はどちらもラベルより半整数だけ後なので、等号ならその場で乗り換えられる。クエリの最初の便も同じ検索で、都市 $$Y$$ で $$S_i\ge X$$ の最初の便になる。

### 降り終えた便だけを、一度に何本も飛ばす

まだ、便を一本ずつ追うと一つのクエリで全便を訪れうる。欲しいのは途中経過ではなく、観測時刻までに降り終えた最後の便だ。便を追うと到着時刻が必ず増えるので、「観測までに降り終えた」便は旅程の先頭に固まる。

高々 $$2^k$$ 便を調べるのではなく、ちょうど $$2^k$$ 回次便へ進んだ先を表に持つ。同じ長さを二度つなげれば表を作れる。最初の便をすでに降り終えていたら、表を大きな段から見て、着地先も降り終えている限り進む。着地の時刻だけ見れば、挟まれた便も全て降り終えていると分かる。

例えば 1→2 の便がラベル 2 に出発しラベル 5 に到着し、2→3 の便がラベル 5 に出発しラベル 8 に到着するとする。開始時刻が 2 なら、観測時刻 5 ではまだ最初の車内、6 では二本目の車内、9 では都市 3 にいる。時刻ラベルの等号は**乗り継ぎでは可、観測では未到着**だと、ここで区別できる。

<!-- /explanation:reasoning -->

<!-- explanation:problemSpecificElements -->

ラベル $$T_i$$ の到着は実時刻 $$T_i+0.5$$ なので、整数の観測時刻 $$Z$$ より前に到着している条件は $$T_i<Z$$。出発済みも $$S_i<Z$$。一方で便から便への乗り換えは半整数同士の比較だから $$T_i\le S_j$$。同じデータでも比較する相手が違う。

<!-- /explanation:problemSpecificElements -->

<!-- explanation:correctness -->

都市別の下限探索は、開始時点および各便の到着時点で問題の規則どおりの便を一意に返す。各後続便の到着時刻は前の便より遅く、観測前に到着する便は連鎖の接頭辞になる。最初の便がその接頭辞に入る場合、残りに進める回数を上位の二進桁から試せば、その接頭辞の末尾まで進む。次便が観測前に出発済みならその車内、そうでなければ最後に降りた都市にいる。接頭辞が空の場合も、同じ出発判定を最初の便に適用すれば、車内と開始都市を区別できる。

<!-- /explanation:correctness -->

<!-- explanation:time -->

都市別リストのソート、全便の次便探索とジャンプ表の構築に $$O(N+M\log(M+1))$$、各クエリに $$O(\log(M+1))$$。合計は $$O(N+(M+Q)\log(M+1))$$。

<!-- /explanation:time -->

<!-- explanation:space -->

都市別リストとバス配列、ジャンプ表を持ち、クエリは順次処理するので $$O(N+M\log(M+1))$$。

<!-- /explanation:space -->

<!-- explanation:constraintConsistency -->

$$N,M,Q$$ は最大 $$10^5$$。時刻の最大値 $$10^9$$ に比例する配列は不要で、ジャンプ表は最大 17 段で足りる。

<!-- /explanation:constraintConsistency -->

## C++23 実装例

<!-- explanation:implementationNotes -->

便が存在しないことは -1 で表し、添字に使う前に確認する。まだ何も降りていないときの現在都市は開始都市、すでに降りた便があるときは最後に降りた都市にしておくと、最後の車内判定を一箇所にまとめられる。

```cpp
#include <bits/stdc++.h>
using namespace std;
struct Bus { int a, b, s, t; };

int first_bus(const vector<pair<int, int>>& departures, int time) {
    auto it = lower_bound(departures.begin(), departures.end(), pair(time, -1));
    return it == departures.end() ? -1 : it->second;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<Bus> bus(m);
    vector<vector<pair<int, int>>> dep(n + 1);
    for (int i = 0; i < m; ++i) {
        auto& [a, b, s, t] = bus[i];
        cin >> a >> b >> s >> t;
        dep[a].emplace_back(s, i);
    }
    for (auto& v : dep) sort(v.begin(), v.end());

    int levels = bit_width(static_cast<unsigned>(m));
    vector jump(levels, vector<int>(m, -1));
    for (int i = 0; i < m; ++i) jump[0][i] = first_bus(dep[bus[i].b], bus[i].t);
    for (int k = 1; k < levels; ++k)
        for (int i = 0; i < m; ++i)
            if (int j = jump[k-1][i]; j != -1) jump[k][i] = jump[k-1][j];

    while (q--) {
        int x, y, z;
        cin >> x >> y >> z;
        int i = first_bus(dep[y], x);
        if (i != -1 && bus[i].t < z) {
            for (int k = levels - 1; k >= 0; --k) {
                int j = jump[k][i];
                if (j != -1 && bus[j].t < z) i = j;
            }
            y = bus[i].b;
            i = jump[0][i];
        }
        if (i != -1 && bus[i].s < z) cout << bus[i].a << ' ' << bus[i].b << '\n';
        else cout << y << '\n';
    }
}
```

<!-- /explanation:implementationNotes -->

## 復習ポイント

<!-- explanation:technique -->

### 下限探索で「次の一手」を作る

候補のうち、しきい値以上で最小のものが欲しいなら、候補を検索対象ごとに分けてから時刻順に並べる。ここでは都市を分けないと別の都市から出る便が混ざる。また、「時刻以上」が条件なので、同値まで探せる下限探索を使う。

### 決定的な遷移と、単調な停止条件

各状態から次が一意なら、遷移を何回も合成した表をクエリ間で使い回せる。さらに軌道上で条件が真から偽に一度しか変わらなければ、大きなジャンプから試すだけで境界を見つけられる。外側で回数を二分探索し、毎回ダブリングで着地点を求めると対数が一つ増える。逆に、途中で偽から真へ戻る条件では、着地先だけを調べるこの方法は使えない。

<!-- /explanation:technique -->

<!-- explanation:reviewAdvice -->

- 履歴を捨てられるイベントを状態に選び、入力の異なるクエリが同じ「次の状態」を再利用できるか考える。
- ダブリングで長い経路の境界を探すときは、着地先だけを見て途中を飛ばしてよい単調性を確認する。

<!-- /explanation:reviewAdvice -->

## 出典

- [個別公式解説（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/editorial/2362) — source-abc212-editorial-2362-aea76636a7c36404d7fbd71626002882ba2187c3d8d979b8c9005a8cb482628a
- [公式問題（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/tasks/abc212_f) — source-abc212-f-problem-62eaab628a2d9150c7f51b5a8a376dc3f779544501a3fe52df15eaafa0ea3e2b
