#include <iostream>
#include <numeric>
using namespace std;

int main(){
    int x = 5, y = 7;
    x = x ^ y;
    y = x ^ y;
    x = x ^ y;
    cout << "X: " << x << "Y: " << y;
}