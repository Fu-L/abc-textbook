#include <bits/stdc++.h>
using namespace std;
using ll = long long;

int main() {
    constexpr ll mod = 998244353;
    ll p;
    cin >> p;
    ll l = p - 1;
    vector<ll> divs;
    for (ll d = 1; d * d <= l; ++d) {
        if (l % d != 0) continue;
        divs.push_back(d);
        if (d * d != l) divs.push_back(l / d);
    }
    ranges::sort(divs, greater{});
    vector<ll> exact(divs.size());
    ll ans = 1;  // (0, 0)
    for (size_t i = 0; i < divs.size(); ++i) {
        ll g = divs[i];
        exact[i] = l / g;
        for (size_t j = 0; j < i; ++j)
            if (divs[j] % g == 0) exact[i] -= exact[j];
        ans = (ans + (exact[i] % mod) * (l / g % mod)) % mod;
    }
    cout << ans << '\n';
}
