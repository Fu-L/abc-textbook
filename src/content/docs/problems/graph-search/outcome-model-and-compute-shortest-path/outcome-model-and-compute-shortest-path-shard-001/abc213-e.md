---
title: "ABC213-E — Stronger Takahashi"
draft: true
readingFormat: cp-explanation-v1
headingAliases: {"考察":"解法の考察","正当性":"解法の考察","問題固有の要素":"解法の考察","計算量と制約":"解法の考察","時間":"解法の考察","空間":"解法の考察","制約との対応":"解法の考察","実装上の注意":"c23-実装例","典型の発動条件":"復習ポイント","復習の核":"復習ポイント"}
authoringUnit: {"problemId":"abc213-e","docPath":"src/content/docs/problems/graph-search/outcome-model-and-compute-shortest-path/outcome-model-and-compute-shortest-path-shard-001/abc213-e.md","learningOutcomeIds":["outcome-model-and-compute-shortest-path"],"baselineId":"prereq-abc-advanced-v1","baselineVersion":"1.0.0","additionalPrerequisiteUnitIds":["unit-state-graph-search"],"excludedTopics":["最短路モデルの発動条件・不変量を使わず、実装部品だけを偶然共有する解法。"],"tagIds":["tag-shortest-path"],"sourceRevisionIds":["source-abc213-e-problem-624292782f4c8b364f18dc594853524d1d33202469ad5e99cae8bafb8fdb49cf","source-abc213-editorial-2397-60e8361c70415c0dfa7bed299c0772eb609d9a5146949cc6a4184e0d40204db0"],"skill":{"name":"abc-explanation-author","version":"1.1.1","digest":"6bd0cedbc6c90633f956c417ce3444db244ddea7555e936896075a507a3349fa"},"revision":5,"claims":[{"key":"correctness","text":"グラフの無料の辺は元から道のマスへの歩行、有料の辺は現在地を含むか隣接する区画を一回壊して内部を歩く操作で実現できる。オフセットが条件内なら、現在地と行き先の距離が 2 の軸が高々一つなので、その軸に沿って手前一マスから行き先までを含む区画を選べる。隣接する入口も行き先も街の中にあり、必要なら残りの軸の一行または一列を街の内側から足せる。逆に、実際の経路を出発点からたどり、元から道のマスには無料で進む。次が塀なら、それを壊した実際のパンチの区画を一つ選び、その区画に経路が最後に入っているマスまで有料の辺で飛ぶ。以後その区画は選ばれないので、この変換で実際のパンチ数を超えない。両方向に移せるため最小パンチ数と最短距離が一致し、01-BFS がその距離を求める。","sourceRevisionIds":["source-abc213-e-problem-624292782f4c8b364f18dc594853524d1d33202469ad5e99cae8bafb8fdb49cf","source-abc213-editorial-2397-60e8361c70415c0dfa7bed299c0772eb609d9a5146949cc6a4184e0d40204db0"],"authorId":"person-codex","verificationStatus":"verified"}],"examples":[{"key":"cpp23-reference","learningOutcomeIds":["outcome-model-and-compute-shortest-path"],"kind":"executable","language":"cpp","omissions":[],"environment":"GNU g++ 14.2, C++23","input":"5 5\n..#..\n#.#.#\n##.##\n#.#.#\n..#..","procedure":["コードブロックを main.cpp に保存し、g++ -std=c++23 -O2 main.cpp でコンパイルする。","公式入力例 1 を実行して公式出力例 1 と比較する。"],"executionTarget":"src/content/docs/problems/graph-search/outcome-model-and-compute-shortest-path/outcome-model-and-compute-shortest-path-shard-001/abc213-e.md","expectedResult":"1","verificationStatus":"passed","learningUnitIds":[]}],"exercises":[],"kind":"full","primaryProblemId":null,"differenceSummary":null}
---

## 学習の位置

体系上の位置: [最短路モデル](src/content/docs/learn/graph/weighted-shortest-path.md)

- 非負重みの距離確定を証明し、一般非負重みでは優先度付きキュー、0・1重みではdeque、単位重みではFIFOを選べる。

先に読む単元:

- [状態グラフのモデリングと探索](src/content/docs/learn/graph/state-graph-search.md) — 暗黙状態と重みなし合法遷移を頂点・辺へ写し、探索目的・訪問条件・frontierに応じてBFS・DFS・backtrackingを選ぶ。その発動条件と正当化原理を比較可能な独立教材として学ぶ。

## 問題の要約

<!-- explanation:summary -->

$$H\times W$$ の街の左上から右下へ行きたい。道は上下左右の隣へ無料で歩けるが、塀は通れない。パンチ一回で選んだ $$2\times2$$ の区画の塀を全て道に変えられる。必要なパンチの最小回数を求める。$$H,W\le500$$。

<!-- /explanation:summary -->

## 解法の考察

<!-- explanation:reasoning -->

壊した塀を全部覚える代わりに、**パンチ一回でどこまで進めるか**を先に列挙する。道を歩く移動とパンチ込みの移動を、それぞれコスト 0 と 1 の辺にできれば、必要なパンチ数は最短距離になる。

### 目の前の塀を、どの向きの区画で壊すか

普通に歩ける範囲の中では、パンチを使う場所をまだ決めなくてよい。塀を越えたいとき、現在地から一歩で入れるマスを一つ選び、それを含む $$2\times 2$$ を壊せば、同じ区画のどのマスにも歩ける。たとえば今いる場所を $$(0,0)$$ とすると、右の $$(0,1)$$ から上側へ広げた区画を壊して $$(-1,2)$$ へ進める。逆に $$(2,2)$$ は、上下左右どちらから入る区画にも含まれない。

この到達範囲を重ねると、行・列ともに差が 2 以下で、両方の差が 2 となる四隅を除いた範囲になる。境界では街の外の行き先を除く。この範囲への移動をパンチ一回とし、隣の**元から道だったマス**への移動を無料とする。

### 壊したマスを忘れても、後で困らないか

同じパンチで開いた場所に後で戻るなら、最初にその区画に入ったときに、そこを最後に通るマスまで区画内を歩いてしまえる。いったん外に出て戻る迂回を省いても、経路の続きを変える必要はない。したがって、最小回数を探すだけなら、過去に開けた塀を一つずつ状態に入れなくてよい。

<!-- /explanation:reasoning -->

<!-- explanation:problemSpecificElements -->

パンチは隣の壁一枚を消す操作ではない。隣のマスを入口にして、壊した区画の中を無料で歩ける。現在地を含む区画に限定すると、行か列の差が 2 の移動を取り逃す。

<!-- /explanation:problemSpecificElements -->

<!-- explanation:correctness -->

グラフの無料の辺は元から道のマスへの歩行、有料の辺は現在地を含むか隣接する区画を一回壊して内部を歩く操作で実現できる。オフセットが条件内なら、現在地と行き先の距離が 2 の軸が高々一つなので、その軸に沿って手前一マスから行き先までを含む区画を選べる。隣接する入口も行き先も街の中にあり、必要なら残りの軸の一行または一列を街の内側から足せる。逆に、実際の経路を出発点からたどり、元から道のマスには無料で進む。次が塀なら、それを壊した実際のパンチの区画を一つ選び、その区画に経路が最後に入っているマスまで有料の辺で飛ぶ。以後その区画は選ばれないので、この変換で実際のパンチ数を超えない。両方向に移せるため最小パンチ数と最短距離が一致し、01-BFS がその距離を求める。

<!-- /explanation:correctness -->

<!-- explanation:time -->

各マスから定数本の辺を調べる 01-BFS なので $$O(HW)$$。

<!-- /explanation:time -->

<!-- explanation:space -->

地図・距離・deque に $$O(HW)$$。

<!-- /explanation:space -->

<!-- explanation:constraintConsistency -->

$$H,W\le500$$。頂点は最大 25 万個で、辺は地図からその場で作れる。

<!-- /explanation:constraintConsistency -->

## C++23 実装例

<!-- explanation:implementationNotes -->

有料の移動先は元から道かどうかを問わない。一方、無料の移動先は地図を見て道だけに許す。deque には投入時の距離を添え、後でより短く更新されていたら古い要素を無視する。

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w;
    cin >> h >> w;
    vector<string> grid(h);
    for (auto& row : grid) cin >> row;
    vector<int> dist(h * w, 1'000'000'000);
    deque<pair<int, int>> q;
    dist[0] = 0;
    q.emplace_front(0, 0);
    while (!q.empty()) {
        auto [v, d] = q.front();
        q.pop_front();
        if (d != dist[v]) continue;
        for (int dr = -2; dr <= 2; ++dr) {
            for (int dc = -2; dc <= 2; ++dc) {
                if ((dr == 0 && dc == 0) || (abs(dr) == 2 && abs(dc) == 2)) continue;
                int r = v / w + dr, c = v % w + dc;
                if (r < 0 || r >= h || c < 0 || c >= w) continue;
                int cost = !(abs(dr) + abs(dc) == 1 && grid[r][c] == '.');
                int u = r * w + c;
                if (d + cost >= dist[u]) continue;
                dist[u] = d + cost;
                if (cost == 0) q.emplace_front(u, dist[u]);
                else q.emplace_back(u, dist[u]);
            }
        }
    }
    cout << dist.back() << '\n';
}
```

<!-- /explanation:implementationNotes -->

## 復習ポイント

<!-- explanation:technique -->

### 辺の重みが 0 と 1 なら 01-BFS

普通の BFS は一手あたりの重みが一定のときに使える。今回は同じ回数のパンチで届く道を先にすべて広げたい。距離 $$d$$ のマスを取り出し、無料移動で更新したマスは deque の先頭、有料移動で更新したマスは末尾に入れる。処理待ちの有効な距離は $$d$$ と $$d+1$$ に限られるので、この操作だけで距離の小さいものを先に処理できる。重みの種類が増える設定では、この二段階に収まらないので同じやり方では並ばない。

<!-- /explanation:technique -->

<!-- explanation:reviewAdvice -->

移動によって地図が変わる問題でも、変更範囲内の最後の訪問へショートカットできれば、変更履歴を捨てられることがある。小さい領域の破壊を一つの移動にまとめるときは、現在地と領域の位置関係を図にして到達範囲を確認する。

<!-- /explanation:reviewAdvice -->

## 出典

- [公式問題（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc213/tasks/abc213_e) — source-abc213-e-problem-624292782f4c8b364f18dc594853524d1d33202469ad5e99cae8bafb8fdb49cf
- [個別公式解説（2026-07-24T23:59:30+09:00確認）](https://atcoder.jp/contests/abc213/editorial/2397) — source-abc213-editorial-2397-60e8361c70415c0dfa7bed299c0772eb609d9a5146949cc6a4184e0d40204db0
