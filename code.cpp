#include <iostream>
#include <vector>
using namespace std;

vector<string> reverser(vector<string>& arr) {
    int l = 0, r = arr.size() - 1;

    while (l < r) {
        swap(arr[l], arr[r]);
        l++; r--;
    }

    return arr;
}

int main(){
    vector<string> ex; int x; cin >> x;
    cout << "Enter how many values you will enter.." << endl;
    for (int i = 0; i < x; i++){
        int tmp; cin >> tmp;
        ex.push_back(tmp);
    }

    for (const string smth : reverser(ex)){
        cout << smth << endl;
    }
}