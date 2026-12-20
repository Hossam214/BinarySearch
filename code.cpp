#include <iostream>
#include <vector>
using namespace std;

vector<int> reverser(vector<int>& arr) {
    for (int i = 0; i < arr.size() / 2; i++){
        swap(arr[i], arr[arr.size() - i - 1]);
    }

    return arr;
}

int main(){
    vector<int> ex = {1,2,3,4,5};
    for (const int smth : reverser(ex)){
        cout << smth << endl;
    }
}