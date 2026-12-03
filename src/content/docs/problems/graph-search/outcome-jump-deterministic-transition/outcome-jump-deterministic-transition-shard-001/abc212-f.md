---
title: "ABC212-F — Greedy Takahashi"
draft: true
authoringUnit: {"problemId":"abc212-f","docPath":"src/content/docs/problems/graph-search/outcome-jump-deterministic-transition/outcome-jump-deterministic-transition-shard-001/abc212-f.md","learningOutcomeIds":["outcome-jump-deterministic-transition"],"baselineId":"prereq-abc-advanced-v1","baselineVersion":"1.0.0","additionalPrerequisiteUnitIds":[],"excludedTopics":["doubling・binary liftingの発動条件・不変量を使わず、実装部品だけを偶然共有する解法。"],"tagIds":["tag-binary-lifting"],"sourceRevisionIds":["source-abc212-editorial-2362-aea76636a7c36404d7fbd71626002882ba2187c3d8d979b8c9005a8cb482628a","source-abc212-f-problem-62eaab628a2d9150c7f51b5a8a376dc3f779544501a3fe52df15eaafa0ea3e2b"],"skill":{"name":"abc-explanation-author","version":"1.1.1","digest":"6bd0cedbc6c90633f956c417ce3444db244ddea7555e936896075a507a3349fa"},"revision":3,"claims":[{"key":"correctness","text":"最初の便と各便の後継は、問題の規則どおり、指定時刻以降に出る最早便として一意に定まります。したがって後継をたどる列は実際の旅程と一致します。出発時刻が厳密に増えるので、出発済みであることはその列の接頭辞を定めます。ダブリングの大きい段から、接頭辞をはみ出さないジャンプだけを採用すれば、使える最大の移動回数を上位ビットから確定できます。最後に残った便が到着前ならその便の両端を、到着後ならその到着都市を出力します。このとき次便は観測時刻までに出発していません。初便が出発前または存在しない場合は、出発都市にいます。","sourceRevisionIds":["source-abc212-editorial-2362-aea76636a7c36404d7fbd71626002882ba2187c3d8d979b8c9005a8cb482628a","source-abc212-f-problem-62eaab628a2d9150c7f51b5a8a376dc3f779544501a3fe52df15eaafa0ea3e2b"],"authorId":"person-codex","verificationStatus":"verified"}],"examples":[{"key":"cpp23-sample","learningOutcomeIds":["outcome-jump-deterministic-transition"],"kind":"executable","language":"cpp","omissions":[],"environment":"GNU g++ 14.2.0 / C++23","input":"3 2 3\n1 2 1 3\n2 3 3 5\n1 1 5\n2 2 3\n1 3 2","procedure":["掲載コードを main.cpp に保存する。","g++ -std=c++23 -O2 main.cpp -o main","./main に入力を与える。"],"executionTarget":"src/content/docs/problems/graph-search/outcome-jump-deterministic-transition/outcome-jump-deterministic-transition-shard-001/abc212-f.md","expectedResult":"2 3\n2\n3","verificationStatus":"passed","learningUnitIds":[]}],"exercises":[],"kind":"full","primaryProblemId":null,"differenceSummary":null}
---

## 学習の位置

体系上の位置: [doubling・binary lifting](src/content/docs/learn/graph/binary-lifting.md)

- 一意な遷移の2の冪回先を前計算し、巨大回数後の状態または区間到達を求められる。

## 考察

都市の時刻表を見て毎回いちばん早いバスに乗る人が、指定時刻にどこにいるかを答えます。1件ずつ乗り換えを再現すると、同じ区間をクエリごとにたどり直すことになります。**あるバスに乗った後の経路は、誰が何時に出発したかによらない**ことが高速化の出発点です。

都市ごとに出発便を出発時刻の順で並べておけば、最初に乗れる便は二分探索で見つかります。同じ検索を、各バスが到着する都市・時刻にも行い、「このバスの次に乗る便」を一つ決めます。都市だけを状態にすると到着時刻が分かりませんが、バス番号なら到着地と到着時刻を両方特定できます。

ここから、バスの出発を $$S+0.5$$、到着を $$T+0.5$$ と表します。たとえばバスの出発が順に3.5、8.5、13.5時だとしましょう。観測時刻が整数9なら、出発済みの最後のバスは8.5時の便です。この例で到着が9.5時なら、観測時刻9ではまだ乗車中です。一般に、最後に選んだ便の到着が $$T+0.5$$ なので、整数の観測時刻 $$Z$$ について $$Z\leq T$$ なら乗車中、それ以外は到着済みとはっきり分けられます。

出発時刻は乗り換えるたびに増えるので、**観測時刻より前に出発した便は、バス列の先頭から連続する部分**です。各バスから $$2^j$$ 回乗り換えた先を前計算し、クエリでは大きな $$j$$ から、ジャンプ先が存在して出発済みなら進みます。最初の便さえ出発していなければ出発都市、そうでなければ最後に出発した便を見つけて乗車中か到着済みかを判定します。

## 典型の発動条件

### 関数グラフのダブリング

次に移る状態が一意で、同じ遷移を何度もたどるなら、まず遷移を関数として固定します。長さ $$2^{j+1}$$ のジャンプは、長さ $$2^j$$ を2回つなげれば作れます。今回はさらに出発時刻の単調性があるので、先の状態が観測時刻に間に合えば途中もすべて間に合います。ジャンプ表から境界を直接探せるため、乗車回数の二分探索を別に重ねる必要はありません。

### 時刻表への二分探索

欲しいのは「指定値以上の最初の便」なので、出発時刻を昇順にして下限を探します。出発地と開始時刻だけでなく、到着地とその到着時刻からも同じ検索を使えます。

## 問題固有の要素

出発も到着も半整数、クエリ時刻は整数です。最初の便の探索は $$S\geq X$$、乗り換えは $$S_{\mathrm{next}}\geq T$$、観測時刻に出発済みかは $$S<Z$$ と、整数のまま書けます。たとえば到着時刻と次便の出発時刻が同じ半整数なら、乗り換えできます。

## 正当性

最初の便と各便の後継は、問題の規則どおり、指定時刻以降に出る最早便として一意に定まります。したがって後継をたどる列は実際の旅程と一致します。出発時刻が厳密に増えるので、出発済みであることはその列の接頭辞を定めます。ダブリングの大きい段から、接頭辞をはみ出さないジャンプだけを採用すれば、使える最大の移動回数を上位ビットから確定できます。最後に残った便が到着前ならその便の両端を、到着後ならその到着都市を出力します。このとき次便は観測時刻までに出発していません。初便が出発前または存在しない場合は、出発都市にいます。

## 実装上の注意

後継なしは番兵で表し、探索中に番兵の時刻を読まないようにします。$$Z=S$$ ならまだ出発前、$$Z=T$$ なら未到着です。出発と到着で等号の側が異なるように見えるのは、比較しているイベントが違うためです。

C++23の実装例です。コードを `main.cpp` に保存し、`g++ -std=c++23 -O2 main.cpp -o main` でコンパイルします。公式サンプル1を標準入力に与えると、公式の出力例1と一致します。

```cpp
#include <bits/stdc++.h>
using namespace std;

struct Bus { int a, b, s, t; };

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<Bus> bus(m);
    vector<vector<pair<int, int>>> from(n + 1);
    for (int i = 0; i < m; ++i) {
        auto& [a, b, s, t] = bus[i];
        cin >> a >> b >> s >> t;
        from[a].emplace_back(s, i);
    }
    for (auto& list : from) ranges::sort(list);
    auto first = [&] (int city, int time) {
        const auto& list = from[city];
        auto it = ranges::lower_bound(list, pair{time, 0});
        return it == list.end() ? m : it->second;
    };

    int levels = bit_width(unsigned(m));
    vector jump(levels, vector<int>(m + 1, m));
    for (int i = 0; i < m; ++i) jump[0][i] = first(bus[i].b, bus[i].t);
    for (int j = 1; j < levels; ++j)
        for (int i = 0; i < m; ++i)
            jump[j][i] = jump[j - 1][jump[j - 1][i]];

    while (q--) {
        int x, y, z;
        cin >> x >> y >> z;
        int i = first(y, x);
        if (i == m || bus[i].s >= z) {
            cout << y << '\n';
            continue;
        }
        for (int j = levels - 1; j >= 0; --j) {
            int nex = jump[j][i];
            if (nex != m && bus[nex].s < z) i = nex;
        }
        if (z <= bus[i].t) cout << bus[i].a << ' ' << bus[i].b << '\n';
        else cout << bus[i].b << '\n';
    }
}
```

## 復習の核

- 同じ経路を何度も追うなら、出発時刻や到着時刻まで含めて「次が一意になる最小の状態」を探す。
- ある条件を満たす最遠の遷移先は、その条件が経路上で一度しか切り替わらないと分かれば、ダブリング表から直接探せる。

## 計算量と制約

### 時間

各都市の便の整列、全便の後継探索、ジャンプ表は合わせて $$O(N+M\log(M+1))$$。クエリ1件は $$O(\log(M+1))$$ なので、全体で $$O(N+(M+Q)\log(M+1))$$ です。

### 空間

都市ごとの時刻表とジャンプ表で $$O(N+M\log(M+1))$$ です。クエリは読みながら答えます。

### 制約との対応

$$N,M,Q\leq 10^5$$。全クエリの逐次シミュレーションの代わりに、乗り換えの列を対数個のジャンプでたどります。

## 出典

- [個別公式解説（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/editorial/2362) — source-abc212-editorial-2362-aea76636a7c36404d7fbd71626002882ba2187c3d8d979b8c9005a8cb482628a
- [公式問題（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc212/tasks/abc212_f) — source-abc212-f-problem-62eaab628a2d9150c7f51b5a8a376dc3f779544501a3fe52df15eaafa0ea3e2b
