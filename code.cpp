#include <iostream>
#include <numeric>
using namespace std;

int main(){
    int x, y;
    cin >> x >> y;
    cout << "GCD: " << gcd(x,y) << endl;
    cout << "LCM: " << lcm(x,y) << endl;
}