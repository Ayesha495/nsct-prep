NSCT.course({id:'pf', name:'Programming Fundamentals', short:'PF', section:1,
intro:String.raw`
This course starts from zero. The exam shows code in **C/C++, Java and Python**, so every idea here is shown in C++ first, with the Python/Java difference noted where it matters. You do not need to write programs in the exam, but you must **read and trace** them accurately. Typing out the examples and running them (for example at onlinegdb.com) makes them stick much faster.
`,
lessons:[
['How a program runs', String.raw`
## The machine underneath: the Von Neumann model
A computer has a **CPU** (which executes instructions), **memory/RAM** (which stores data), and **input/output** devices. The Von Neumann idea is that **program instructions and data live in the same memory**. The CPU repeats one cycle forever:
1. **Fetch** the next instruction from memory (its address is in the **Program Counter**, PC).
2. **Decode** it (the **Control Unit** works out what it means).
3. **Execute** it (the **ALU**, Arithmetic Logic Unit, does maths/comparisons). Results go to **registers** (tiny, very fast storage inside the CPU) or memory.

> Harvard architecture is the contrast: separate memories for instructions and data. Exams like to swap the two.

## From source code to a running program
| Stage | What it does | Error you'd see here |
|---|---|---|
| Preprocessor (C/C++) | Handles «#include», «#define» — pastes text in | Missing header file |
| Compiler | Checks syntax and types, translates to machine code (object file) | «expected ';'», type mismatch |
| Linker | Joins object files and libraries into one executable, resolves function names | «undefined reference to 'foo'» — declared but never defined |
| Loader | OS loads the executable into memory and starts it | — |
| Runtime | Program runs | Division by zero, segmentation fault, crash |

- **Compiled** languages (C, C++) turn into machine code before running.
- **Interpreted** languages (Python) are executed statement by statement by an interpreter.
- **Java** compiles to *bytecode*, which the JVM runs (and JIT-compiles).

## Algorithm
An **algorithm** is a finite sequence of unambiguous steps that solves a problem. Before coding, solve the problem on paper: inputs → steps → outputs. Pseudocode and flowcharts are just ways to write the steps.

## Your first program (C++, then Python)
~~~
#include <iostream>
using namespace std;
int main() {
    cout << "Hello" << endl;   // print
    return 0;                  // 0 = success
}
~~~
~~~
print("Hello")
~~~
Execution always starts at «main» in C/C++/Java. Statements end in «;» in C/C++/Java; Python uses line breaks and **indentation** for blocks, C-family languages use «{ }».
`],
['Variables, types and input/output', String.raw`
A **variable** is a named box in memory holding a value of a **type**. The type decides how many bytes it uses and what operations are allowed.

| Type (C++/Java) | Size on the exam's 64-bit system | Holds |
|---|---|---|
| «char» | 1 byte (Java: 2) | one character, really a small integer (e.g. 'A' = 65) |
| «bool» / «boolean» | 1 byte | true/false |
| «int» | 4 bytes | whole numbers about ±2.1 billion (max 2,147,483,647) |
| «long long» / Java «long» | 8 bytes | very large whole numbers |
| «float» | 4 bytes | ~7 significant digits |
| «double» | 8 bytes | ~15 significant digits |
| pointer | 8 bytes | a memory address |

Python is **dynamically typed**: «x = 5» then «x = "hi"» is fine. Its «int» has no size limit, so it never overflows.

## Things that go wrong
- **Overflow**: a 4-byte int past 2,147,483,647 wraps to -2,147,483,648 in Java (in C/C++ signed overflow is *undefined behaviour*).
- **Floating-point error**: «0.1 + 0.2 == 0.3» is **false** in every language here, because 0.1 can't be stored exactly in binary. Never use float/double for money. Store paisa as an integer instead.
- **Uninitialised variable** in C/C++: «int x; cout << x;» prints garbage. Java refuses to compile it for locals.
- **ASCII**: 'A' = 65, 'a' = 97, '0' = 48. So «'a' - 'A'» is 32 and «'7' - '0'» is the number 7.

## Input and output
~~~
int age; cin >> age;          // C++ read
cout << "Age: " << age;       // C++ write
~~~
~~~
age = int(input())            # Python: input() always returns a string, so convert it
print("Age:", age)
~~~
~~~
Scanner sc = new Scanner(System.in);   // Java
int age = sc.nextInt();
System.out.println("Age: " + age);
~~~
`],
['Operators and expressions', String.raw`
## Arithmetic
«+ - * / %». The one that catches everyone:
| Expression | C/C++/Java | Python 3 |
|---|---|---|
| «7 / 2» | **3** (int ÷ int = int, truncates) | **3.5** |
| «7.0 / 2» | 3.5 | 3.5 |
| «7 // 2» | (not an operator) | **3** (floor division) |
| «7 % 2» | 1 | 1 |
| «-7 / 2» | -3 (truncates toward zero) | -3.5; «-7 // 2» is **-4** (floors) |

If **either** operand is a double, the result is a double. «double avg = sum / count;» with int sum and count still does *integer* division first, then converts. Fix: «(double)sum / count».

## Comparison and logical
«== != < > <= >=» give true/false. Logical: «&&» (and), «||» (or), «!» (not); Python uses «and or not».

**Short-circuit evaluation**: in «A && B», if A is false, B is **never evaluated**. In «A || B», if A is true, B is never evaluated. This is used for safety:
~~~
if (x != 0 && 10 / x > 1)   // safe: no division when x is 0
~~~
and it is also a trap: any «++count» inside B silently doesn't happen.

## Assignment and increment
«x += 3» means «x = x + 3». «x++» (post-increment) uses the old value then adds 1; «++x» (pre-increment) adds 1 first then uses the new value.
~~~
int i = 5;
int a = i++;   // a = 5, i = 6
int b = ++i;   // i = 7, b = 7
~~~
> «=» assigns, «==» compares. «if (x = 5)» in C/C++ assigns 5 and is always true. Classic planted bug.

## Precedence (high → low, the useful bits)
«()» → «++ -- !» → «* / %» → «+ -» → «<< >>» → «< > <= >=» → «== !=» → «&&» → «||» → «= += ...». When unsure, the exam answer follows these rules exactly.
`],
['Decisions: if, else, switch', String.raw`
~~~
if (marks >= 85)       grade = 'A';
else if (marks >= 70)  grade = 'B';
else                   grade = 'F';
~~~
Conditions are checked **top to bottom; the first true branch wins** and the rest are skipped. Ordering matters: if you test «marks >= 70» first, an 90 gets a 'B'.

## The dangling else
Without braces, an «else» belongs to the **nearest unmatched if**, regardless of indentation:
~~~
if (a > 10)
    if (b > 5) cout << "X";
else                 // belongs to "if (b > 5)", not "if (a > 10)"
    cout << "Y";
~~~
If «a» is 5, *nothing* in that block prints. Python avoids this because indentation *is* the structure.

## switch and fall-through
~~~
switch (day) {
  case 1: s += 1;
  case 2: s += 2;          // no break: falls through to case 3
  case 3: s += 3; break;
  default: s += 10;
}
~~~
Execution jumps to the matching case and keeps running **until a «break»**. With day = 2: s += 2, then s += 3 → 5. Missing «break» is a favourite exam bug.

## Ternary
«result = (a > b) ? a : b;» means "if a > b then a else b". Python: «a if a > b else b».
`],
['Loops and tracing', String.raw`
## Three kinds
~~~
for (int i = 0; i < n; i++) { ... }   // known count
while (cond) { ... }                  // check first, may run 0 times
do { ... } while (cond);              // runs at least ONCE, checks after
~~~
Python: «for i in range(start, stop, step)» — **stop is excluded**. «range(10, 0, -3)» gives 10, 7, 4, 1.

## Counting iterations (asked constantly)
| Loop | Runs |
|---|---|
| «for (i = 0; i < n; i++)» | n times |
| «for (i = 0; i <= n; i++)» | n + 1 times |
| «for (i = 1; i < n; i *= 2)» | about log₂ n times |
| nested, «j» from 0 to n | n × n |
| nested, «j» from «i» to n | n + (n-1) + ... + 1 = n(n+1)/2 |

## How to trace (do this on paper in the exam)
Make a table, one row per iteration:
~~~
int x = 1, steps = 0;
while (x < 100) { x *= 3; steps++; }
~~~
| x before | x < 100? | x after | steps |
|---|---|---|---|
| 1 | yes | 3 | 1 |
| 3 | yes | 9 | 2 |
| 9 | yes | 27 | 3 |
| 27 | yes | 81 | 4 |
| 81 | yes | 243 | 5 |
| 243 | no | — | stop |

Result: steps = 5, x = 243. Guessing "x ends at 81" is the trap.

## break and continue
«break» leaves the innermost loop. «continue» skips to the next iteration. Neither leaves an *outer* loop.

## Infinite loops
Happen when the condition can never become false: forgetting «i++», or «while (i != 10)» with i stepping by 3.
`],
['Arrays, lists and memory layout', String.raw`
An **array** is a fixed-size block of same-type elements stored **contiguously** (side by side) in memory, indexed from **0**.
~~~
int a[5] = {4, 8, 15, 16, 23};   // a[0] = 4 ... a[4] = 23, a[5] is OUT OF BOUNDS
~~~
- C/C++ do **not** check bounds: «a[5]» reads garbage or crashes. Java throws «ArrayIndexOutOfBoundsException». Python raises «IndexError».
- «sizeof(a)» = 5 × 4 = 20 bytes. But when an array is passed to a function, it **decays to a pointer**, so «sizeof» inside the function gives 8 (pointer size).
- Address of «a[i]» = base + i × (element size). That's why indexing is O(1).

## 2-D arrays (row-major in C/C++/Java)
«int m[R][C]» is stored row after row. Address of «m[i][j]» = base + (i × C + j) × size.
Example: «int m[4][5]», base 1000, int = 4 bytes → «m[2][3]» is at 1000 + (2×5 + 3) × 4 = **1052**. (Column-major, used by Fortran/MATLAB, would be base + (j × R + i) × size.)

## Python lists
Lists are dynamic (grow with «append»), can mix types, and support slicing:
~~~
s = [10, 20, 30, 40, 50]
s[1:3]   # [20, 30]   (end excluded)
s[-1]    # 50         (negative = from the end)
s[::-1]  # reversed
~~~
**Aliasing**: «b = a» does NOT copy a list; both names point to the same list. «b.append(4)» changes «a» too. Copy with «b = a[:]» or «a.copy()».
`],
['Functions and the call stack', String.raw`
A **function** is a named, reusable block. It has **parameters** (inputs) and a **return value**.
~~~
int square(int x) { return x * x; }   // definition
int y = square(4);                     // call: y = 16
~~~
Modular programming = splitting a program into small functions, each doing one job.

## Pass by value vs by reference
| | C++ | What happens |
|---|---|---|
| By value | «void f(int x)» | f gets a **copy**; changes vanish when f returns |
| By reference | «void f(int &x)» | f works on the **caller's** variable |
| By pointer | «void f(int *x)» | f gets the address; «*x = 5» changes the caller's variable |

- **Java**: primitives are passed by value. Objects are passed as a *copy of the reference*: you can change the object's fields, but reassigning the parameter doesn't affect the caller.
- **Python**: same idea as Java ("pass by object reference"). Mutating a list inside a function is visible outside; rebinding the name is not.

## The call stack: "rolling and unrolling"
Every call pushes a **stack frame** (its parameters, local variables, return address). When the function returns, the frame is **popped** and its locals are destroyed.
~~~
int f(int n) { if (n == 0) return 0; return n + f(n - 1); }
~~~
«f(3)» pushes f(3) → f(2) → f(1) → f(0): **4 frames** at the deepest point (rolling). f(0) returns 0, then f(1) = 1, f(2) = 3, f(3) = **6** (unrolling).

- **Recursion** = a function calling itself. It needs a **base case**, or the stack overflows («Stack overflow» / Python «RecursionError»).
- Scope: a variable declared inside a function/block exists only there. A local with the same name as a global **shadows** it.
- **Python mutable default trap**: «def add(x, bag=[])» creates the list *once*, when the function is defined, so it is shared between calls.
`],
['Strings', String.raw`
A **string** is a sequence of characters.
| | C | C++ «std::string» | Java «String» | Python «str» |
|---|---|---|---|---|
| Storage | «char[]» ending in «'\0'» | object, knows its length | object | object |
| Length | «strlen(s)» (not counting «\0») | «s.length()» | «s.length()» | «len(s)» |
| Mutable? | yes | yes | **no** (immutable) | **no** (immutable) |
| Compare | «strcmp(a,b)==0» | «a == b» | «a.equals(b)» | «a == b» |

- C string «"cat"» needs **4** bytes: c, a, t, '\0'.
- Java: «==» compares **references** (same object?), «.equals()» compares content. Two equal strings built at runtime can be «==»-false.
- Python/Java strings are immutable: «s[0] = 'b'» raises «TypeError» in Python. To "change" one you build a new string.
- Building a string with «+=» in a loop creates a new string each time (O(n²) total). Use «StringBuilder» in Java or «''.join(list)» in Python.

## Common operations (Python)
~~~
s = "software"
s[2:5]          # 'ftw'
s.upper()       # 'SOFTWARE'
s.find("war")   # 4  (-1 if absent)
s.split("t")    # ['sof', 'ware']
"-".join(["a", "b"])   # 'a-b'
~~~
`],
['Pointers and references', String.raw`
A **pointer** stores a memory address.
~~~
int a = 5;
int *p = &a;    // & = "address of": p holds a's address
cout << *p;     // * = "dereference": the value at that address → 5
*p = 20;        // changes a to 20
int **q = &p;   // pointer to a pointer
**q = 30;       // a is now 30
~~~
| Symbol | In a declaration | In an expression |
|---|---|---|
| «*» | «int *p» declares a pointer | «*p» the value pointed to |
| «&» | «int &r = a» declares a reference (an alias) | «&a» the address of a |

## Pointer arithmetic
«p + 1» moves by **one element**, not one byte. If «p» points to «arr[0]» of an int array, «p + 2» points to «arr[2]» (8 bytes further). «*(p + i)» is exactly «p[i]».

## References (C++)
A reference is another name for an existing variable. It must be initialised and can't be re-seated. «int &r = a; r = 9;» sets a to 9.

## Danger list
- **Null pointer**: «int *p = nullptr; *p = 1;» → crash.
- **Dangling pointer**: points to memory that no longer exists, e.g. returning «&local» from a function. The local died when the function returned.
- **Wild pointer**: an uninitialised pointer holding a random address.

Java and Python have no pointer arithmetic. Their variables for objects are references managed by the language.
`],
['Static vs dynamic memory', String.raw`
| | Stack | Heap |
|---|---|---|
| What lives there | local variables, parameters, return addresses | memory you request at runtime |
| Allocated by | automatically on function entry | «new» / «malloc» (C/C++); every object in Java/Python |
| Freed by | automatically on return | «delete» / «free» (C/C++); **garbage collector** (Java/Python) |
| Size | small, fixed | large |
| Speed | very fast | slower |

- **Static allocation**: size known at compile time («int a[100];», globals, «static» variables, which live for the whole program).
- **Dynamic allocation**: size decided at runtime. «int *arr = new int[n];» then «delete[] arr;». Use «delete» for single objects and «delete[]» for arrays. Mixing them up is undefined behaviour.

## Bugs you must recognise
- **Memory leak**: «new» without a matching «delete». In a loop or long-running server, memory grows until the program dies.
- **Dangling pointer / use-after-free**: using memory after «delete».
- **Double free**: deleting the same memory twice.
- **Stack overflow**: infinite or very deep recursion, or a huge local array.

In «Order *o = new Order();» inside a function, the **Order object is on the heap**, but the **pointer o is a local variable on the stack**. When the function returns without «delete o», the pointer is gone and the object is leaked.
`],
['File input/output', String.raw`
Files keep data after the program ends. Steps: **open → read/write → close**.

| Mode (Python «open») | Meaning |
|---|---|
| «"r"» | read; error if the file doesn't exist |
| «"w"» | write; **creates or ERASES** the file first |
| «"a"» | append to the end; creates if missing |
| «"r+"» | read and write, no truncation |
| add «"b"» | binary mode (images etc.) |

~~~
with open("sales.txt", "a") as f:   # 'with' closes the file automatically
    f.write("1500\n")
with open("sales.txt") as f:
    for line in f:
        total += int(line)
~~~
~~~
// C++
ofstream out("log.txt", ios::app);   // append
out << "started\n";
out.close();
ifstream in("log.txt");
string line;
while (getline(in, line)) { ... }
~~~
- Opening with «"w"» every day keeps only the **last** day's data. A planted bug.
- Always check the file opened (missing file, no permission). Always close it (or use «with» / try-with-resources in Java), otherwise data may still be sitting in a buffer and not written.
- Text vs binary: text files store characters; binary files store raw bytes (more compact, not human-readable).
`],
['Problem-solving patterns', String.raw`
Most "problem solving" questions reuse a handful of patterns. Learn to recognise them.

## 1. Accumulate (sum/count/max)
~~~
int best = a[0];                  // NOT 0: fails when all values are negative
for (int i = 1; i < n; i++) if (a[i] > best) best = a[i];
~~~
## 2. Digit extraction
~~~
while (n > 0) { int d = n % 10; sum += d; n /= 10; }   // 9075 → 5+7+0+9 = 21
~~~
## 3. Frequency counting
Count occurrences with an array (for small ranges) or a hash map / Python «dict». O(n) instead of comparing every pair, which is O(n²).
## 4. Two pointers
For a **sorted** array, find a pair summing to T: start «i» at the left, «j» at the right; if the sum is too small, «i++»; too big, «j--». O(n).
## 5. Prime check
Test divisors from 2 up to **√n** only. If none divide n (and n ≥ 2), it's prime.

<details><summary>Exercise 1: reverse a number (1234 → 4321)</summary>

~~~
int rev = 0;
while (n > 0) { rev = rev * 10 + n % 10; n /= 10; }
~~~
</details>
<details><summary>Exercise 2: is a string a palindrome?</summary>

~~~
bool pal(string s) {
    int i = 0, j = s.length() - 1;
    while (i < j) if (s[i++] != s[j--]) return false;
    return true;
}
~~~
Two pointers moving inwards. O(n).
</details>
<details><summary>Exercise 3: count how many times each mark (0–100) appears</summary>

~~~
int freq[101] = {0};
for (int i = 0; i < n; i++) freq[marks[i]]++;
~~~
</details>
<details><summary>Exercise 4: second-largest value in one pass</summary>

~~~
int first = INT_MIN, second = INT_MIN;
for (int x : a) {
    if (x > first) { second = first; first = x; }
    else if (x > second && x != first) second = x;
}
~~~
</details>
`],
['Traps checklist', String.raw`
Run through this list on every PF question:
1. **Integer division**: are both operands ints? Is it Python 3 «/» or «//»?
2. **Loop bounds**: «<» or «<=»? Start at 0 or 1? Does the loop body change the counter too?
3. **Short-circuit**: does a side effect («++», a function call) sit on the right of «&&»/«||»?
4. **Missing break** in switch.
5. **Dangling else**: ignore the indentation, match the else to the nearest if.
6. **Copy vs reference**: «&» in the parameter? Python list aliasing? Java object vs primitive?
7. **Pre vs post increment** inside an expression.
8. **Pointer arithmetic** moves by elements, «sizeof» of a decayed array is 8.
9. **Initial values**: max starting at 0, sum not reset inside an outer loop.
10. **Overflow / float precision**: int max ≈ 2.1 billion; never compare doubles with «==».
11. **Scope / lifetime**: returning the address of a local, using memory after «delete».
12. **File mode**: «"w"» truncates.

> The setters write each wrong option to match one of these slips. When an option exactly equals "what you'd get if you made slip #N", that is your warning.
`]
],
qs:[
['e',"What does this C++ code print?",["3 1","3.5 1","3 0","4 1"],0,"Both operands are «int», so «7/2» is integer division: 3 (truncated, not rounded). «7%2» is the remainder, 1. «3.5» would need a double operand; «4» is the rounding trap.",String.raw`
int a = 7, b = 2;
cout << a / b << " " << a % b;`],
['e',"What does this Python 3 code print?",["3.5 3","3 3","3.5 3.5","3 3.5"],0,"In Python 3, «/» is always true division (3.5) and «//» is floor division (3). The C-style answer '3 3' is the trap for people thinking in C.",String.raw`
print(7 / 2, 7 // 2)`],
['e',"How many times does the loop body execute?",["6","5","10","11"],0,"i takes the values 0, 2, 4, 6, 8, 10. Six values, because «<=» includes 10. '5' is the answer if you forget that 10 is included; '11' counts every integer 0–10.",String.raw`
for (int i = 0; i <= 10; i += 2) {
    // body
}`],
['m',"What is printed?",["5","6","7","Runtime error: division by zero"],0,"First «if»: «x != 0» is false, so «&&» short-circuits and «10/x» never runs: no crash, no increment. Second «if»: «x == 0» is true, so «||» short-circuits and «++count» never runs. Only «count += 5» executes → 5.",String.raw`
int x = 0, count = 0;
if (x != 0 && 10 / x > 1) count++;
if (x == 0 || ++count > 0) count += 5;
cout << count;`],
['m',"What is printed when d = 2?",["5","2","15","10"],0,"The switch jumps to «case 2» and falls through (no «break») into «case 3», then hits «break». s = 2 + 3 = 5. '2' assumes each case stops by itself; '15' assumes it also falls into default.",String.raw`
int d = 2, s = 0;
switch (d) {
  case 1: s += 1;
  case 2: s += 2;
  case 3: s += 3; break;
  default: s += 10;
}
cout << s;`],
['e',"What is printed?",["5","15","10","An unpredictable value"],0,"«bump» receives a **copy** of «a». Changing the copy doesn't affect «a», so 5 is printed. To modify «a», the parameter must be «int &x» or a pointer.",String.raw`
void bump(int x) { x = x + 10; }
int main() {
    int a = 5;
    bump(a);
    cout << a;
}`],
['h',"What is printed?",["22","12","23","33"],0,"Call 1, «f(x, y)»: «a» is a copy of x (x stays 1), «b» aliases y → y = 2. Call 2, «f(y, x)»: «a» is a copy of y (y stays 2), «b» aliases x → x = 2. Output: x then y = '22'.",String.raw`
void f(int a, int &b) { a++; b++; }
int main() {
    int x = 1, y = 1;
    f(x, y);
    f(y, x);
    cout << x << y;
}`],
['e',"Which statement captures the key idea of the Von Neumann architecture?",["Instructions and data share the same memory","Instructions and data sit in separate memories","The CPU runs several instructions every clock","Data moves only between registers and disk"],0,"Von Neumann = stored-program concept with one shared memory for code and data. Separate memories is the **Harvard** architecture, the swap the distractor relies on."],
['e',"A C++ project compiles every file without errors, but building fails with «undefined reference to 'calcTax(double)'». Which stage reported this?",["The linker","The compiler","The preprocessor","The loader at runtime"],0,"The compiler accepted the call because a declaration (prototype) existed. The **linker** then couldn't find the function's definition in any object file or library. That's the meaning of 'undefined reference'."],
['h',"On the exam's standard 64-bit system, what is printed?",["40 8","40 40","10 10","40 4"],0,"In «main», «arr» is a real array: 10 × 4 bytes = 40. When passed to «f», it **decays to a pointer**, so «sizeof(a)» is the pointer size, 8. '40 40' is the trap of thinking the array is passed whole.",String.raw`
void f(int a[]) { cout << sizeof(a); }
int main() {
    int arr[10];
    cout << sizeof(arr) << " ";
    f(arr);
}`],
['m',"«int m[4][5]» starts at address 1000 and an int is 4 bytes. C++ stores arrays row-major. What is the address of «m[2][3]»?",["1052","1056","1013","1028"],0,"Row-major: base + (i × columns + j) × size = 1000 + (2×5 + 3) × 4 = 1052. 1056 is the column-major result (3×4 + 2 = 14 × 4); 1013 forgets to multiply by 4; 1028 uses 1-based indices."],
['e',"What does this Python code print?",["4","3","1","TypeError"],0,"«b = a» does not copy the list. Both names refer to the **same** list object, so appending through «b» changes what «a» sees. To copy, use «a.copy()» or «a[:]».",String.raw`
a = [1, 2, 3]
b = a
b.append(4)
print(len(a))`],
['h',"What does this Python code print?",["[1, 2]","[2]","[1]","[2, 1]"],0,"The default list «[]» is created **once**, when the function is defined, and reused on every call that omits «bag». The first call leaves [1] in it; the second appends 2 → [1, 2]. Fix: «bag=None» then «if bag is None: bag = []».",String.raw`
def add(item, bag=[]):
    bag.append(item)
    return bag

add(1)
print(add(2))`],
['e',"What is printed?",["11","10","5","Nothing; it loops forever"],0,"A «do-while» runs its body **once** before checking the condition. n becomes 11, then «11 < 5» is false and the loop stops.",String.raw`
int n = 10;
do { n++; } while (n < 5);
cout << n;`],
['m',"What is printed?",["15","25","10","20"],0,"The inner loop runs 5, 4, 3, 2, 1 times as i goes 0→4 (j starts at i). Total = 5+4+3+2+1 = 15 = n(n+1)/2. '25' is the n² trap from assuming j always starts at 0.",String.raw`
int c = 0;
for (int i = 0; i < 5; i++)
    for (int j = i; j < 5; j++)
        c++;
cout << c;`],
['m',"What does this Python code print?",["ftw e","ftwa e","oft e","ftw s"],0,"Indices: s0 o1 f2 t3 w4 a5 r6 e7. «s[2:5]» takes indices 2, 3, 4 (end excluded) = 'ftw'. «s[-1]» is the last character, 'e'. 'ftwa' wrongly includes index 5.",String.raw`
s = "software"
print(s[2:5], s[-1])`],
['e',"What happens when this Python code runs?",["It raises a TypeError","s becomes 'bat'","s stays 'cat', silently","It raises an IndexError"],0,"Python strings are **immutable**; item assignment raises «TypeError: 'str' object does not support item assignment». Build a new string instead: «s = 'b' + s[1:]».",String.raw`
s = "cat"
s[0] = "b"`],
['m',"What is printed?",["20 1","5 0","20 0","5 1"],0,"«q» points to «p», which points to «a». «**q = 20» follows both pointers and sets «a» to 20. «*p» is now 20 too, so «(*p == a)» is true → 1.",String.raw`
int a = 5;
int *p = &a;
int **q = &p;
**q = 20;
cout << a << " " << (*p == a);`],
['m',"What is printed?",["31 40","40 40","21 30","31 31"],0,"After «p += 2», p points to arr[2] (pointer arithmetic moves by elements). «*p + 1» = 30 + 1 = 31 (dereference happens before +). «*(p + 1)» = arr[3] = 40. '40 40' misreads «*p + 1» as «*(p + 1)».",String.raw`
int arr[] = {10, 20, 30, 40};
int *p = arr;
p += 2;
cout << *p + 1 << " " << *(p + 1);`],
['m',"An AI assistant wrote this helper. What is the real defect?",["It returns the address of a local that dies on return","It leaks memory because count is never deleted","It won't compile: you cannot take an int's address","Nothing; count is allocated on the heap here"],0,"«count» is a local on the stack. Its frame is destroyed when the function returns, so the caller gets a **dangling pointer**, and using it is undefined behaviour. There's no «new», so there is nothing to leak.",String.raw`
int* makeCounter() {
    int count = 0;
    return &count;
}`],
['m',"An AI assistant generated this loop for processing 1,000 records in a long-running service. What should a reviewer flag?",["Every iteration leaks its array; «delete[] buf» is missing","buf must be declared outside the loop or it won't compile","«new int[256]» uses the stack and will overflow it","Add «delete buf;» once, after the loop ends"],0,"Each «new[]» allocates a fresh heap block, and the pointer is lost at the end of each iteration, so 1,000 blocks leak. The fix is «delete[] buf;» inside the loop after «process». A single delete after the loop frees at most one block (and needs «[]»).",String.raw`
void loadAll() {
    for (int i = 0; i < 1000; i++) {
        int *buf = new int[256];
        process(buf, i);
    }
}`],
['m',"Inside a function, C++ code runs «Order *o = new Order();». Where do the Order object and the variable o live?",["Object on the heap, o on the stack","Both on the heap","Both on the stack","Object on the stack, o on the heap"],0,"«new» always allocates on the heap. «o» itself is an ordinary local variable (an 8-byte pointer), so it lives in the function's stack frame. If the function returns without «delete o», the object leaks."],
['h',"«f(4)» is called. What does it return, and how many frames of «f» are on the call stack at the deepest point?",["10, with 5 frames","10, with 4 frames","4, with 5 frames","24, with 4 frames"],0,"Calls go f(4) → f(3) → f(2) → f(1) → f(0): five frames are live when f(0) runs. Unrolling: 0, 1, 3, 6, 10. '4 frames' forgets the base-case call; '24' confuses this with factorial.",String.raw`
int f(int n) {
    if (n == 0) return 0;
    return n + f(n - 1);
}`],
['e',"A shop's script runs once a day and saves that day's sales with «open('sales.txt', 'w')». After three days, what does sales.txt contain?",["Only the third day's data","All three days of data","Only the first day's data","Nothing; day 2 fails as the file exists"],0,"Mode «'w'» truncates (erases) the file every time it is opened. Each day overwrites the previous day. Mode «'a'» (append) keeps all days."],
['m',"A mobile wallet must add up thousands of PKR transactions per account with no rounding error. Which representation should store each amount?",["A 64-bit integer number of paisa","A double holding rupees","A float holding rupees","A string such as \"1520.50\""],0,"Binary floating point can't represent values like 0.10 exactly, so sums drift. Integers are exact, and 64 bits easily holds any balance. A string is exact but can't be added without converting back to a number."],
['m',"What does this Java code print?",["-2147483648","2147483648","0","It does not compile"],0,"Java «int» is 32-bit two's complement and overflow is defined: MAX_VALUE + 1 wraps to MIN_VALUE, −2,147,483,648. '2147483648' would need a «long». It compiles fine.",String.raw`
int c = Integer.MAX_VALUE;
c++;
System.out.println(c);`],
['e',"What does this Python code print?",["False","True","0.3","It raises an error"],0,"0.1 and 0.2 have no exact binary representation; their sum is 0.30000000000000004, so the comparison is False. Compare floats with a tolerance, e.g. «abs(a - b) < 1e-9».",String.raw`
print(0.1 + 0.2 == 0.3)`],
['h',"What does this Java code print?",["7 12","7 11","6 11","7 13"],0,"Java evaluates left to right. «i++» yields 5, then i becomes 6. «++i» makes i 7 and yields 7. j = 5 + 7 = 12; i = 7. (In C++ this expression is undefined behaviour, which is why the exam would show it in Java.)",String.raw`
int i = 5;
int j = i++ + ++i;
System.out.println(i + " " + j);`],
['e',"An AI tool generated this function. For which input does it return a wrong answer?",["Every element is negative","The array has only one element","The largest value is the last one","The array contains duplicate values"],0,"«max» starts at 0. If every element is negative, none is greater than 0, so it wrongly returns 0. Fix: start with «max = a[0]». The other cases all work correctly.",String.raw`
int findMax(int a[], int n) {
    int max = 0;
    for (int i = 0; i < n; i++)
        if (a[i] > max) max = a[i];
    return max;
}`],
['e',"What is printed?",["21","12","16","5"],0,"Each pass adds the last digit (n % 10) and drops it (n /= 10): 5, then 7, then 0, then 9. Sum = 21.",String.raw`
int n = 9075, s = 0;
while (n > 0) { s += n % 10; n /= 10; }
cout << s;`],
['m',"What is printed?",["5 243","4 81","5 81","4 243"],0,"x: 1→3→9→27→81→243, five multiplications. The loop only stops once x is **no longer** below 100, so x ends at 243, not 81.",String.raw`
int x = 1, steps = 0;
while (x < 100) { x *= 3; steps++; }
cout << steps << " " << x;`],
['h',"What is printed?",["Z","YZ","XZ","XYZ"],0,"The «else» attaches to the nearest unmatched «if», which is «if (b > 5)», not the outer one, whatever the indentation suggests. The outer «if (a > 10)» is false, so the whole inner if/else is skipped. Only «Z» prints.",String.raw`
int a = 5, b = 10;
if (a > 10)
    if (b > 5) cout << "X";
else
    cout << "Y";
cout << "Z";`],
['m',"What does this Python code print?",["10 7 4 1","10 7 4","10 7 4 1 -2","9 6 3 0"],0,"«range(10, 0, -3)» starts at 10 and steps by −3 while the value is still greater than the stop (0): 10, 7, 4, 1. The next value, −2, is past the stop.",String.raw`
for i in range(10, 0, -3):
    print(i, end=" ")`],
['h',"What is printed?",["C32","C97","67 32","C-32"],0,"«'A' + 2» is 67, stored in a «char», so it prints as 'C'. In «cout << c << (int)'a' - (int)'A'», the minus binds tighter than «<<», so it prints 97 − 65 = 32 straight after. Output: C32.",String.raw`
char c = 'A' + 2;
cout << c << (int)'a' - (int)'A';`],
['m',"A student writes «double avg = total / count;» where «total» and «count» are both «int» (total = 9, count = 2). What value does avg get, and what fixes it?",["4.0; cast first: (double)total / count","4.5; the double on the left forces real division","4.0; cast the result: (double)(total / count)","5.0; the division rounds to the nearest integer"],0,"The right side is evaluated as int ÷ int = 4 *before* it is assigned, so avg = 4.0. Casting one operand **before** dividing gives 4.5. Casting the finished result still casts the already-truncated 4."]
]});
