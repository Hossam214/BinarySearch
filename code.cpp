#include <iostream>
#include <vector>
using namespace std;

vector<string> reverser(vector<string>& arr) {
    for (int i = 0; i < arr.size() / 2; i++){
        swap(arr[i], arr[arr.size() - i - 1]);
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