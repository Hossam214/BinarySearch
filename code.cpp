// This idea and logic is from GeeksForGeeks lesson. Here I'm explaining it, so don't you assume I'm this clever

#include <iostream>
using namespace std;

int total;
int summer(int num){
    if (num == 0) {
        return 0;
    }

    return (num % 10) + summer(num / 10);
}

int main(){
    int x; cin >> x;
    cout << summer(x);
}