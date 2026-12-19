#include <iostream>
#include <string>
using namespace std;

void generate(const string& text, size_t index, string current) {
    if (index == text.size()) {
        cout << current << '\n';
        return;
    }

    current += text[index];
    generate(text, index + 1, current);

    if (index + 1 < text.size()) {
        generate(text, index + 1, current + " ");
    }
}

int main() {
    string input;
    getline(cin, input);
    generate(input, 0, "");
}