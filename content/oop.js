NSCT.course({id:'oop', name:'Object Oriented Programming', short:'OOP', section:1,
intro:String.raw`Builds directly on Programming Fundamentals. Questions are mostly "what does this print?" with constructors, virtual functions and copies, plus design questions about which relationship or construct fits. Examples are in C++ and Java, the two languages the exam uses for OOP.`,
lessons:[
['Classes, objects and encapsulation', String.raw`
A **class** is a blueprint: it defines **attributes** (data members/fields) and **methods** (member functions). An **object** is one instance made from that blueprint, with its own copy of the attributes.
~~~
class Account {
private:
    long balancePaisa = 0;           // hidden state
public:
    void deposit(long amt) {
        if (amt <= 0) throw invalid_argument("bad amount");
        balancePaisa += amt;
    }
    long balance() const { return balancePaisa; }
};
Account a;  a.deposit(50000);
~~~
## The four pillars (know the one-line difference)
| Pillar | Meaning | In the code above |
|---|---|---|
| **Encapsulation** | bundle data with the methods that use it, and **hide** the data behind access control | «balancePaisa» is private; it can only change through «deposit» |
| **Abstraction** | expose *what* an object does, hide *how* | callers use «deposit()» without knowing the storage |
| **Inheritance** | a new class reuses and extends an existing one ("is-a") | «SavingsAccount : public Account» |
| **Polymorphism** | one interface, many forms: the call that runs depends on the object | «shape->draw()» draws a circle or a square |

> Encapsulation vs abstraction is the favourite near-synonym trap. Encapsulation is about **protecting data with access control**; abstraction is about **hiding complexity behind a simple interface**.

## Access modifiers
| | C++ | Java |
|---|---|---|
| «private» | only the class itself (and friends) | only the class itself |
| «protected» | the class and its **derived** classes | class, subclasses, **and the same package** |
| «public» | everyone | everyone |
| default (no keyword) | «private» in a «class», «public» in a «struct» | package-private |

## History and advantages
Procedural code organises around functions; OOP organises around objects that model real things (Simula 67 → Smalltalk → C++ → Java). Advantages: modularity, reuse, easier maintenance, data protection.
`],
['Constructors, destructors and copies', String.raw`
A **constructor** runs when an object is created: same name as the class, no return type. A **destructor** («~ClassName») runs when it is destroyed (goes out of scope, or «delete»).
~~~
class Point {
    int x, y;
public:
    Point() : x(0), y(0) {}               // default constructor
    Point(int a, int b) : x(a), y(b) {}   // parameterised; ": x(a)" is an initialiser list
    Point(const Point &p) : x(p.x), y(p.y) {}  // copy constructor
    ~Point() {}
};
~~~
- If you write **no** constructor, the compiler gives a default one. If you write *any* constructor, the free default one disappears.
- Java has constructors but **no destructors**; the garbage collector frees objects.

## Order of construction and destruction
1. **Base class** constructor first, then **members** (in the order they're *declared*), then the class's own constructor body.
2. Destruction is the **exact reverse**.
3. Local objects in a function are destroyed in reverse order of creation.

So for «class B : public A» with a member «Engine e»: construct A → Engine → B; destroy ~B → ~Engine → ~A.

## When is the copy constructor called?
- «Point q = p;» or «Point q(p);» (this is **initialisation**, not assignment)
- passing an object **by value** to a function
- returning an object by value (often optimised away)

«q = p;» on an already-existing q calls the **assignment operator**, not the copy constructor.

## Shallow vs deep copy
The default copy copies each member as-is. If a member is a **pointer to heap memory**, both objects now point to the same block (a **shallow copy**). When both destructors run → **double delete**, a crash. Fix with a **deep copy**: a copy constructor that allocates a new block and copies the contents. This is the **Rule of Three**: if you need a custom destructor, you almost certainly need a custom copy constructor and copy assignment operator too.
`],
['this, const, and static members', String.raw`
## this
Inside a member function, «this» is a pointer to the object the function was called on. «this->x = x;» separates the member from a parameter with the same name.

## const member functions
«int get() const { ... }» promises not to modify the object. Modifying a member inside it is a **compile error** (unless the member is «mutable»). A «const» object can only call «const» member functions.

## static members
A **static data member** belongs to the **class**, with one shared copy for all objects:
~~~
class Ticket {
public:
    static int issued;          // declaration
    Ticket() { issued++; }
};
int Ticket::issued = 0;         // C++: define it once outside the class
~~~
- A **static member function** has **no «this»**, so it can only touch static members. Call it as «Ticket::report()».
- Trap: «Ticket c = a;» uses the *copy* constructor. The compiler-generated copy constructor does **not** run your «issued++», so the count misses copies.

## Python: class vs instance attributes
~~~
class Counter:
    total = 0                  # class attribute, shared
    def __init__(self):
        self.total += 1        # READS Counter.total (0), then CREATES self.total = 1
~~~
«Counter.total» stays 0. To change the shared one, write «Counter.total += 1».
`],
['Overloading: functions and operators', String.raw`
## Function overloading
Same name, **different parameter lists** (number or types) in the same scope. The compiler picks the version at **compile time** (static polymorphism). The return type alone can't distinguish overloads.
~~~
double area(double r);            // circle
double area(double w, double h);  // rectangle
~~~
## Operator overloading (C++)
Give operators meaning for your types:
~~~
class Money {
    long paisa;
public:
    Money(long p) : paisa(p) {}
    Money operator+(const Money &o) const { return Money(paisa + o.paisa); }
    bool operator==(const Money &o) const { return paisa == o.paisa; }
};
Money c = a + b;     // calls a.operator+(b)
~~~
- As a member function, the **left operand is «this»**. For «cout << m», the left side is an «ostream», so «operator<<» must be a **non-member** (often a «friend»).
- You can't create new operators, change precedence, or overload «::», «.», «?:», «sizeof».
- Java has **no** user operator overloading (only built-in «+» for strings).

## Overloading vs overriding (memorise)
| | Overloading | Overriding |
|---|---|---|
| Where | same class/scope | base and derived class |
| Signature | **different** parameters | **same** signature |
| Decided | compile time | **run time** (via virtual functions) |
| Polymorphism type | static | dynamic |
`],
['Relationships between classes', String.raw`
Finding classes: from a requirement, **nouns** are candidate classes/attributes, **verbs** are candidate methods. "A patient **books** an appointment with a doctor" → classes Patient, Appointment, Doctor; method «book()».

| Relationship | Meaning | Lifetime | UML | Example |
|---|---|---|---|---|
| Association | "uses / knows about" | independent | plain line | Teacher — Student |
| Aggregation | **has-a**, whole/part, parts can exist alone | **independent** | hollow diamond ◇ at the whole | Department ◇— Professor |
| Composition | **owns-a**, parts die with the whole | **dependent** | filled diamond ◆ at the whole | House ◆— Room |
| Inheritance | **is-a** | — | hollow triangle arrow to the parent | Car → Vehicle |
| Dependency | temporarily uses (e.g. a parameter) | — | dashed arrow | Report ⇢ Printer |

In code: composition is usually a member **object** («Engine e;»), or a pointer the whole creates and deletes. Aggregation is usually a **pointer/reference** to an object created elsewhere.

## Inheritance vs composition
Use inheritance only for a true **is-a**. "Car extends Engine to reuse «start()»" is wrong: a car is not an engine. **Prefer composition** ("has-a") for reuse. It is more flexible and doesn't expose the parent's interface.
`],
['Inheritance', String.raw`
~~~
class Vehicle { protected: int speed; public: void move(); };
class Car : public Vehicle { public: void honk(); };   // Car inherits speed and move()
~~~
Java: «class Car extends Vehicle». A derived class inherits members but **not constructors**. It calls the base constructor via an initialiser list («Car() : Vehicle(10) {}») or «super(10)» in Java.

## Inheritance mode in C++ (what happens to inherited members)
| Base member | «public» inheritance | «protected» inheritance | «private» inheritance |
|---|---|---|---|
| public | public | protected | private |
| protected | protected | protected | private |
| private | not accessible | not accessible | not accessible |

## Types
Single (A→B), multilevel (A→B→C), hierarchical (A→B, A→C), **multiple** (C from A and B), hybrid.

## Multiple inheritance and the diamond
~~~
class Person { public: int id; };
class Student : public Person {};
class Employee : public Person {};
class TA : public Student, public Employee {};   // TA contains TWO Person parts
TA t; t.id = 5;    // compile error: ambiguous
~~~
Fix: **virtual inheritance**, «class Student : virtual public Person», and the same for Employee. Then only one shared Person exists. Java avoids the problem: a class can **extend only one class** but **implement many interfaces**.
`],
['Polymorphism, virtual functions, abstract classes', String.raw`
## Static vs dynamic binding
~~~
class Shape {
public:
    virtual void draw() { cout << "S"; }   // virtual: decided at run time
    void name() { cout << "s"; }           // non-virtual: decided at compile time
};
class Circle : public Shape {
public:
    void draw() override { cout << "C"; }
    void name() { cout << "c"; }           // HIDES Shape::name, doesn't override it
};
Shape *p = new Circle();
p->draw();   // "C": virtual → uses the OBJECT's real type
p->name();   // "s": non-virtual → uses the POINTER's declared type
~~~
- In C++, only **virtual** functions called through a **pointer or reference** dispatch dynamically (via the vtable).
- In **Java, every non-static, non-private, non-final method is virtual** by default.
- **Object slicing**: «Shape s = circle;» copies only the Shape part into a Shape object. «s.draw()» prints "S". Polymorphism needs a pointer or reference.

## Virtual destructors
«Base *b = new Derived(); delete b;» calls only «~Base» if the destructor is not virtual, so Derived's resources leak. **Any class meant to be a base class needs a virtual destructor.**

## Abstract classes and interfaces
- C++ **pure virtual** function: «virtual double pay() = 0;». A class with at least one is **abstract** and **can't be instantiated**. A derived class that doesn't implement all of them is abstract too.
- Java: «abstract class» (can have fields, constructors, concrete methods) vs «interface» (a contract; methods are abstract unless «default»/«static»; fields are constants).

| Choose | When |
|---|---|
| Interface | a capability shared by **unrelated** classes (Payable for Invoice and Employee), or you need "multiple inheritance" of type |
| Abstract class | closely related classes sharing **state and code** (Shape with a «color» field) |

## Java overloading meets overriding (hard trap)
Overload resolution uses the **declared (static) type** at compile time; overriding is chosen at run time *only among methods with the exact same signature*. A subclass method «show(B)» does **not** override «show(A)». It's a new overload, invisible through an «A» reference.
`],
['Generic programming: templates and the STL', String.raw`
Write code once for many types.
~~~
template <typename T>
T maxOf(T a, T b) { return a > b ? a : b; }
maxOf(3, 7);            // T = int
maxOf<double>(2, 2.5);  // T forced to double; 2 converts
maxOf(2, 2.5);          // ERROR: T deduced as int AND double
~~~
Class templates: «template <typename T> class Stack { vector<T> items; ... };». Java uses **generics**: «List<Integer>». They work only with object types (hence «Integer», not «int») and are checked at compile time, then erased.

## STL: pick the right container
| Container | Ordered? | Lookup | Use when |
|---|---|---|---|
| «vector» | by position | O(1) by index; O(n) search | dynamic array, the default choice |
| «list» | by position | O(n) | many inserts/removes in the middle |
| «deque» | by position | O(1) at both ends | queue at both ends |
| «stack», «queue», «priority_queue» | adapters | top/front only | LIFO, FIFO, highest-priority-first |
| «set» / «map» | **sorted** (balanced tree) | O(log n) | need sorted keys or range queries |
| «unordered_set» / «unordered_map» | no order (hash table) | O(1) average | fastest lookup, order doesn't matter |

Iterators («begin()», «end()») walk containers; algorithms («sort», «find», «count») work through iterators. Java equivalents: ArrayList, LinkedList, ArrayDeque, PriorityQueue, TreeMap/TreeSet, HashMap/HashSet.
`],
['Exceptions and object serialization', String.raw`
## Exception handling
~~~
try {
    cout << "1";
    throw 5;            // jumps straight to the matching catch
    cout << "2";        // never runs
} catch (int e) {
    cout << "3";
}
cout << "4";            // continues after the handled exception → prints 134
~~~
- The **first matching** catch is used, top to bottom, so put **specific exceptions before general ones**. In Java, «catch (Exception e)» before «catch (IOException e)» is a **compile error** (unreachable catch).
- «finally» (Java/Python) **always** runs, even after «return». Its output appears before the caller prints the returned value.
- Unhandled exceptions propagate up the call stack (**stack unwinding**), destroying local objects on the way.
- Java: **checked** exceptions (IOException) must be caught or declared with «throws»; **unchecked** (RuntimeException, e.g. NullPointerException) need not.
- Use exceptions for exceptional conditions, not normal control flow. Never swallow them silently («catch (Exception e) {}»).

## Object streams and serialization
**Serialization** converts an object into a **byte stream** so it can be saved to a file or sent over a network. **Deserialization** rebuilds it.
~~~
class User implements Serializable {
    String name;
    transient String password;   // NOT serialized → null after reading back
}
ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("u.dat"));
out.writeObject(user);
~~~
C++ has no built-in serialization: you overload «<<»/«>>» or use a library. Python: «pickle» (never unpickle untrusted data: it can execute code).
`],
['Traps checklist', String.raw`
1. **Construction order**: base → members (declaration order) → own body. Destruction is the reverse.
2. **Virtual or not?** In C++, non-virtual functions follow the pointer's type. In Java, almost everything is virtual.
3. **Pointer/reference vs object**: assigning a derived object to a base *object* slices it.
4. **Copy constructor vs assignment**: «T b = a;» is the copy constructor; «b = a;» is assignment.
5. **Compiler-generated copy** skips your constructor logic (counters!) and copies pointers shallowly.
6. **Missing virtual destructor** → derived destructor never runs.
7. **Abstract class** with an unimplemented pure virtual → can't instantiate, even the derived class.
8. **Overload vs override**: different parameters = overload, even across inheritance.
9. **Java references**: changing an object's fields is visible to the caller; reassigning the parameter is not. «==» compares references, «.equals» compares content.
10. **catch order** and **finally** always running.
11. **Aggregation vs composition**: does the part die with the whole?
12. Prefer **composition** unless it truly "is-a".
`]
],
qs:[
['e',"In a banking app, «balance» is private and can change only through «deposit()» and «withdraw()», which reject negative amounts. Which OOP principle is this mainly an example of?",["Encapsulation","Abstraction","Inheritance","Polymorphism"],0,"Hiding data and controlling every change through validated methods is **encapsulation** (data hiding). Abstraction is about hiding *how* something works behind a simple interface; it often comes together with encapsulation, but the defining feature here is the access control on the data."],
['m',"What is printed?",["ABba","ABab","BAba","BAab"],0,"Constructing a derived object runs the base constructor first (A), then the derived one (B). Destruction is the reverse: ~B (b), then ~A (a).",String.raw`
class A { public: A(){cout<<"A";} ~A(){cout<<"a";} };
class B : public A { public: B(){cout<<"B";} ~B(){cout<<"b";} };
int main() { B obj; }`],
['m',"What is printed?",["ECce","CEec","ECec","CEce"],0,"Member objects are constructed **before** the containing class's constructor body runs: Engine (E), then Car (C). Destruction reverses this: ~Car (c), then ~Engine (e).",String.raw`
class Engine { public: Engine(){cout<<"E";} ~Engine(){cout<<"e";} };
class Car {
    Engine en;
public:
    Car(){cout<<"C";}
    ~Car(){cout<<"c";}
};
int main() { Car c; }`],
['h',"What is printed?",["Cs","Cc","Ss","Sc"],0,"«draw» is virtual, so the call through a «Shape*» uses the real object type: Circle → 'C'. «name» is not virtual, so it is bound at compile time to the pointer's declared type: Shape → 's'. Circle::name only hides it.",String.raw`
class Shape {
public:
    virtual void draw() { cout << "S"; }
    void name() { cout << "s"; }
};
class Circle : public Shape {
public:
    void draw() { cout << "C"; }
    void name() { cout << "c"; }
};
int main() {
    Shape *p = new Circle();
    p->draw(); p->name();
}`],
['h',"Using the same Shape/Circle classes (draw is virtual), what is printed?",["SC","CC","SS","CS"],0,"«Shape s = c;» copies only the Shape part into a new Shape object (**object slicing**), so «s.draw()» prints 'S'. «Shape &r = c;» refers to the actual Circle, so the virtual call prints 'C'.",String.raw`
Circle c;
Shape s = c;
s.draw();
Shape &r = c;
r.draw();`],
['e',"A class has «double area(double r)» and «double area(double w, double h)». What is this, and when is the call resolved?",["Overloading, resolved at compile time","Overriding, resolved at run time","Overloading, resolved at run time","Overriding, resolved at compile time"],0,"Same name, different parameter lists, same class = **overloading**. The compiler picks the version from the arguments, so it's static (compile-time) polymorphism. Overriding needs the same signature in a derived class."],
['m',"«Employee» declares «virtual double pay() = 0;». «Intern» derives from Employee but doesn't define «pay()». What happens with «Intern i;»?",["Compile error: Intern is abstract as well","It runs; pay() returns 0 by default","Runtime error when pay() is first called","It compiles and Employee's pay() is used"],0,"A class that inherits a pure virtual function without implementing it is itself **abstract**, and abstract classes can't be instantiated. There's no default body to fall back on."],
['h',"What is printed?",["2","3","1","0"],0,"«a» and «b» use the default constructor (count → 2). «Ticket c = a;» uses the **compiler-generated copy constructor**, which copies members but doesn't run your constructor's «count++». So the count stays 2.",String.raw`
class Ticket {
public:
    static int count;
    Ticket() { count++; }
};
int Ticket::count = 0;
int main() {
    Ticket a, b;
    Ticket c = a;
    cout << Ticket::count;
}`],
['e',"Why does a static member function fail to compile when it uses «this->name»?",["It belongs to the class, so there is no this","Static functions may only be called from main","name must be declared public to use it there","this can't be used inside any member function"],0,"A static member function isn't called on an object, so there is no «this» and no instance data to read. It can only use static members (or objects passed to it)."],
['m',"What happens with this code?",["Compile error: x can't change in a const function","It works; const only affects the return value","It works, but x is reset after each call","Runtime error on the second call to getX"],0,"The trailing «const» promises that the function won't modify the object, so «x++» is rejected at compile time. Marking x «mutable» or removing «const» would allow it.",String.raw`
class Box {
    int x = 0;
public:
    int getX() const { x++; return x; }
};`],
['h',"What goes wrong when «f()» runs?",["Both objects delete the same array","b gets its own array, so nothing goes wrong","a's array is never freed, so it leaks","Compile error: Buffer lacks a copy constructor"],0,"The compiler-generated copy constructor copies the pointer (a **shallow copy**), so a.data and b.data point to the same block. Both destructors run «delete[]» on it: a **double delete** (undefined behaviour, usually a crash). The fix is a deep-copying copy constructor and assignment operator (Rule of Three).",String.raw`
class Buffer {
    int *data;
public:
    Buffer() { data = new int[10]; }
    ~Buffer() { delete[] data; }
};
void f() {
    Buffer a;
    Buffer b = a;
}`],
['m',"A University has Departments that cease to exist if the university is closed. A Department has Professors who continue to exist and can move elsewhere. Which pair of relationships is correct?",["University◆Department composition; Department◇Professor aggregation","University◇Department aggregation; Department◆Professor composition","Both relationships are composition","Both relationships are aggregation"],0,"A part whose lifetime depends on the whole is **composition** (filled diamond). A part that exists independently is **aggregation** (hollow diamond). Departments die with the university; professors don't die with a department."],
['m',"To reuse «start()», a developer makes «class Car extends Engine». What is the best review comment?",["Car is not an Engine; Car should contain one","Fine: inheritance is the main way to reuse code","Reverse it: Engine should extend Car","Use multiple inheritance from Engine and Wheel"],0,"Inheritance must model **is-a**. A car *has* an engine, so composition is correct. Inheriting would expose every Engine method on Car and tie the two classes together. 'Inheritance is the main way to reuse code' is the misconception being tested."],
['h',"«Student» and «Employee» both inherit from «Person» (which has «int id»), and «TA» inherits from both. «TA t; t.id = 5;» fails to compile. What's the cause and the standard C++ fix?",["TA has two Person parts; inherit Person virtually","C++ forbids two base classes; use interfaces","Person's constructor is skipped; call it by hand","The compiler needs id redeclared inside TA"],0,"This is the **diamond problem**: TA contains two separate Person sub-objects, so «id» is ambiguous. Declaring «class Student : virtual public Person» (and the same for Employee) shares one Person. C++ *does* allow multiple inheritance; it's Java that doesn't."],
['e',"Which is allowed in Java?",["A class extends one class and implements many interfaces","A class extends many classes and implements one interface","A class extends many classes if they're all abstract","A class implements interfaces only if it extends nothing"],0,"Java allows single inheritance of classes, abstract or not, but a class may implement any number of interfaces. That's how Java gets multiple inheritance of *type* without the diamond problem for state."],
['h',"What happens?",["Prints ~B only; Derived's array leaks","Prints ~D~B; everything is freed","Prints ~B~D; everything is freed","Compile error: Base needs a virtual destructor"],0,"Deleting through a Base pointer when «~Base» is **not virtual** only calls «~Base» (formally undefined behaviour), so Derived's destructor and its «delete[]» never run. It compiles fine. The fix: «virtual ~Base()».",String.raw`
class Base { public: ~Base() { cout << "~B"; } };
class Derived : public Base {
    int *p;
public:
    Derived() { p = new int[100]; }
    ~Derived() { delete[] p; cout << "~D"; }
};
int main() { Base *b = new Derived(); delete b; }`],
['h',"Given the template below, which call fails to compile?",["maxOf(2, 2.5)","maxOf(3, 7)","maxOf<double>(2, 2.5)","maxOf('a', 'b')"],0,"For «maxOf(2, 2.5)» the compiler deduces T = int from the first argument and T = double from the second. That's a conflict, so it fails. Giving T explicitly («<double>») allows the int to convert. Chars compare fine.",String.raw`
template <typename T>
T maxOf(T a, T b) { return a > b ? a : b; }`],
['m',"An admissions portal must fetch a student record by roll number quickly AND print all students in roll-number order. Which C++ container fits best?",["std::map<int, Student>","std::unordered_map<int, Student>","std::vector<Student>","std::stack<Student>"],0,"«map» is a balanced search tree: O(log n) lookup and keys always **sorted**, so both needs are met. «unordered_map» has faster O(1) lookup but no ordering. A vector needs O(n) search, or a sort plus binary search on every change."],
['e',"What is printed?",["134","1234","13","14"],0,"«1» prints, «throw 5» jumps straight to «catch (int)», skipping «2». The handler prints «3», then execution continues after the try/catch and prints «4».",String.raw`
try {
    cout << "1";
    throw 5;
    cout << "2";
} catch (int e) {
    cout << "3";
}
cout << "4";`],
['m',"An AI assistant wrote this Java code. What happens when you compile it?",["Compile error: the second catch can't be reached","It compiles; the specific exception goes to catch 2","It compiles, and both catch blocks run in order","It compiles; Java picks the most specific catch"],0,"FileNotFoundException is a subclass of Exception, so the first catch already handles it and the second is unreachable. Java reports that as a compile error. Always order catches from most specific to most general.",String.raw`
try {
    readConfig("app.cfg");
} catch (Exception e) {
    log(e);
} catch (FileNotFoundException e) {
    useDefaults();
}`],
['m',"What does this Java code print?",["F1","1F","1","F"],0,"The return value 1 is computed, but «finally» always runs before the method actually returns, printing «F». The caller then prints the returned 1.",String.raw`
static int f() {
    try { return 1; }
    finally { System.out.print("F"); }
}
public static void main(String[] a) {
    System.out.print(f());
}`],
['e',"What does this Java code print?",["false true","true true","false false","true false"],0,"«new String» creates two distinct objects. «==» compares **references** (false); «.equals» compares **content** (true).",String.raw`
String a = new String("pk");
String b = new String("pk");
System.out.println((a == b) + " " + a.equals(b));`],
['h',"What does this Java code print?",["AX","YZ","AXYZ","A"],0,"The method gets a copy of the reference. «sb.append(\"X\")» modifies the caller's object → «AX». Then «sb = new ...» only re-points the local copy, so 'Y' and 'Z' go to a different object the caller never sees.",String.raw`
static void change(StringBuilder sb) {
    sb.append("X");
    sb = new StringBuilder("Y");
    sb.append("Z");
}
public static void main(String[] args) {
    StringBuilder s = new StringBuilder("A");
    change(s);
    System.out.println(s);
}`],
['m',"In C++, «Account» has a «protected» member «rate». Which code can access «rate» directly?",["Member functions of SavingsAccount, derived from Account","Any function written in the same .cpp file as Account","main(), through an Account object","Only Account's own member functions"],0,"«protected» = accessible inside the class and its **derived** classes. Outside code (including main) can't reach it through an object. 'Same file' is not a C++ access rule. Java's protected also adds same-package access, which is a different rule."],
['m',"With «Money operator+(const Money &o) const» defined inside class Money, what does «Money c = a + b;» call?",["a.operator+(b)","b.operator+(a)","a free function operator+(a, b)","a static Money::operator+(a, b)"],0,"For a member operator, the **left** operand becomes «this» and the right one is the parameter. That's also why «cout << m» needs a non-member «operator<<»: its left side is an ostream."],
['h',"What does this Python code print?",["0 1","2 2","1 1","2 1"],0,"«self.total += 1» reads «self.total», which falls back to the class attribute (0), then **assigns** to «self.total», creating an instance attribute = 1. The class attribute is never changed, so «Counter.total» is 0 and «b.total» is 1.",String.raw`
class Counter:
    total = 0
    def __init__(self):
        self.total += 1

a = Counter()
b = Counter()
print(Counter.total, b.total)`],
['e',"Requirement: 'A patient books an appointment with a doctor, and the receptionist confirms it.' Which set is the best first list of candidate classes?",["Patient, Doctor, Appointment, Receptionist","Book, Confirm, Patient, Doctor","Appointment only; the rest are actors","Receptionist, Confirmation, Booking, System"],0,"Nouns are candidate classes; verbs (books, confirms) are candidate methods, e.g. «appointment.confirm()». Turning verbs into classes is the common mistake."],
['m',"In Java, «User implements Serializable» has the field «transient String password». After the object is written to a file and read back, what is «password»?",["null","The original password","An empty string \"\"","An encrypted copy of it"],0,"«transient» fields are skipped during serialization. On deserialization they get their type's default value, which is «null» for object references. Java doesn't encrypt anything automatically."],
['h',"What does this Java code print?",["AA","BB","AABB","Compile error: ambiguous call"],0,"«show(B)» in class B has a different parameter type, so it **overloads** «show(A)» rather than overriding it. Overload resolution uses the declared type of «x», which is A, and A only has «show(A)». B doesn't override that, so «AA» prints.",String.raw`
class A { void show(A a) { System.out.print("AA"); } }
class B extends A { void show(B b) { System.out.print("BB"); } }
public class Main {
    public static void main(String[] s) {
        A x = new B();
        x.show(new B());
    }
}`],
['m',"An HR system needs «Invoice» and «Employee», which are unrelated classes with no shared fields, to both be processed by a payment module that calls «getPaymentAmount()». What should define that method in Java?",["An interface Payable that both classes implement","An abstract class Payable that both classes extend","A static utility method that receives an Object","Make Employee extend Invoice to share the method"],0,"An interface is the right tool for a **capability shared by unrelated classes**. Both get it without forcing a fake is-a hierarchy, and Employee stays free to extend another class. An abstract class would spend each class's single inheritance slot."],
['e',"What is the main purpose of serializing an object?",["Turning it into bytes to store or send","Making its methods safe for many threads","Sorting its fields for faster lookups","Encrypting its fields before storage"],0,"Serialization converts an object's state into a byte stream (file, network, cache). Deserialization rebuilds it. It isn't encryption or thread-safety."],
['m',"Which statement about C++ constructors is correct?",["Defining any constructor removes the default one","A constructor's return type must be void","Constructors are inherited by derived classes","Destructors may be overloaded like constructors"],0,"Once you declare any constructor, the compiler no longer generates the default one, so «T t;» fails unless you write it. Constructors have no return type at all, aren't inherited (derived classes *call* them), and a class has exactly one destructor."]
]});
