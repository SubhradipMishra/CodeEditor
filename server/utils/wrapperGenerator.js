// wrapperGenerator.js
const wrapCPP = (userCode, inputType) => {
  return `
#include <bits/stdc++.h>
using namespace std;

${userCode}

// AUTO GENERATED MAIN
int main() {
    ${cppInputParser(inputType)}
}
`;
};

const cppInputParser = (type) => {
  switch (type) {
    case "int":
      return `long long a; cin >> a; cout << solution(a);`;
    case "ints":
      return `
      vector<long long> arr;
      long long x; 
      while(cin >> x) arr.push_back(x);
      cout << solution(arr);`;
    case "string":
      return `string s; getline(cin, s); cout << solution(s);`;
    case "strings":
      return `
      vector<string> arr;
      string s; 
      while(getline(cin, s)) arr.push_back(s);
      cout << solution(arr);`;
    default:
      return `// No parser`;
  }
};

const wrapPython = (userCode, inputType) => {
  return `
${userCode}

if __name__ == "__main__":
    ${pythonParse(inputType)}
`;
};

const pythonParse = (type) => {
  switch (type) {
    case "int":
      return `import sys\n    a=int(sys.stdin.read().strip())\n    print(solution(a))`;
    case "ints":
      return `import sys\n    arr=list(map(int,sys.stdin.read().split()))\n    print(solution(arr))`;
    case "string":
      return `import sys\n    s=sys.stdin.read().strip()\n    print(solution(s))`;
    default:
      return `pass`;
  }
};


const wrapJava = (userCode, inputType) => {
  return `
import java.util.*;
public class Main {
${userCode}

public static void main(String[] args){
    Scanner sc=new Scanner(System.in);
    ${javaParse(inputType)}
}
}
`;
};

const wrapNode = (userCode, inputType) => {
  return `
${userCode}

const fs=require("fs");
const input=fs.readFileSync(0,"utf8").trim();

${jsParse(inputType)}
`;
};

const jsParse = (type) => {
  switch (type) {
    case "int":
      return `console.log(solution(Number(input)));`;
    case "ints":
      return `console.log(solution(input.split(/\\s+/).map(Number)));`;
    case "string":
      return `console.log(solution(input));`;
    default:
      return "";
  }
};


const javaParse = (type) => {
  switch (type) {
    case "int":
      return `long a=sc.nextLong(); System.out.print(solution(a));`;
    case "ints":
      return `
      List<Long> arr=new ArrayList<>();
      while(sc.hasNextLong()) arr.add(sc.nextLong());
      System.out.print(solution(arr));`;
    case "string":
      return `String s=sc.nextLine(); System.out.print(solution(s));`;
    default:
      return "";
  }
};

export const generateWrapper = (language_id, userCode, inputType) => {
  switch (language_id) {
    case 54: return wrapCPP(userCode, inputType);       // C++
    case 71: return wrapPython(userCode, inputType);    // Python
    case 62: return wrapJava(userCode, inputType);      // Java
    case 63: return wrapNode(userCode, inputType);      // JavaScript
    default: throw new Error("Unsupported language");
  }
};
