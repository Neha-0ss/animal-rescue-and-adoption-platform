#include<bits/stdc++.h>
using namespace std;

bool allzero(vector<int> & counter){
    for(int &i:counter){
        if(i!=0)
        return false;
    }
    return true;
}

int search(string pat,string txt){
    int n=txt.size();

    vector<int>counter(25,0);
    for(int i=0;i<pat.size();i++){
        char ch=pat[i];
        counter[ch-'a']++;
    }
    int i=0,j=0;
    int result=0;
    int k=pat.size();

    while(j<n){
        counter[txt[j]-'a']--;
        if(j-i+1==k){
            if(allzero(counter)){
                result++;
            }
            counter[txt[i]-'a']++;
            i++;
        }
        j++;
    }
    return result;
}
int main(){
    string txt,pat;
    cin>>txt>>pat;
    cout<<search(pat,txt)<<endl;
    return 0;
}