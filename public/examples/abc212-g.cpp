#include <bits/stdc++.h>
using namespace std;
using ll = long long;
constexpr ll MOD = 998244353;

ll local_sum(ll q, int e) {
    ll power = 1, sum = 1;
    for (int j = 0; j < e; ++j) {
        ll next = power * (q % MOD) % MOD;
        ll phi = (next - power + MOD) % MOD;
        sum = (sum + next * phi) % MOD;
        power = next;
    }
    return sum;
}

int main() {
    ll p;
    cin >> p;
    ll n = p - 1, ans = 1;
    for (ll q = 2; q * q <= n; ++q) {
        if (n % q != 0) continue;
        int e = 0;
        do {
            n /= q;
            ++e;
        } while (n % q == 0);
        ans = ans * local_sum(q, e) % MOD;
    }
    if (n > 1) ans = ans * local_sum(n, 1) % MOD;
    cout << (ans + 1) % MOD << '\n';
}
