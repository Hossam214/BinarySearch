array arr = {1,3,5,7,9,11,13, 15}; 
int target = 6; // We aim to get the highest number lower than or equal to this "target"
int l = 0; // This is the leftmost possible element (the start element)
int r = arr.size()-1; // This is the rightmost possible element (last element in array). We decrement it by 1, because the index is from 0 to the size - 1
int m; // This will later be used as the median
int ans = -1; // This is the answer. It is set at -1 so that if it doesn't change we can tell there was no possible element in the array
