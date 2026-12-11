NSCT.course({id:'db', name:'Database Systems', short:'DB', section:1,
intro:String.raw`"Data management and SQL" is one of the ten industry competencies the exam tags, so expect SQL to read (often AI-generated and subtly wrong), keys and normal forms to work out, transaction anomalies to name, and "which store fits this workload" decisions.`,
lessons:[
['Databases, DBMS and architecture', String.raw`
## File-based system vs the database approach
Before DBMSs, each department kept its own files. Problems: **redundancy** (the same data in many files), **inconsistency** (copies disagree), hard ad-hoc queries, no concurrency control, weak security, and programs tied to file formats.
A **DBMS** (Database Management System) stores data once, centrally, with a schema, and provides a query language, **concurrent access control**, recovery, security and integrity constraints.

## Three-schema (ANSI/SPARC) architecture
| Level | What it describes | Who sees it |
|---|---|---|
| External (views) | what each user/app sees | users, applications |
| Conceptual (logical) | all entities, attributes, relationships, constraints | DBA, designers |
| Internal (physical) | files, indexes, storage layout | DBMS |

## Data independence
- **Physical data independence**: change the internal level (move to SSD, add an index, change file organisation) **without** changing the conceptual schema or applications. Easier to achieve.
- **Logical data independence**: change the conceptual schema (add a column, split a table) **without** changing external views/apps. Harder.

## Database architectures
Centralised, client-server (two-tier: app talks to the DB; three-tier: client → application server → DB), distributed.
`],
['The relational model, keys and integrity', String.raw`
| Term | Meaning |
|---|---|
| Relation | a table |
| Tuple | a row |
| Attribute | a column |
| Domain | the set of allowed values for an attribute |
| Schema | the table's structure: «Student(id, name, cgpa)» |
| Instance | the rows in it at a given moment |
| Degree / cardinality | number of columns / number of rows |

A relation is a **set**: no duplicate tuples, and no inherent row order.

## Keys
| Key | Definition |
|---|---|
| Super key | any set of attributes that uniquely identifies a row |
| **Candidate key** | a **minimal** super key (remove any attribute and it stops being unique) |
| Primary key | the candidate key chosen; **unique and NOT NULL** |
| Alternate key | a candidate key not chosen as primary |
| Composite key | a key of 2+ attributes |
| **Foreign key** | attribute(s) referring to another table's primary key; **may be NULL** (unless declared NOT NULL) and may repeat |
| Surrogate key | an artificial ID (auto-increment), used when natural keys change or are long |

## Integrity constraints
- **Entity integrity**: a primary key is never NULL.
- **Referential integrity**: a foreign key value must match an existing primary key, or be NULL.
- **Domain constraints**: type, range, CHECK («CHECK (cgpa BETWEEN 0 AND 4)»).
- Referential actions on delete/update: «RESTRICT/NO ACTION» (block), «CASCADE» (delete children too), «SET NULL», «SET DEFAULT». CASCADE on financial records is dangerous: deleting a customer would silently erase invoices.
`],
['Entity-Relationship modelling', String.raw`
| ER concept | Notation (Chen) | Example |
|---|---|---|
| Entity set | rectangle | Student |
| Weak entity | double rectangle | Dependent (identified via Employee) |
| Attribute | oval | name |
| Key attribute | underlined oval | roll_no |
| Composite attribute | oval with sub-ovals | address → street, city |
| Multivalued attribute | double oval | phone_numbers |
| Derived attribute | dashed oval | age (from date of birth) |
| Relationship | diamond | Enrolls |

**Cardinality**: 1:1, 1:N, M:N. **Participation**: total (every entity must take part, double line) or partial.

## Mapping ER to tables
| ER element | Becomes |
|---|---|
| Strong entity | a table; key attribute → primary key |
| Weak entity | a table whose PK = owner's PK + its partial key, e.g. «Dependent(emp_id, name, age)» |
| 1:N relationship | a foreign key on the **N side** («Employee.dept_id») |
| 1:1 | a foreign key on either side (prefer the total-participation side) |
| **M:N relationship** | a **new table** with both foreign keys as a composite PK, plus relationship attributes: «Enrollment(student_id, course_id, grade)» |
| Multivalued attribute | a separate table: «StudentPhone(student_id, phone)» |
| Composite attribute | flatten into its parts |
| Derived attribute | usually not stored |
`],
['Relational algebra', String.raw`
The formal query language SQL is built on. Every operation takes relations and returns a relation (a **set**: duplicates removed).
| Operation | Symbol | SQL equivalent |
|---|---|---|
| Selection (rows) | σ_condition(R) | «WHERE» |
| Projection (columns) | π_columns(R) | «SELECT DISTINCT columns» |
| Cartesian product | R × S | «FROM R, S» (no join condition) |
| Join | R ⋈_cond S | «JOIN ... ON» |
| Natural join | R ⋈ S | join on equal-named columns, kept once |
| Union / Intersection / Difference | ∪ ∩ − | «UNION», «INTERSECT», «EXCEPT» (union-compatible relations only) |
| Rename | ρ | «AS» |
| **Division** | R ÷ S | "for **all**" queries, e.g. students who took **every** course |

- Note the name clash: **selection (σ) filters rows**, while SQL's «SELECT» clause does **projection**.
- R × S: rows multiply, columns add. 20 rows × 30 rows = 600 rows; 3 + 4 = 7 columns.
- Because π removes duplicates, «π_name(σ_city='Lahore'(Customer))» equals «SELECT DISTINCT name FROM Customer WHERE city = 'Lahore'».

## Join types (SQL)
| Join | Returns |
|---|---|
| INNER | only matching pairs |
| LEFT (OUTER) | all left rows; right columns NULL where there's no match |
| RIGHT | all right rows |
| FULL | all rows from both sides |
| SELF | a table joined to itself (employee → manager) |
| CROSS | the Cartesian product |
`],
['SQL', String.raw`
## DDL and DML
~~~
CREATE TABLE student (
  id INT PRIMARY KEY,
  name VARCHAR(60) NOT NULL,
  dept_id INT REFERENCES department(id),
  cgpa DECIMAL(3,2) CHECK (cgpa BETWEEN 0 AND 4)
);
INSERT INTO student VALUES (1, 'Ayesha', 10, 3.6);
UPDATE student SET cgpa = 3.7 WHERE id = 1;   -- forget WHERE and every row changes
DELETE FROM student WHERE id = 1;
~~~
DDL: CREATE, ALTER, DROP, TRUNCATE. DML: SELECT, INSERT, UPDATE, DELETE. DCL: GRANT, REVOKE. TCL: COMMIT, ROLLBACK.

## Logical order of evaluation (explains most SQL errors)
**FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT**
- WHERE filters **rows before grouping**, so it **can't use aggregates**. Filter groups with **HAVING**.
- Column aliases defined in SELECT aren't visible in WHERE (they are in ORDER BY).
- With GROUP BY, every SELECT column must be grouped or aggregated.
~~~
SELECT city, COUNT(*) AS n
FROM customer
WHERE active = 1             -- row filter
GROUP BY city
HAVING COUNT(*) > 100        -- group filter
ORDER BY n DESC;
~~~
## NULL: three-valued logic
- «NULL = NULL» is **unknown**, not true. Test with «IS NULL».
- «COUNT(*)» counts rows; «COUNT(col)», «SUM», «AVG», «MIN», «MAX» **ignore NULLs**. Values 100, NULL, 300, NULL → COUNT(*) = 4, COUNT(amount) = 2, AVG = 200.
- **NOT IN trap**: if the subquery returns any NULL, «x NOT IN (...)» is never true, so **no rows** come back. Use «NOT EXISTS».
- LEFT JOIN trap: a WHERE condition on the right table («WHERE o.status = 'PAID'») throws away the NULL-extended rows, turning it back into an inner join. Put the condition in «ON» instead.

## Subqueries
~~~
-- uncorrelated: runs once
SELECT name FROM emp WHERE salary > (SELECT AVG(salary) FROM emp);
-- correlated: re-evaluated for each outer row
SELECT e.name FROM emp e
WHERE e.salary > (SELECT AVG(salary) FROM emp WHERE dept = e.dept);
-- EXISTS
SELECT c.name FROM customer c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.cust_id = c.id);
~~~
Counting with joins: a LEFT JOIN produces one row per match, plus one row for each left row with no match. 5 customers, where one has 3 orders, one has 1 and three have none → 3 + 1 + 3 = **7** rows.
`],
['Functional dependencies and normalisation', String.raw`
A **functional dependency** X → Y means: rows that agree on X always agree on Y.

## Anomalies in a badly designed table
Take «Emp(emp_id, name, dept_id, dept_name, dept_phone)»:
- **Update anomaly**: changing a department's phone means updating many rows; miss one and the data is inconsistent.
- **Insertion anomaly**: you can't record a new department until it has an employee.
- **Deletion anomaly**: deleting the last employee also deletes the department's information.

## Attribute closure and keys
X⁺ = everything X determines. X is a superkey if X⁺ contains all attributes.
Example: R(A, B, C, D, E) with A→B, BC→D, D→E, E→A. **C** appears on no right-hand side, so it must be in every key. AC⁺ = {A, C, B, D, E} → key. Likewise BC, CD and CE are keys. **4 candidate keys**. Attributes that belong to some candidate key are **prime**.

## Normal forms
| NF | Rule | Violation looks like |
|---|---|---|
| **1NF** | atomic values, no repeating groups | «phones = '0300..., 0321...'» |
| **2NF** | 1NF + no **partial dependency** (non-prime attribute depends on *part* of a composite key) | key (student_id, course_id), but student_id → student_name |
| **3NF** | 2NF + no **transitive dependency** (non-prime → non-prime) | emp_id → dept_id → dept_name |
| **BCNF** | for every non-trivial X → Y, **X is a superkey** | Teacher → Course where Teacher isn't a key |

3NF allows X → Y with X not a superkey **if Y is prime**. BCNF doesn't. Example: «Teaches(student, course, teacher)», with each teacher teaching one course: keys {student, course} and {student, teacher}; teacher → course breaks BCNF, but course is prime, so the table is **3NF but not BCNF**.

## Decomposition
Fix violations by splitting: «Emp(emp_id, name, dept_id)» + «Dept(dept_id, dept_name, dept_phone)».
- **Lossless join** (required): rejoining gives back exactly the original. Guaranteed if the common attributes form a key of one of the parts.
- **Dependency preserving** (desirable): every FD can still be checked within one table. 3NF can always achieve both; BCNF sometimes loses dependency preservation.

Denormalisation (deliberately adding redundancy) is sometimes done for read performance in reporting systems.
`],
['Transactions, concurrency and recovery', String.raw`
A **transaction** is a unit of work that must be all-or-nothing, e.g. transfer Rs 500 = debit A + credit B.

## ACID
| Property | Meaning | Mechanism |
|---|---|---|
| **Atomicity** | all steps or none (a crash after the debit → undo it) | undo log, rollback |
| **Consistency** | moves the DB from one valid state to another (constraints hold) | constraints + correct code |
| **Isolation** | concurrent transactions don't see each other's partial work | locking, MVCC |
| **Durability** | once committed, it survives crashes and power loss | write-ahead log, redo |

## Concurrency anomalies
| Anomaly | What happens |
|---|---|
| **Lost update** | two transactions read 1000; one writes 1500, the other writes 800 → the +500 is lost |
| **Dirty read** | reading another transaction's **uncommitted** change, which is later rolled back |
| **Non-repeatable read** | reading the same **row** twice gives different values (someone updated it in between) |
| **Phantom read** | re-running the same **query** returns new/missing **rows** (someone inserted/deleted) |

## Isolation levels (SQL standard)
| Level | Dirty read | Non-repeatable | Phantom |
|---|---|---|---|
| READ UNCOMMITTED | possible | possible | possible |
| READ COMMITTED | prevented | possible | possible |
| REPEATABLE READ | prevented | prevented | possible |
| **SERIALIZABLE** | prevented | prevented | prevented |

## Concurrency control
- **Locks**: shared (S, for reading; many can hold one) and exclusive (X, for writing; only one).
- **Two-phase locking (2PL)**: a **growing** phase (only acquire) then a **shrinking** phase (only release). Guarantees **conflict-serializable** schedules, but **deadlocks can still happen**. Strict 2PL holds X locks until commit (avoids cascading rollbacks).
- Deadlock handling: wait-for graph detection + abort a victim, timeouts, or prevention (wait-die, wound-wait).
- Timestamp ordering and MVCC (readers see a snapshot) are lock-free alternatives.

## Backup and recovery
- **Write-ahead logging (WAL)**: the log record describing a change must reach stable storage **before** the changed data page is written. After a crash: **redo** committed transactions, **undo** uncommitted ones. **Checkpoints** limit how much of the log must be replayed.
- Backups: **full** (everything); **incremental** (changes since the *last backup of any type*); **differential** (changes since the *last full* backup).
  Restore after a Thursday failure with a Sunday full backup: incremental needs full + Mon + Tue + Wed; differential needs full + **Wednesday's only**.
`],
['Indexes and query performance', String.raw`
An **index** is a separate structure that maps key values → row locations, so a lookup avoids a full table scan.
| Type | Good for | Notes |
|---|---|---|
| **B+-tree** (default) | equality **and range** queries, ORDER BY | leaves linked in order; 3–4 levels for millions of rows |
| Hash | equality only | no ranges, no ordering |
| Clustered (primary) | table rows physically stored in index order | **only one per table** |
| Non-clustered (secondary) | extra lookup paths | many allowed |

## Composite index and the leftmost-prefix rule
An index on «(city, age)» is sorted by city, then by age within each city. It helps «WHERE city = 'Lahore'» and «WHERE city = 'Lahore' AND age > 30», but **not** «WHERE age > 30» alone (like a phone book sorted by surname can't find first names).

## Costs
Every INSERT/UPDATE/DELETE must also update **every index** on the table. Indexes use storage. On write-heavy tables with few reads, extra indexes hurt. Index columns that are filtered or joined on often and are selective (CNIC, email). An index on a low-selectivity column (gender) rarely helps.

## Index-defeating patterns
«WHERE UPPER(email) = ...» or «WHERE salary + 0 > ...» (a function applied to the column), «LIKE '%abc'» (leading wildcard), and implicit type conversions.
`],
['NoSQL and choosing a store', String.raw`
| Model | Stores | Good for | Examples of use |
|---|---|---|---|
| **Relational (SQL)** | tables, joins, ACID | money, orders, anything needing strong consistency and constraints | payments ledger, admissions records |
| Key-value | key → blob | caching, sessions, very fast lookups | login sessions, rate limits |
| Document | JSON-like documents | flexible, nested records read as a whole | product catalogue, user profiles |
| Wide-column | rows with many dynamic columns, partitioned | **massive write throughput**, time series | sensor or GPS pings, logs |
| Graph | nodes + edges | relationship-heavy queries | social networks, fraud rings, recommendations |

## CAP theorem
A distributed store facing a **network Partition** must choose between **Consistency** (every read sees the latest write) and **Availability** (every request gets a response). Partitions can't be ruled out in practice, so the real choice is C or A *during a partition*.
- Relational/ACID systems favour consistency. Many NoSQL systems favour availability with **BASE** semantics (Basically Available, Soft state, Eventually consistent).

## Decision pattern (exactly the exam's style)
"A wallet needs a **payments ledger** and also stores **live GPS pings** from 10,000 riders every second." → Ledger: relational, ACID (no money may be lost or double-counted). Pings: a high-write store (wide-column/time-series or key-value), where losing one ping is acceptable. One system rarely fits both.
`],
['Traps checklist', String.raw`
1. **Primary key**: unique + NOT NULL. A **foreign key** may be NULL and may repeat.
2. **Candidate key = minimal**. AB is not a candidate key if A alone is a key.
3. **2NF** is about *partial* dependencies (only possible with a composite key); **3NF** is about *transitive* ones; **BCNF**: every determinant is a superkey.
4. **WHERE vs HAVING**: aggregates go in HAVING.
5. **NULLs**: aggregates skip them, «= NULL» is never true, «NOT IN» with a NULL returns nothing.
6. **LEFT JOIN + WHERE on the right table** = an inner join.
7. **Row counts**: a × b for cross joins; one row per match for joins.
8. π removes duplicates (→ DISTINCT); σ is WHERE, not SELECT.
9. **Anomalies**: dirty = uncommitted; non-repeatable = same row changed; phantom = new rows appeared; lost update = an overwrite.
10. **2PL** guarantees serializability, not deadlock freedom.
11. **Differential vs incremental** backups.
12. **Composite indexes** follow the leftmost-prefix rule; indexes slow down writes.
13. **Ledger → ACID relational**, high-volume telemetry → NoSQL.
`]
],
qs:[
['e',"Which statement about relational keys is correct?",["A primary key value can never be NULL","A foreign key value can never be NULL","A table has exactly one candidate key","A candidate key may hold duplicate values"],0,"Entity integrity: primary keys are unique and NOT NULL. Foreign keys may be NULL (e.g. an employee not yet assigned a department). A table can have several candidate keys, and every candidate key is unique by definition."],
['m',"R(A, B, C, D) has the dependencies A → B, B → C, C → D. Which of these is a candidate key?",["A","AB","B","ABCD"],0,"A⁺ = {A, B, C, D}, so A alone determines everything and is minimal. AB and ABCD are super keys but not minimal. B⁺ = {B, C, D} is missing A."],
['h',"R(A, B, C, D, E) has A → B, BC → D, D → E, E → A. How many candidate keys does R have?",["4","1","2","5"],0,"C is on no right-hand side, so every key contains C, and C alone gives only {C}. AC⁺, BC⁺, CD⁺ and CE⁺ each reach all five attributes, and each is minimal: AC, BC, CD, CE."],
['m',"«Enrollment(StudentID, CourseID, StudentName, Grade)» has primary key (StudentID, CourseID), and StudentID → StudentName. What is the highest normal form it satisfies?",["1NF: StudentName depends on part of the key","2NF: no attribute depends transitively on the key","3NF: every attribute depends on the key","BCNF: every determinant is a key"],0,"StudentName depends on StudentID, only **part** of the composite key. That's a partial dependency, which violates 2NF. Fix by moving StudentName into a Student table."],
['m',"«Employee(EmpID, Name, DeptID, DeptName)» has key EmpID, and DeptID → DeptName. What is the right normalisation step?",["Split into Employee(EmpID, Name, DeptID) and Dept(DeptID, DeptName)","Make (EmpID, DeptID) a composite primary key so DeptName depends on all of it","Split into Employee(EmpID, Name) and Dept(DeptID, DeptName)","Move DeptName into a separate column-store table"],0,"EmpID → DeptID → DeptName is a transitive dependency (3NF violation). Move DeptName into its own table, but keep DeptID in Employee as a foreign key. The third option loses the link between employees and departments."],
['h',"«Teaches(Student, Course, Teacher)»: each teacher teaches exactly one course, and each student has one teacher per course. FDs: {Student, Course} → Teacher, Teacher → Course. What is the highest normal form?",["3NF but not BCNF","BCNF (and so also 3NF)","2NF but not 3NF","1NF only"],0,"Candidate keys: {Student, Course} and {Student, Teacher}. Teacher → Course has a non-superkey determinant, which violates BCNF. But Course is a prime attribute, so 3NF still holds. This is the textbook 3NF-but-not-BCNF case."],
['e',"A table stores each department's phone number in every employee row. When the phone changes, some rows get updated and others don't. What is this called?",["Update anomaly","Insertion anomaly","Deletion anomaly","Referential anomaly"],0,"Redundant copies that must all be changed together, and end up inconsistent when some are missed, is an **update anomaly**. Normalising the department into its own table removes it."],
['m',"An AI assistant wrote this query to list cities with more than 100 customers. What's wrong?",["Aggregates can't go in WHERE; use HAVING","GROUP BY must come before the WHERE clause","COUNT(*) must be changed to COUNT(city)","It runs fine but returns every city"],0,"WHERE filters individual rows *before* grouping, so the group count doesn't exist yet and the query is rejected. The fix: «GROUP BY city HAVING COUNT(*) > 100».",String.raw`
SELECT city, COUNT(*)
FROM customers
WHERE COUNT(*) > 100
GROUP BY city;`],
['m',"«Payments(amount)» holds the values 100, NULL, 300, NULL. What does this query return?",["4, 2, 200","4, 4, 100","2, 2, 200","4, 2, 100"],0,"COUNT(*) counts rows (4). COUNT(amount) skips NULLs (2). AVG skips NULLs too: (100 + 300) / 2 = 200. '100' is the trap of dividing by 4 rows.",String.raw`
SELECT COUNT(*), COUNT(amount), AVG(amount)
FROM Payments;`],
['h',"The intent is to list students with no fee record. The «fees» table contains one row whose «student_id» is NULL. What does the query return?",["No rows at all","Exactly the students with no fee record","Every student in the table","An error caused by the NULL"],0,"«id NOT IN (1, 2, NULL)» means «id <> 1 AND id <> 2 AND id <> NULL». The last comparison is UNKNOWN, so the whole condition is never TRUE and no rows qualify. Use «NOT EXISTS» instead.",String.raw`
SELECT name FROM students
WHERE id NOT IN (SELECT student_id FROM fees);`],
['m',"«Customers» has 5 rows. Customer 1 has 3 orders, customer 2 has 1 order, and the other three have none. How many rows does this return?",["7","4","5","15"],0,"Customer 1 matches 3 rows, customer 2 matches 1, and each of the 3 customers without orders still appears once with NULLs (LEFT JOIN): 3 + 1 + 3 = 7.",String.raw`
SELECT COUNT(*)
FROM Customers c
LEFT JOIN Orders o ON c.id = o.customer_id;`],
['h',"The goal is to list **all** customers, with their paid orders where they have any. What happens with this query?",["Customers without paid orders vanish; move the filter into ON","It lists all customers, because LEFT JOIN keeps them","A syntax error, because WHERE can't refer to the joined table o","Customers with no orders appear twice"],0,"For customers with no paid orders, «o.status» is NULL after the join, and «NULL = 'PAID'» isn't true, so WHERE discards them: in effect an inner join. Write «LEFT JOIN orders o ON c.id = o.cust_id AND o.status = 'PAID'».",String.raw`
SELECT c.name, o.id
FROM customers c
LEFT JOIN orders o ON c.id = o.cust_id
WHERE o.status = 'PAID';`],
['e',"R has 3 columns and 20 rows; S has 4 columns and 30 rows. What does R × S contain?",["600 rows and 7 columns","50 rows and 7 columns","600 rows and 12 columns","50 rows and 12 columns"],0,"The Cartesian product pairs every R row with every S row: 20 × 30 = 600. The columns are placed side by side: 3 + 4 = 7. Rows multiply; columns add."],
['m',"Which SQL is exactly equivalent to π_name(σ_city='Lahore'(Customer))?",["SELECT DISTINCT name FROM Customer WHERE city = 'Lahore'","SELECT name FROM Customer WHERE city = 'Lahore'","SELECT city FROM Customer WHERE name = 'Lahore'","SELECT * FROM Customer WHERE city = 'Lahore'"],0,"σ filters rows (WHERE), π keeps columns (the SELECT list). Relational algebra works on **sets**, so π removes duplicate names; SQL keeps duplicates unless you write DISTINCT. Without DISTINCT, two customers named Ali give two rows."],
['m',"Which relational algebra operation answers 'find the students who have taken **every** course offered'?",["Division","Natural join","Union","Set difference"],0,"Division R(student, course) ÷ S(course) returns the students paired with **all** courses in S. Joins and unions can't express 'for all' directly."],
['m',"Sales(region, amount) holds (N, 100), (N, 200), (S, 50), (S, 50), (S, 400), (E, 30). Which regions does the query return?",["N and S","S only","N, S and E","N only"],0,"N: sum 300, count 2 → passes. S: sum 500, count 3 → passes. E: sum 30, count 1 → fails both. Result: N and S.",String.raw`
SELECT region FROM Sales
GROUP BY region
HAVING SUM(amount) > 250 AND COUNT(*) > 1;`],
['m',"What does this query return?",["Employees paid above their own department's average","Employees paid above the company-wide average","Departments whose average is above the company's","An error: e can't be seen inside the subquery"],0,"It's a **correlated** subquery: for each outer employee e, the inner query averages only the rows with the same «dept» as e. Correlated subqueries are allowed to refer to the outer alias.",String.raw`
SELECT e.name FROM emp e
WHERE e.salary > (SELECT AVG(salary)
                  FROM emp
                  WHERE dept = e.dept);`],
['e',"A bank confirms a transfer, and a second later the server loses power. After the restart, the transfer is still there. Which ACID property is this?",["Durability","Atomicity","Consistency","Isolation"],0,"Durability: committed changes survive failures, usually because the commit is in the write-ahead log on stable storage. Atomicity is about all-or-nothing *before* commit."],
['m',"Two tellers both read a balance of Rs 1,000 at the same time. One deposits 500 and writes 1,500; the other withdraws 200 and writes 800. The final balance is 800. Which problem is this?",["Lost update","Dirty read","Phantom read","Non-repeatable read"],0,"The second write overwrote the first without seeing it, so the deposit is lost. Neither teller read uncommitted data (dirty read), and no new rows appeared (phantom)."],
['h',"A report sums all account balances twice inside one transaction and gets different totals, because another transaction **inserted new accounts** in between. What is the anomaly, and which isolation level prevents it?",["Phantom read; SERIALIZABLE","Dirty read; READ COMMITTED","Non-repeatable read; READ COMMITTED","Lost update; READ UNCOMMITTED"],0,"New *rows* appearing in a repeated query is a **phantom**. REPEATABLE READ only locks the rows already read, so it doesn't stop inserts in the standard; SERIALIZABLE does. A non-repeatable read is an existing row whose value changed."],
['m',"Which statement about two-phase locking (2PL) is correct?",["Schedules are conflict-serializable, but deadlock is possible","Deadlock is prevented, but schedules may not be serializable","A transaction may acquire new locks after its first unlock is done","Read-only transactions need no locks to be safe under it"],0,"2PL (growing phase, then shrinking phase) guarantees conflict serializability. Two transactions can still each wait for a lock the other holds, so deadlock detection or prevention is still needed. Locking after the first unlock breaks the protocol."],
['m',"What does write-ahead logging (WAL) require?",["The log record reaches disk before the data page","The data page reaches disk before its log record","Every write is mirrored to a second database server","Transactions are logged only after they commit"],0,"If the data page were written first and the system crashed before the log record was written, recovery couldn't undo or redo that change. Logging first makes undo and redo always possible."],
['h',"A database gets a full backup every Sunday and a **differential** backup every night. The disk fails on Thursday morning. What's needed to restore to Wednesday night?",["Sunday's full backup + Wednesday's differential","Sunday's full + Mon, Tue and Wed differentials","Wednesday's differential backup on its own","Sunday's full backup on its own"],0,"A differential contains everything changed since the last **full** backup, so Wednesday's alone covers Monday to Wednesday. With **incremental** backups you'd need every one since Sunday. A differential without its full base is useless."],
['m',"«SELECT * FROM citizens WHERE cnic = '35202-...'» takes 9 seconds on a 50-million-row table. What's the most effective fix?",["Create an index on the cnic column","Normalise the table into 3NF","Change the query to SELECT DISTINCT","Add a CHECK constraint on cnic"],0,"Without an index, every lookup scans 50 million rows. A B-tree index on cnic turns it into ~3–4 page reads. Normalisation and constraints don't change how the row is found."],
['m',"A table receives 5,000 inserts per second and is almost never queried. The team adds 8 indexes 'to be safe'. What is the likely effect?",["Inserts slow down, as every index must be updated","Reads slow down because the optimiser gets confused","No effect; indexes only matter for SELECT queries","Storage shrinks, since indexes compress the data"],0,"Each insert must also update all 8 index structures, multiplying the write cost and using extra storage, all for queries that rarely happen."],
['h',"A table has a composite B-tree index on (city, age). Which query can use the index efficiently?",["WHERE city = 'Lahore' AND age > 30","WHERE age > 30","WHERE age = 25 OR city = 'Multan'","ORDER BY age"],0,"The index is sorted by city first, then age within each city (the leftmost-prefix rule). A condition on city, optionally narrowed by age, uses it. Searching by age alone means scanning every city's section, like finding first names in a phone book sorted by surname."],
['h',"A ride-hailing wallet must store (1) a payments ledger and (2) live GPS pings from 10,000 riders every second. Which design is best?",["ACID relational DB for the ledger; high-write NoSQL for pings","Document DB for both; schema flexibility matters most","One relational DB for both, with one table per workload for simplicity","Graph DB for the ledger; relational DB for the pings"],0,"Money needs transactions, constraints and strong consistency, which a relational DB provides. Pings are a huge append-only stream where losing one is harmless, which fits a wide-column or time-series store. One relational DB would choke on the ping volume."],
['m',"According to the CAP theorem, what must a distributed database choose between when a network partition happens?",["Consistency or availability","Consistency or durability","Availability or partition tolerance","Latency or throughput"],0,"During a partition, a node either refuses or delays requests to stay consistent, or answers with possibly stale data to stay available. Partition tolerance isn't optional in a real network, and durability isn't part of CAP."],
['e',"The DBA moves a table to faster SSD storage and adds an index. No application query or view needs to change. Which property does this show?",["Physical data independence","Logical data independence","Referential integrity enforcement","View serialisability"],0,"Changes at the internal (storage) level that don't affect the conceptual schema or applications are **physical** data independence. Logical independence would be changing the conceptual schema without affecting views."],
['e',"What is the main advantage of a DBMS over each department keeping its own data files?",["Less redundancy and controlled concurrent access","Data no longer needs any defined structure","Applications read raw files faster directly","Files cannot store numeric data reliably"],0,"A central DBMS removes duplicated, inconsistent copies, and adds concurrency control, recovery, security and constraints. The structure (schema) is still required."],
['m',"In an ER model, Student and Course have a many-to-many 'Enrolls' relationship with the attribute 'grade'. How is it mapped to tables?",["A new table with both keys as composite PK, plus grade","A course_id and a grade column added to Student","A student_id foreign key added to the Course table","Student and Course merged into a single table"],0,"An M:N relationship can't be stored as a single foreign key on either side. It becomes its own table: Enrollment(student_id, course_id, grade), with a composite primary key. Grade describes the pairing, so it lives there."],
['m',"'Dependent' (name, age) has no key of its own; a dependent is identified only together with the employee it belongs to. How is it modelled and keyed?",["Weak entity; PK = (emp_id, name)","Strong entity; PK = name","Multivalued attribute of Employee","Weak entity; PK = name only"],0,"An entity that depends on an owner for identification is a **weak entity**. Its table's key combines the owner's key with its partial key (name). Name alone isn't unique, since two employees can each have a dependent called Ali."],
['h',"An AI assistant suggests «ON DELETE CASCADE» on the foreign key from invoices to customers in an accounting system. What's the main concern?",["Deleting a customer silently erases legal invoices","Invoices become orphans with dangling customer IDs","Inserting new invoices starts failing","CASCADE only works on primary keys, so it errors"],0,"CASCADE deletes the child rows automatically, and financial records must normally be kept. RESTRICT (block the delete) or a soft delete (an «is_active» flag) is safer. CASCADE prevents orphans rather than creating them."],
['m',"A report needs, for every employee, the name of their manager. Managers are also stored in the «employee» table («manager_id» references «id»). Which join is required?",["A self-join of employee with itself","A cross join with a manager table","A natural join on the id column","A right join to the department table"],0,"The relationship is within one table, so you join employee to itself with two aliases: «FROM employee e LEFT JOIN employee m ON e.manager_id = m.id». A natural join on id would match each employee with itself."]
]});
