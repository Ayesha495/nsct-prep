NSCT.course({id:'os', name:'Operating Systems', short:'OS', section:1,
intro:String.raw`"Concurrency and synchronisation" is one of the ten industry competencies, so expect race conditions, semaphores and deadlock in code form. The rest is mostly calculation: scheduling charts, page tables, page replacement, disk head movement. Draw a Gantt chart or a frame table for every such question.`,
lessons:[
['OS basics and system calls', String.raw`
An **operating system** manages hardware and provides services to programs: process management, memory management, file systems, I/O, protection and security.

## Kernel mode vs user mode
The CPU has a mode bit. **User mode** can't execute privileged instructions (direct I/O, changing page tables, disabling interrupts). To get a service, a program makes a **system call**, which **traps** into the kernel (kernel mode), runs the service, and returns.
- Needs a system call: reading a file, creating a process, allocating pages, sending on a socket.
- Doesn't: arithmetic, calling your own functions, accessing your own variables.
- Library calls like «printf» are user-mode code that eventually calls «write()».
- System call categories: process control («fork», «exec», «exit», «wait»), file management («open», «read», «write», «close»), device management, information maintenance, communication.

## Interrupts
Hardware signals (timer, disk done, keyboard) that make the CPU jump to an **interrupt handler**. The **timer interrupt** lets the OS take the CPU back, which is the basis of preemptive scheduling.

## OS structures
| Structure | Idea | Trade-off |
|---|---|---|
| Monolithic | the whole OS in one kernel address space | fast; one buggy driver can crash everything |
| Layered | each layer uses only the layer below | clean, but slow and hard to design |
| **Microkernel** | minimal kernel (IPC, scheduling, basic memory); drivers and file systems in **user space** | more reliable and secure; **message-passing overhead** |
| Modular | core kernel + loadable modules | flexible (common in practice) |
`],
['Processes', String.raw`
A **process** is a program in execution: code, data, heap, stack, plus its CPU state. The OS tracks each one in a **Process Control Block (PCB)**: PID, state, program counter, registers, scheduling info, memory info, open files.

## Process states
~~~
 new → ready ⇄ running → terminated
          ↑        ↓
          └─ waiting ←┘   (I/O or event wait)
~~~
| Transition | Cause |
|---|---|
| ready → running | the scheduler dispatches it |
| running → ready | **time quantum expires** (timer interrupt) or preemption by a higher priority |
| running → waiting | requests I/O, waits for an event or lock |
| waiting → ready | the I/O completes (it does **not** go straight to running) |
| running → terminated | calls «exit()» |

**Context switch**: save the current process's state into its PCB and load another's. It's pure overhead, so a tiny time quantum wastes CPU.

## fork()
«fork()» creates a child that is a copy of the parent. It returns **0 in the child**, and the **child's PID in the parent** (−1 on error). Both continue from the next statement.
- n sequential «fork()» calls → **2^n** processes.
~~~
if (fork() == 0) { fork(); printf("A"); }   // child: forks again → 2 processes print A
else { printf("B"); }                         // parent prints B
~~~
Output: two A's and one B (in some order).
- «exec()» replaces the process's program; «wait()» makes the parent wait for a child. A child that has exited but hasn't been waited for is a **zombie**; a child whose parent died is an **orphan** (adopted by init).
`],
['Threads and inter-process communication', String.raw`
A **thread** is a unit of execution inside a process. Threads of one process **share** code, global data, the heap and open files. Each thread has its **own stack, registers and program counter**.
Benefits: responsiveness, cheap creation and switching, resource sharing, use of multiple cores.

## User vs kernel threads, and the multithreading models
| Model | Mapping | Consequence |
|---|---|---|
| Many-to-one | many user threads → 1 kernel thread | a **blocking system call blocks every thread**; no true parallelism |
| One-to-one | each user thread → its own kernel thread | real parallelism; thread count limited by kernel overhead (Linux, Windows) |
| Many-to-many | m user threads → n kernel threads | flexible |

Threading issues: what «fork()» copies in a multithreaded process, signal delivery, thread cancellation, thread pools (reuse threads instead of creating one per request), thread-local storage.

## Inter-process communication (IPC)
| Method | How |
|---|---|
| **Shared memory** | processes map the same region; fastest; *you* must synchronise |
| **Message passing** | «send»/«receive» through the kernel; easier, slower; good across machines |
| Pipes | a one-way byte stream (parent→child); named pipes (FIFOs) between unrelated processes |
| Sockets | communication over the network |
| Signals | asynchronous notifications |

## Multiple-processor and thread scheduling
- **Processor affinity**: keep a process on the same CPU (its cache is warm there).
- **Load balancing**: push or pull migration between per-CPU run queues.
- On one-to-one systems, the kernel schedules threads, not processes.
`],
['CPU scheduling', String.raw`
Goals: high CPU utilisation and throughput; low **turnaround** (completion − arrival), **waiting** (turnaround − burst) and **response** time.

| Algorithm | Rule | Preemptive? | Notes |
|---|---|---|---|
| FCFS | by arrival | no | **convoy effect**: short jobs wait behind a long one |
| SJF | shortest burst next | no | optimal average waiting time among non-preemptive schedules; needs burst prediction |
| **SRTF** | shortest *remaining* time | yes | optimal average waiting time overall; long jobs can starve |
| Priority | highest priority next | either | **starvation** → fix with **aging** |
| Round Robin | each gets a time quantum q, in turn | yes | huge q → **FCFS**; tiny q → too many context switches |
| Multilevel (feedback) queue | separate queues per class; jobs move between them | yes | general purpose |

## Worked example (do this by hand)
| Process | Arrival | Burst |
|---|---|---|
| P1 | 0 | 8 |
| P2 | 1 | 4 |
| P3 | 2 | 9 |
| P4 | 3 | 5 |

- **FCFS**: P1 0–8, P2 8–12, P3 12–21, P4 21–26. Waiting 0, 7, 10, 18 → average **8.75**.
- **SJF (non-preemptive)**: P1 0–8, then P2 8–12, P4 12–17, P3 17–26. Waiting 0, 7, 15, 9 → average **7.75**.
- **SRTF**: P1 0–1, P2 1–5, P4 5–10, P1 10–17, P3 17–26. Waiting P1 = 17−0−8 = 9, P2 = 0, P3 = 15, P4 = 2 → average **6.5**.

Round Robin, q = 4, P1 = 24, P2 = 3, P3 = 3, all arriving at 0: P1 0–4, P2 4–7, P3 7–10, P1 10–30. P3 completes at **10**. Waiting times 6, 4, 7 → average 5.67 (FCFS in that order gives 17).
`],
['Synchronisation', String.raw`
## Race conditions
«counter++» is really three steps: load, add, store. Two threads can both load 5 and both store 6, losing an increment. Two threads each doing 1,000,000 unsynchronised increments usually end **below** 2,000,000. The code between entering and leaving shared data is the **critical section**.

## Requirements for a critical-section solution
1. **Mutual exclusion**: at most one process inside at a time.
2. **Progress**: if nobody is inside, one of the processes that wants to enter gets to decide soon; those not trying can't block it.
3. **Bounded waiting**: there's a limit on how many times others can enter before a waiting process gets in (no starvation).

Peterson's solution satisfies all three for 2 processes (on hardware without instruction reordering). Hardware support: atomic **test-and-set** and **compare-and-swap**, used to build spinlocks.

## Mutex locks and semaphores
- **Mutex**: «lock()»/«unlock()», with an owner.
- **Semaphore** S: an integer with atomic «wait(S)» (also called P/down: decrement; block if the value would go below 0) and «signal(S)» (V/up: increment; wake a waiter).
  - **Binary** (0/1) is like a mutex. **Counting** (initialised to N) allows N concurrent users, e.g. N database connections.
  - Initialised to 3, five «wait()» calls → 3 proceed, **2 block**.

## Bounded buffer (producer-consumer)
~~~
semaphore mutex = 1, empty = N, full = 0;
producer: wait(empty); wait(mutex); add item;    signal(mutex); signal(full);
consumer: wait(full);  wait(mutex); remove item; signal(mutex); signal(empty);
~~~
**Order matters**: if the consumer does «wait(mutex)» *before* «wait(full)» on an empty buffer, it sleeps **holding the mutex**, the producer can never get in → **deadlock**.

Other classic problems: **readers-writers** (many readers or one writer; risk of writer starvation), **dining philosophers** (circular waiting for forks; fix with an ordering, or allow at most 4 at the table).

**Monitors** (Java «synchronized», condition variables with «wait»/«notify») package the lock with the data.
`],
['Deadlocks', String.raw`
A set of processes is deadlocked when each waits for a resource held by another in the set.

## Four necessary conditions (all must hold)
1. **Mutual exclusion**: the resource can't be shared.
2. **Hold and wait**: a process holds one resource while waiting for another.
3. **No preemption**: resources can't be forcibly taken away.
4. **Circular wait**: P1 waits for P2, which waits for ... Pn, which waits for P1.

(Starvation is a different problem: someone waits forever while others progress.)

## Handling
| Strategy | How |
|---|---|
| **Prevention** | break a condition. The most practical: **impose a global lock order** (always lock the lower account ID first), which breaks circular wait. Or request all resources at once (breaks hold-and-wait). |
| **Avoidance** | grant a request only if the system stays in a **safe state**: the **Banker's algorithm** |
| Detection + recovery | allow deadlocks; detect cycles in a wait-for graph; abort or preempt a victim |
| Ignore | the "ostrich algorithm" (common in desktop OSes) |

In a resource-allocation graph with **single-instance** resources, a cycle **means** deadlock. With multiple instances, a cycle is necessary but **not sufficient**.

## Banker's algorithm (one resource type, worked)
Total 12 units. Need = Max − Allocated.
| | Max | Allocated | Need |
|---|---|---|---|
| P0 | 10 | 5 | 5 |
| P1 | 4 | 2 | 2 |
| P2 | 9 | 2 | 7 |
Available = 12 − 9 = 3. P1 (needs 2 ≤ 3) can finish → returns 2, available 5 → P0 (5 ≤ 5) → available 10 → P2. **Safe sequence: P1, P0, P2.**
If P2 now asks for 1 more unit: Available 2, P2's need becomes 6. P1 finishes → 4; neither P0 (5) nor P2 (6) can finish → **unsafe → deny** the request (even though a unit is free).
`],
['Memory management', String.raw`
## Contiguous allocation
Each process gets one block. Placement strategies for a request among free holes:
- **First fit**: the first hole that's big enough (fast).
- **Best fit**: the smallest hole that's big enough (leaves tiny leftovers).
- **Worst fit**: the largest hole.

Worked example: holes 100, 500, 200, 300, 600 KB; requests 212, 417, 112, 426 KB.
- First fit: 212→500, 417→600, 112→288 (left over from 500), **426 fails**.
- Best fit: 212→300, 417→500, 112→200, 426→600: **all fit**.
- Worst fit: 212→600, 417→500, 112→388, **426 fails**.

**External fragmentation**: enough total free memory exists, but not in one contiguous piece (fix: compaction, or paging). **Internal fragmentation**: wasted space *inside* an allocated block (the last page of a process is partly empty).

## Paging
Physical memory is split into **frames**, logical memory into **pages** of the same size. The page table maps page → frame. No external fragmentation; some internal fragmentation.
- Logical address = (page number p, offset d). With page size 2^k, the offset is the low k bits.
- Example: 4 KB pages (4096), logical address 20,500 → p = 20500 / 4096 = **5**, d = 20500 − 20480 = **20**. If page 5 → frame 3: physical = 3 × 4096 + 20 = **12,308**.
- 32-bit addresses with 4 KB pages: 12 offset bits and 20 page bits → **2^20 page table entries** (×4 bytes = 4 MB per process, which is why multi-level page tables exist).

## TLB (Translation Lookaside Buffer)
A small, fast cache of page-table entries. Effective access time:
EAT = h × (TLB + mem) + (1 − h) × (TLB + 2 × mem).
TLB 20 ns, memory 100 ns, hit ratio 80% → 0.8 × 120 + 0.2 × 220 = **140 ns**.

## Segmentation
Memory split into variable-size logical units (code, stack, heap) addressed as (segment, offset), checked against the segment's limit. Matches the programmer's view; suffers external fragmentation. Some systems page their segments.

## Swapping
Moving whole processes between memory and a disk **swap space**.
`],
['Virtual memory', String.raw`
Virtual memory lets a process use more memory than is physically present; only the pages in use need to be in RAM.

## Demand paging
Load a page only when first accessed. Accessing a non-resident page → **page fault** → the OS finds a frame (evicting a page if needed), reads the page from disk, updates the page table, and restarts the instruction. Page faults are extremely expensive (milliseconds vs nanoseconds).

## Page replacement (3 frames, reference string 7, 0, 1, 2, 0, 3, 0, 4)
| Algorithm | Evicts | Faults here |
|---|---|---|
| FIFO | the page loaded longest ago | **7** |
| **LRU** | the page **least recently used** | **6** |
| OPT (Belady's optimal) | the page not needed for the longest time in the future | the minimum possible; not implementable, used as a benchmark |

**Belady's anomaly**: with **FIFO**, adding more frames can *increase* faults. LRU and OPT ("stack algorithms") never show it.

## Thrashing
Too many processes for the available frames → constant page faults → CPU utilisation collapses while the disk is saturated. A naive scheduler sees the low CPU use and admits *more* processes, making it worse. Fix: **reduce the degree of multiprogramming** (suspend processes), or give each process its **working set** (the pages it's actively using), or use page-fault-frequency control.

## Memory-mapped files
Map a file into the address space; reads and writes become memory accesses, and page faults load the file data on demand.
`],
['File systems, disks and protection', String.raw`
## Files and directories
A file has attributes (name, type, size, permissions, timestamps) and supports create, open, read, write, seek, close, delete. Directory structures: single-level, two-level, **tree** (hierarchical), acyclic graph (shared links), general graph. Directories are implemented as linear lists or hash tables.

## Allocation methods
| Method | Random access | Fragmentation | Notes |
|---|---|---|---|
| Contiguous | fast | **external** | hard to grow files |
| Linked | **slow** (follow pointers) | none | a broken pointer loses the rest; FAT keeps the links in a table |
| **Indexed** | fast | none external | an index block holds the block addresses (Unix inodes: direct + indirect pointers) |

## Free-space management
- **Bitmap**: 1 bit per block. 1 TB disk, 4 KB blocks → 10^12 / 4096 ≈ 2.4 × 10^8 bits ≈ **30 MB**.
- Linked free list, grouping, counting.

## Disk scheduling (head at 53; queue 98, 183, 37, 122, 14, 124, 65, 67)
| Algorithm | Rule | Total movement |
|---|---|---|
| FCFS | in order | 640 |
| **SSTF** | nearest request next (can starve far requests) | **236** |
| SCAN (elevator) | sweep to one end of the disk, then reverse | 236 when moving toward 0 first |
| C-SCAN | sweep one way, jump back, sweep again (more uniform wait) | — |
| LOOK / C-LOOK | like SCAN/C-SCAN but turn at the last request | 208 for LOOK toward 0 |
SSTF trace: 53→65→67→37→14→98→122→124→183 = 12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = 236.

## Swap-space management
A dedicated disk area (partition or file) for paged-out pages.

## Protection and security
- **Protection** = internal access control: the access matrix (domains × objects), ACLs, capabilities, the principle of least privilege, rings.
- **Security** = defending against external threats: authentication, malware, buffer overflows, privilege escalation.

## Virtual machines
- **Type 1 hypervisor** (bare metal): runs directly on the hardware (servers, cloud).
- **Type 2** (hosted): runs as an application on a host OS (a developer's laptop).
- **Containers** share the host kernel: lighter and faster to start, weaker isolation than VMs.
`],
['Traps checklist', String.raw`
1. **fork()**: n calls → 2^n processes; returns 0 in the child.
2. **waiting → ready**, never straight to running.
3. **Threads share** the heap and globals, **not** stacks.
4. **Waiting time** = turnaround − burst = completion − arrival − burst.
5. **SJF vs SRTF**: preemption changes the answer. RR with a huge quantum = FCFS.
6. «counter++» isn't atomic.
7. **Semaphore order**: «wait(full)» before «wait(mutex)».
8. **Bounded waiting vs progress**: starvation of one process = bounded waiting fails.
9. A **cycle** in the RAG = deadlock only with single-instance resources.
10. **Banker's**: free units don't make a request safe; check for a full safe sequence.
11. **Address translation**: page = address ÷ page size, offset = remainder; physical = frame × size + offset.
12. **EAT**: a miss costs TLB + 2 memory accesses.
13. **Belady's anomaly** = FIFO only.
14. **Thrashing**: the fix is fewer processes, not more.
15. **Paging** → internal fragmentation; **contiguous/segmentation** → external.
`]
],
qs:[
['e',"Which operation requires the process to switch into kernel mode through a system call?",["Reading bytes from a file","Adding two integers held in registers","Calling a function defined in the program","Comparing two local variables"],0,"File I/O touches hardware and shared OS state, so it needs a privileged service (read()). Arithmetic, local variables and your own function calls all run in user mode."],
['m',"How many times is X printed?",["8","3","6","4"],0,"Each fork doubles the number of processes: 1 → 2 → 4 → 8, and every process runs the printf. '3' counts the fork calls instead of the processes.",String.raw`
int main() {
    fork();
    fork();
    fork();
    printf("X");
}`],
['h',"What does this program print (in some order)?",["Two A's and one B","One A and one B","Two A's and two B's","Four A's and one B"],0,"The first fork returns non-zero in the parent, which prints B. The child (fork() == 0) forks again, and both it and its new child print A. Total: A, A, B.",String.raw`
int main() {
    if (fork() == 0) {
        fork();
        printf("A");
    } else {
        printf("B");
    }
}`],
['e',"A process has requested data from the disk and can't continue until it arrives. Which state is it in?",["Waiting (blocked)","Ready","Running","Terminated"],0,"A process waiting for an event such as I/O completion is in the waiting/blocked state. When the I/O finishes it moves to **ready**, not straight to running."],
['m',"Under preemptive round-robin scheduling, what moves a process from **running** to **ready**?",["Its time quantum expires","It requests disk I/O","Its pending I/O completes","It calls exit()"],0,"The timer interrupt preempts the process and puts it back in the ready queue. Requesting I/O sends it to *waiting*; I/O completion moves a *waiting* process to ready; exit() terminates it."],
['e',"What do two threads of the same process NOT share?",["Their stacks and registers","Global variables","The heap","Open file descriptors"],0,"Each thread needs its own stack (its own call chain and locals) and register set, including the program counter. Code, globals, the heap and open files are shared."],
['m',"A runtime maps many user-level threads onto a single kernel thread (many-to-one). Which statement is true?",["One thread's blocking system call blocks all of them","The threads run in parallel on a multicore CPU","Each user thread needs its own kernel thread","The kernel schedules each user thread separately"],0,"The kernel sees only one schedulable entity, so a blocking call blocks the whole process, and there's no real parallelism. One-to-one is the model where each user thread gets its own kernel thread."],
['e',"P1 (burst 24), P2 (3) and P3 (3) all arrive at time 0 and are served FCFS in that order. What is the average waiting time?",["17","3","10","27"],0,"Waits: P1 = 0, P2 = 24, P3 = 27 → 51/3 = 17. Running them in the order P2, P3, P1 would give 3. That's the convoy effect."],
['h',"Arrival/burst: P1 0/8, P2 1/4, P3 2/9, P4 3/5. What is the average waiting time under **SRTF** (preemptive shortest remaining time first)?",["6.5","7.75","8.75","5.5"],0,"Gantt: P1 0–1, P2 1–5, P4 5–10, P1 10–17, P3 17–26. Waiting = completion − arrival − burst: P1 9, P2 0, P3 15, P4 2 → 26/4 = 6.5. Non-preemptive SJF gives 7.75 and FCFS gives 8.75."],
['m',"Round robin with quantum 4. P1 (burst 24), P2 (3) and P3 (3) arrive at time 0 in that order. When does P3 finish?",["10","7","12","30"],0,"P1 runs 0–4, P2 runs 4–7 (it needs only 3), P3 runs 7–10 and is done. '12' assumes every turn uses the full quantum even when the burst is shorter."],
['e',"If a round-robin time quantum is made larger than every process's CPU burst, RR behaves like:",["FCFS","SJF","Priority scheduling","SRTF"],0,"Every process finishes within its first quantum, in queue order, so nothing is ever preempted. That's first-come, first-served."],
['m',"Under priority scheduling, low-priority batch jobs never get the CPU on a busy server. What is the standard fix?",["Aging: raise a job's priority while it waits","A shorter time quantum for low-priority jobs","Swapping high-priority processes out to disk","Running the lowest priority first each cycle"],0,"This is starvation. **Aging** gradually increases the priority of waiting processes, so every job eventually runs. Inverting priorities would just starve the important jobs instead."],
['m',"Two threads each run «counter++» 1,000,000 times on a shared int with no locking. What is the final value?",["Possibly less than 2,000,000","Always exactly 2,000,000","Always exactly 1,000,000","The code will not compile"],0,"«counter++» is load, add, store. When the threads interleave, both can load the same value and one increment overwrites the other (a race condition). The result varies from run to run and is usually below 2,000,000."],
['h',"A locking scheme lets only one process into the critical section, but a particular process can be passed over forever while others keep entering. Which requirement does it violate?",["Bounded waiting","Mutual exclusion","Progress","Atomicity"],0,"Mutual exclusion holds (one at a time) and progress holds (someone always gets in). Unlimited overtaking of one waiter breaks **bounded waiting**, the no-starvation guarantee."],
['e',"A counting semaphore starts at 3. Five processes call wait() and no process calls signal(). How many processes are blocked?",["2","3","5","0"],0,"The first three wait() calls succeed (3 → 0). The fourth and fifth block. In the implementation that lets the value go negative, it is now −2, which also shows that 2 are waiting."],
['h',"An AI tool generated this bounded-buffer consumer. What happens when it runs while the buffer is empty?",["Deadlock: it sleeps on full while holding mutex","Overflow: the producer ignores the empty count","Busy waiting burns CPU inside the consumer","Lost items: two consumers read one slot"],0,"The consumer takes the mutex, then blocks on «full» (which is 0). The producer needs the mutex to add an item, so it can never signal «full»: deadlock. Correct order: wait(full) first, then wait(mutex).",String.raw`
// semaphores: mutex = 1, full = 0, empty = N
void consumer() {
    while (true) {
        wait(mutex);
        wait(full);
        item = remove_item();
        signal(mutex);
        signal(empty);
    }
}`],
['e',"Which of these is NOT one of the four necessary conditions for deadlock?",["Starvation","Hold and wait","Circular wait","No preemption"],0,"The four conditions are mutual exclusion, hold and wait, no preemption and circular wait. Starvation is a separate problem, where one process waits indefinitely while others make progress."],
['m',"A banking service makes every transfer lock the two accounts in ascending account-ID order. Which deadlock condition does this break?",["Circular wait","Mutual exclusion","Hold and wait","No preemption"],0,"With one global lock order, a cycle of waits is impossible: nobody can hold a higher ID while waiting for a lower one. Each thread still holds one lock while waiting for the next, so hold and wait remains."],
['h',"One resource type, 12 units in total. Max/Allocated: P0 10/5, P1 4/2, P2 9/2. Is the state safe?",["Safe, via the sequence P1, P0, P2","Safe, via the sequence P0, P1, P2","Unsafe: no process can finish","Safe, via the sequence P2, P1, P0"],0,"Available = 12 − 9 = 3. Needs: P0 5, P1 2, P2 7. Only P1 fits → it releases its 2, available 5 → P0 (5) → available 10 → P2 (7). P0 can't go first: it needs 5 and only 3 are free."],
['h',"Same state (Available 3; P0 10/5, P1 4/2, P2 9/2). P2 now requests 1 more unit. What should the Banker's algorithm do?",["Deny it: the resulting state is unsafe","Grant it: a unit is free right now","Grant it: P1, P0, P2 is still safe","Deny it: P2 would exceed its maximum"],0,"Pretend to grant it: available 2, P2's need 6. P1 (2) finishes → 4. Now P0 needs 5 and P2 needs 6 → stuck. Unsafe, so deny. P2 stays within its maximum (3 ≤ 9)."],
['m',"Pages are 4 KB (4096 bytes). Logical address 20,500 is on a page that the page table maps to frame 3. What is the physical address?",["12,308","12,288","20,500","16,404"],0,"Page = 20500 ÷ 4096 = 5, offset = 20500 − 20480 = 20. Physical = frame × size + offset = 3 × 4096 + 20 = 12,308. 12,288 drops the offset; 16,404 uses frame 4."],
['m',"A system has 32-bit logical addresses and 4 KB pages. How many entries does a single-level page table have?",["2^20","2^12","2^32","2^10"],0,"4 KB = 2^12, so 12 bits are offset and 32 − 12 = 20 bits are page number → 2^20 (about a million) entries. 2^12 is the number of offsets within a page."],
['h',"TLB lookup takes 20 ns, a memory access 100 ns, and the TLB hit ratio is 80%. What is the effective memory access time?",["140 ns","120 ns","136 ns","160 ns"],0,"Hit: 20 + 100 = 120. Miss: 20 + 100 (page table) + 100 (data) = 220. EAT = 0.8 × 120 + 0.2 × 220 = 96 + 44 = 140 ns. 120 ignores the TLB's own lookup time."],
['h',"With 3 frames, all initially empty, how many page faults does **LRU** give for the reference string 7, 0, 1, 2, 0, 3, 0, 4?",["6","7","5","8"],0,"Faults on 7, 0, 1. Then 2 evicts 7. 0 is a hit. 3 evicts the least recently used page, 1. 0 is a hit. 4 evicts 2. Faults: 7, 0, 1, 2, 3, 4 = 6. FIFO gives 7 on the same string."],
['e',"Which page-replacement algorithm can suffer from Belady's anomaly (more frames causing more faults)?",["FIFO","LRU","Optimal (OPT)","None; extra frames never hurt"],0,"FIFO isn't a 'stack algorithm', so the pages held with n frames aren't always a subset of those held with n+1 frames. That allows the anomaly. LRU and OPT never show it."],
['m',"CPU utilisation has dropped to 10% while the disk is 100% busy paging, and the scheduler is admitting more processes to raise CPU use. What should be done?",["Reduce the number of active processes","Admit even more processes to use the CPU","Switch the scheduler from RR to FCFS","Increase the CPU time quantum"],0,"This is thrashing: processes don't have enough frames for their working sets. Adding processes makes it worse. Suspending some frees frames so the rest stop faulting."],
['m',"Which statement about fragmentation is correct?",["Paging removes external but not internal fragmentation","Paging removes internal but not external fragmentation","Segmentation has no fragmentation of any kind","Best fit prevents external fragmentation"],0,"With fixed-size frames, any free frame fits any page, so there's no external fragmentation. A process's last page is usually partly unused, so there is internal fragmentation. Segmentation has variable sizes and therefore external fragmentation."],
['h',"Free holes: 100, 500, 200, 300 and 600 KB, in that order. Requests arrive: 212, 417, 112, 426 KB. Which placement strategy satisfies all four?",["Best fit only","First fit only","Worst fit only","All three strategies"],0,"Best fit: 212→300, 417→500, 112→200, 426→600, all placed. First fit: 212→500, 417→600, 112→288 (the rest of 500), then 426 fails. Worst fit: 212→600, 417→500, 112→388, then 426 fails."],
['h',"The disk head is at cylinder 53. The queue is 98, 183, 37, 122, 14, 124, 65, 67. What is the total head movement under **SSTF**?",["236","640","208","299"],0,"53→65 (12) →67 (2) →37 (30) →14 (23) →98 (84) →122 (24) →124 (2) →183 (59) = 236. FCFS gives 640; LOOK toward 0 gives 208."],
['m',"Which file allocation method gives fast random access to any block and has no external fragmentation?",["Indexed allocation","Contiguous allocation","Linked allocation","Sequential (tape-style) allocation"],0,"Indexed allocation keeps all block addresses in an index block, so block k can be found directly, and blocks can be anywhere on disk. Contiguous allocation gives fast access but suffers external fragmentation; linked allocation must follow pointers one by one."],
['h',"A 1 TB disk (10^12 bytes) uses 4 KB (4096-byte) blocks, and free space is tracked with a bitmap. About how big is the bitmap?",["About 30 MB","About 244 MB","About 4 KB","About 1 GB"],0,"Blocks = 10^12 / 4096 ≈ 2.44 × 10^8, one bit each → ÷ 8 ≈ 3.05 × 10^7 bytes ≈ 30 MB. 244 MB forgets to divide bits by 8."],
['e',"Which OS design moves device drivers and file systems out of the kernel into user space, trading speed for reliability?",["Microkernel","Monolithic kernel","Layered kernel","Batch monitor"],0,"A microkernel keeps only the essentials in kernel mode; services talk to each other by message passing. A crashed driver doesn't bring down the kernel, but the extra IPC costs performance."],
['e',"A developer installs a hypervisor as an ordinary application on their laptop's existing OS to run test VMs. What kind of hypervisor is it?",["Type 2 (hosted)","Type 1 (bare metal)","A container runtime","A microkernel"],0,"A Type 2 hypervisor runs on top of a host OS. A Type 1 runs directly on the hardware (cloud servers). Containers share the host kernel instead of virtualising hardware."],
['m',"Which statement about deadlock and resource-allocation graphs (RAG) is correct?",["With one instance per resource, a cycle means deadlock","Any cycle in a RAG always means deadlock","A RAG with no cycle can still be deadlocked","With multiple instances, a cycle means deadlock"],0,"With single-instance resources, a cycle is both necessary and sufficient. With multiple instances it's necessary but not sufficient, because another instance might be released. With no cycle at all, there's no deadlock."]
]});
