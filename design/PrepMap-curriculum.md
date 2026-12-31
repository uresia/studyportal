# PrepMap interview curriculum

Use this checklist to organize your own video links and typed notes. In PrepMap, select a subject and use List → No saved video to find topics without personal links. Open Sheets for recommended DSA videos and worked notes. Open a topic to attach resources to individual lessons.

| Subject | Topics | Lessons | Practice questions |
| --- | ---: | ---: | ---: |
| Data Structures & Algorithms | 40 | 255 | 48 |
| SQL & Databases | 13 | 36 | 14 |
| Database Management Systems | 7 | 14 | 7 |
| Operating Systems | 7 | 14 | 7 |
| Computer Networks | 7 | 14 | 7 |
| OOP & Low-Level Design | 7 | 14 | 7 |
| System Design | 7 | 14 | 7 |
| Programming Languages | 7 | 14 | 7 |
| Web & API Development | 7 | 14 | 7 |
| Git, Testing & DevOps | 7 | 14 | 7 |
| Interview & Project Prep | 7 | 14 | 7 |

## Suggested DSA study order

1. Study Big O, arrays, string basics and sorting. Practice explaining the time and memory cost aloud.
2. Learn two pointers, sliding windows, prefix sums, binary search and array patterns.
3. Work through linked lists, stacks, queues, recursion, trees, heaps and tries.
4. Practice greedy choices and backtracking. Solve one small example on paper before coding.
5. Build up dynamic programming from one-dimensional states to grids, subsets, sequences and trees.
6. Move from BFS and DFS to shortest paths, connectivity, topological order and minimum spanning trees.
7. Use advanced graph, string, range-query and geometry topics when the interview calls for them.

## Data Structures & Algorithms

### Arrays & Hashing

- [ ] Array indexing
- [ ] Membership with sets
- [ ] Frequency maps
- [ ] Pair sum
- [ ] Dynamic arrays & amortized append
- [ ] Hash collisions & load factor
- [ ] Sorting vs hashing

**Try aloud**
Which value repeats first while scanning [9, 2, 5, 2, 9] from the left? Explain the extra space.

### Two Pointers

- [ ] Opposite ends
- [ ] Sorted pair sum
- [ ] Read and write pointers
- [ ] Three sum & four sum
- [ ] Trapping rainwater

**Try aloud**
Which indices in [1, 4, 6, 8, 9] add up to 12? Use constant extra space.

### Stacks & Queues

- [ ] The stack
- [ ] Matching brackets
- [ ] The queue
- [ ] Monotonic stacks
- [ ] Monotonic deque
- [ ] Min stack
- [ ] Infix, postfix & evaluation
- [ ] Largest rectangle in a histogram

**Try aloud**
Is {([])} valid? Show the stack after the first four characters.

### Binary Search

- [ ] Sorted search
- [ ] Lower bound
- [ ] Search the answer
- [ ] Linear search vs binary search
- [ ] Upper bound & occurrence counts
- [ ] Rotated sorted arrays
- [ ] Peak finding

**Try aloud**
Find the first position of 3 in [1, 3, 3, 3, 9]. Why keep searching after equality?

### Sliding Window

- [ ] Fixed windows
- [ ] Variable windows
- [ ] Limits of shrinking
- [ ] Minimum covering substring
- [ ] Exactly k distinct values

**Try aloud**
What is the maximum sum of two adjacent values in [4, 1, 7, 6, 2]?

### Linked Lists

- [ ] Links and traversal
- [ ] Reverse a chain
- [ ] Fast and slow
- [ ] Doubly & circular lists
- [ ] Floyd’s cycle detection
- [ ] Merge two sorted lists
- [ ] Reverse k-group & reorder
- [ ] Copy random pointers

**Try aloud**
Which node is returned for 1 → 2 → 3 → 4 if both pointers start at 1 and the fast pointer moves twice whenever possible?

### Trees & BSTs

- [ ] Tree structure
- [ ] Traversal orders
- [ ] Binary search trees
- [ ] Level order
- [ ] BST insertion & deletion
- [ ] Construct from traversals
- [ ] Views & vertical order

**Try aloud**
What is the inorder traversal of a BST containing 9, 4, 8 and 1?

### Prefix Sums

- [ ] Running totals
- [ ] Range queries
- [ ] Subarray sum equals k
- [ ] 2D prefix sums

**Try aloud**
Sum indices 1 through 3 inclusive of [2, 7, 5, 8, 1] using two prefix values.

### Recursion

- [ ] Base case
- [ ] Call stack
- [ ] Recursion trees & the Master theorem
- [ ] Tail recursion

**Try aloud**
What does f(3) return if f(0) = 0 and f(n) = n + f(n − 1)?

### Heaps & Priority Queues

- [ ] Heap order
- [ ] Top k
- [ ] Heapify & heapsort
- [ ] K-way merge

**Try aloud**
After processing [6, 1, 8, 2, 7], what is at the root of a min-heap retaining the three largest values?

### Greedy & Intervals

- [ ] Sort intervals
- [ ] Earliest finish
- [ ] Fractional knapsack
- [ ] Huffman coding
- [ ] Exchange arguments

**Try aloud**
Can one room host [1, 3), [2, 4), [4, 6) without dropping any meetings?

### Backtracking

- [ ] Choose and undo
- [ ] Prune branches
- [ ] Permutations & combinations
- [ ] N-Queens
- [ ] Sudoku & word search

**Try aloud**
How many subsets does a three-element set have?

### Tries

- [ ] Prefix paths
- [ ] Word endings
- [ ] Bitwise trie & maximum XOR
- [ ] Autocomplete & deletion

**Try aloud**
After adding tea, ten and team, how many words begin with tea?

### Big O & Memory

- [ ] Growth rates
- [ ] Extra memory
- [ ] Big O, Ω and Θ
- [ ] Amortized vs expected

**Try aloud**
A loop halves n each step until it is at most 1. How many steps for 64?

### Dynamic Programming

- [ ] Overlapping work
- [ ] Bottom-up tables
- [ ] Frog jump · minimum energy
- [ ] Frog jump with up to K steps
- [ ] House robber II · a circle
- [ ] Ninja training · daily choices
- [ ] Minimum cost climbing stairs
- [ ] Maximum product subarray

**Try aloud**
How many ordered ways can you climb four stairs with moves of one or two?

### Graphs, BFS & DFS

- [ ] Adjacency lists
- [ ] Breadth-first search
- [ ] Depth-first search
- [ ] Adjacency matrices & edge lists
- [ ] Undirected cycles
- [ ] Connected components

**Try aloud**
Which traversal finds a route with the fewest edges in an unweighted graph?

### Sorting Fundamentals

- [ ] Bubble sort
- [ ] Selection sort
- [ ] Insertion sort
- [ ] Stability & comparators

**Try aloud**
Which of these three sorts would you choose for nearly sorted records?

### 1D & Grid DP

- [ ] House robber
- [ ] Coin change
- [ ] Grid paths & obstacles
- [ ] Stock trading states
- [ ] Unique paths
- [ ] Minimum path sum
- [ ] Triangle minimum path
- [ ] Minimum falling path sum
- [ ] Cherry pickup II · two agents
- [ ] Longest increasing path in a matrix
- [ ] One transaction
- [ ] At most two transactions
- [ ] At most K transactions
- [ ] One-day cooldown
- [ ] Transaction fee
- [ ] Maximal rectangle of ones
- [ ] Count square submatrices of ones
- [ ] Maximal square

**Try aloud**
Why is it safe to keep one row of path counts?

### Shortest Paths

- [ ] Dijkstra’s algorithm
- [ ] 0–1 BFS
- [ ] Bellman–Ford
- [ ] Floyd–Warshall
- [ ] DAG shortest paths

**Try aloud**
When is ordinary BFS enough for shortest paths?

### Divide & Conquer

- [ ] Merge sort
- [ ] Quicksort & partitioning
- [ ] Quickselect
- [ ] Inversion counting

**Try aloud**
What makes a merge stable?

### Knapsack & Subsets

- [ ] 0/1 knapsack
- [ ] Unbounded knapsack
- [ ] Subset sum & partition
- [ ] Target sum & counting
- [ ] Equal subset partition
- [ ] Minimum subset sum difference
- [ ] Count subsets with sum K
- [ ] Count partitions with a given difference
- [ ] Coin change II · combinations
- [ ] Rod cutting
- [ ] Combination sum IV · ordered counts
- [ ] Ones and zeroes · two capacities

**Try aloud**
Can [2, 3, 7] be split equally?

### Union Find & MST

- [ ] Disjoint sets (DSU)
- [ ] Kruskal’s algorithm
- [ ] Prim’s algorithm

**Try aloud**
What happens when Kruskal runs on a disconnected graph?

### Linear-Time Sorting

- [ ] Counting sort
- [ ] Radix sort
- [ ] Bucket sort
- [ ] Dutch national flag

**Try aloud**
Why avoid counting sort for three IDs spread across a billion values?

### Sequence DP

- [ ] Longest increasing subsequence (LIS)
- [ ] Longest common subsequence (LCS)
- [ ] Edit distance
- [ ] Longest palindromic subsequence
- [ ] Word break
- [ ] Reconstruct an LCS
- [ ] Longest common substring
- [ ] Minimum insertions for a palindrome
- [ ] Convert strings with insertions and deletions
- [ ] Shortest common supersequence
- [ ] Distinct subsequences
- [ ] Wildcard matching · ? and *
- [ ] Regular expression matching · dot and star
- [ ] Interleaving strings
- [ ] Decode ways
- [ ] Reconstruct an LIS
- [ ] LIS with binary search
- [ ] Largest divisible subset
- [ ] Longest string chain
- [ ] Longest bitonic subsequence
- [ ] Count the longest increasing subsequences

**Try aloud**
How does a substring differ from a subsequence?

### Directed Graphs

- [ ] Cycle detection
- [ ] Topological sort & Kahn’s algorithm
- [ ] Strongly connected components
- [ ] Course scheduling

**Try aloud**
How do you detect a cycle using indegrees?

### Strings & Parsing

- [ ] Character counts
- [ ] Palindromes & center expansion
- [ ] Run-length encoding
- [ ] Tokenization & parsing
- [ ] String building

**Try aloud**
Why test both types of palindrome centers?

### Advanced DP

- [ ] Interval DP & matrix chains
- [ ] Bitmask DP
- [ ] Digit DP
- [ ] Tree DP & rerooting
- [ ] Game DP
- [ ] Matrix chain multiplication · tabulation
- [ ] Minimum cost to cut a stick
- [ ] Burst balloons
- [ ] Boolean parenthesization
- [ ] Palindrome partitioning · minimum cuts
- [ ] Partition array for maximum sum
- [ ] Unique binary search trees · Catalan DP
- [ ] Binary tree maximum path sum
- [ ] Shortest paths in a DAG
- [ ] Bitmask DP · pairing for maximum score
- [ ] Stone game III · take one to three
- [ ] New 21 Game · probability DP
- [ ] Minimum cost for travel passes
- [ ] Delete and earn · aggregate by value
- [ ] Perfect squares · minimum count
- [ ] Maximum value of K coins from piles
- [ ] Counting music playlists
- [ ] Profitable schemes · capped states

**Try aloud**
Why store an endpoint for a route through a subset?

### Graph Connectivity

- [ ] Bipartite coloring
- [ ] Bridges & articulation points
- [ ] Euler paths & circuits
- [ ] Hamiltonian paths

**Try aloud**
How does an Euler trail differ from a Hamiltonian path?

### Pattern Matching

- [ ] KMP & prefix function
- [ ] Z algorithm
- [ ] Rabin–Karp
- [ ] Aho–Corasick
- [ ] Manacher’s algorithm
- [ ] Suffix arrays & LCP

**Try aloud**
Why can KMP find overlapping matches?

### Bit Manipulation

- [ ] AND, OR, XOR & shifts
- [ ] Set bits & powers of two
- [ ] XOR cancellation
- [ ] Subset enumeration

**Try aloud**
Why check x > 0 before testing a power of two?

### Flow & Matching

- [ ] Residual graphs
- [ ] Max flow & min cut
- [ ] Bipartite matching

**Try aloud**
Why include reverse capacity?

### Matrices & Grids

- [ ] Traversal & spiral order
- [ ] Rotate & transpose
- [ ] Flood fill & islands
- [ ] Multi-source BFS
- [ ] Sorted matrix search

**Try aloud**
Why mark a cell at enqueue time?

### Math & Number Theory

- [ ] GCD & LCM
- [ ] Prime sieve
- [ ] Modular arithmetic
- [ ] Fast exponentiation
- [ ] Combinatorics & probability

**Try aloud**
Why can the sieve start crossing off multiples at p²?

### Advanced Trees

- [ ] Balanced BSTs
- [ ] Lowest common ancestor (LCA)
- [ ] Euler tours
- [ ] Diameter & path sums
- [ ] Tree serialization

**Try aloud**
What is the LCA of two nodes on opposite sides of the root?

### Range Queries

- [ ] Difference arrays
- [ ] Fenwick tree (BIT)
- [ ] Segment trees
- [ ] Lazy propagation
- [ ] Sparse tables

**Try aloud**
Which structure suits frequent point additions and prefix sums?

### Geometry & Sweep Line

- [ ] Orientation & cross product
- [ ] Line intersection
- [ ] Convex hull
- [ ] Sweep line & events

**Try aloud**
How many rooms do [1,3), [2,4), [3,5) need?

### Data Structure Design

- [ ] LRU cache
- [ ] LFU cache
- [ ] Randomized set
- [ ] Streaming median
- [ ] Circular buffer

**Try aloud**
Why use a doubly linked list in an LRU cache?

### Array Patterns

- [ ] Kadane’s algorithm
- [ ] Boyer–Moore majority vote
- [ ] Cyclic sort & missing values
- [ ] Next permutation
- [ ] Product except self

**Try aloud**
Why verify the majority candidate?

### Advanced Techniques

- [ ] Meet in the middle
- [ ] Coordinate compression
- [ ] Square root decomposition & Mo’s algorithm
- [ ] Reservoir sampling
- [ ] Fisher–Yates shuffle

**Try aloud**
What is lost by coordinate compression?

### Specialized Structures

- [ ] Ordered maps & multisets
- [ ] Skip lists
- [ ] Persistent trees
- [ ] Heavy-light decomposition
- [ ] B-trees & B+ trees

**Try aloud**
Why prefer high fan-out for a disk index?

## SQL & Databases

### SELECT & Filtering

- [ ] Select columns
- [ ] Ordering
- [ ] DISTINCT, aliases & BETWEEN
- [ ] Logical query order

**Try aloud**
Return the name of the customer with the highest id.

### NULL & CASE

- [ ] Missing values
- [ ] Conditional expressions

**Try aloud**
How do COUNT(*) and COUNT(name) differ?

### GROUP BY & HAVING

- [ ] Aggregation
- [ ] Filter groups

**Try aloud**
List customer IDs with at least two orders.

### Joins

- [ ] Inner joins
- [ ] Left joins
- [ ] Self joins
- [ ] Right, full outer & cross joins
- [ ] Semi joins & anti joins

**Try aloud**
Which customers have never placed an order?

### Subqueries & CTEs

- [ ] Subqueries
- [ ] Named steps
- [ ] Correlated subqueries

**Try aloud**
Count distinct customers who placed an order using a CTE.

### Window Functions

- [ ] Partition rows
- [ ] Ordering a window

**Try aloud**
How do RANK and DENSE_RANK score 10, 10, 8 in descending order?

### Indexes & Transactions

- [ ] Indexes
- [ ] Transactions

**Try aloud**
Which index might speed up frequent filters by customer_id on a large orders table?

### Tables & Constraints

- [ ] DDL & data types
- [ ] Primary & foreign keys
- [ ] CHECK & DEFAULT

**Try aloud**
How can a database reject duplicate names and missing names?

### Set Operations

- [ ] UNION vs UNION ALL
- [ ] INTERSECT & EXCEPT

**Try aloud**
Which operator keeps two identical purchase rows?

### Analytics Patterns

- [ ] Top N per group
- [ ] LAG, LEAD & running totals
- [ ] Gaps and islands

**Try aloud**
How do you keep ties for the largest value in a group?

### Data Modification

- [ ] INSERT, UPDATE & DELETE
- [ ] Upserts

**Try aloud**
How do you test a change without committing it?

### SQL Functions

- [ ] String functions & LIKE
- [ ] Dates, casts & rounding
- [ ] COALESCE & NULLIF

**Try aloud**
What does NULLIF(x, 0) do in a denominator?

### Views & Query Tuning

- [ ] Views & materialization
- [ ] Composite indexes
- [ ] Recursive CTEs

**Try aloud**
Why can a full scan beat an index lookup?

## Database Management Systems

### Data Models & ERDs

- [ ] Entities, attributes & cardinality
- [ ] Keys & relationships

**Try aloud**
How would you prevent duplicate enrollment?

### Normalization

- [ ] Functional dependencies & normal forms
- [ ] BCNF, 4NF & decomposition

**Try aloud**
Why check for a lossless join?

### ACID & Isolation

- [ ] Atomicity, consistency, isolation & durability
- [ ] Isolation anomalies

**Try aloud**
What is a lost update?

### Storage & Indexes

- [ ] Pages, B+ trees & hash indexes
- [ ] Row vs column stores

**Try aloud**
Why can an index slow inserts?

### Schema Design

- [ ] Integrity constraints & cascades
- [ ] Denormalization

**Try aloud**
How can you preserve historical prices?

### Concurrency & Recovery

- [ ] Locks, deadlocks & MVCC
- [ ] Write-ahead logging & checkpoints

**Try aloud**
Why can a transaction need a retry under serializable isolation?

### NoSQL & Replication

- [ ] Document, key-value & graph databases
- [ ] Partitioning & replication

**Try aloud**
Why is a timestamp-only partition key risky for event ingestion?

## Operating Systems

### Kernel & System Calls

- [ ] User mode & kernel mode
- [ ] Interrupts & context switches

**Try aloud**
Does every system call switch to another process?

### Processes & Threads

- [ ] Address spaces, fork & exec
- [ ] IPC, zombies & orphans

**Try aloud**
Why does shared memory need synchronization?

### Virtual Memory

- [ ] Paging, page tables & TLB
- [ ] Page faults & replacement

**Try aloud**
Is a page fault always an error?

### Synchronization

- [ ] Mutexes, semaphores & condition variables
- [ ] Producer-consumer & readers-writers

**Try aloud**
Why wait in a loop?

### CPU Scheduling

- [ ] FCFS, SJF & round robin
- [ ] Priority, aging & metrics

**Try aloud**
A job uses 4 CPU units over 7 elapsed units with no I/O. How long did it wait?

### Files & I/O

- [ ] File systems, inodes & links
- [ ] Fragmentation & allocation

**Try aloud**
When is a deleted file’s storage released on Unix?

### Deadlocks & Liveness

- [ ] Coffman conditions
- [ ] Prevention, avoidance & detection

**Try aloud**
How does starvation differ from deadlock?

## Computer Networks

### OSI & TCP/IP

- [ ] Layers & encapsulation
- [ ] Switches vs routers

**Try aloud**
Which address changes on a typical routed hop?

### IP & Subnetting

- [ ] IPv4, IPv6 & CIDR
- [ ] ARP, DHCP & NAT

**Try aloud**
How many /26 networks fit into a /24?

### TCP & UDP

- [ ] Handshake, sequence numbers & reliability
- [ ] Datagrams & QUIC

**Try aloud**
Why must TCP applications define message framing?

### HTTP & HTTPS

- [ ] Methods, status codes & idempotency
- [ ] HTTPS & browser connections

**Try aloud**
What is the difference between 401 and 403?

### DNS & Routing

- [ ] Name resolution
- [ ] Forwarding & longest prefix

**Try aloud**
Why can two clients see different DNS responses after a change?

### Performance & Control

- [ ] Flow vs congestion control
- [ ] Latency, throughput & loss

**Try aloud**
Why can small requests be slow on fast links?

### Real-Time Protocols

- [ ] Polling, SSE & WebSockets
- [ ] HTTP versions

**Try aloud**
How would a live feed recover missed events?

## OOP & Low-Level Design

### Classes & Objects

- [ ] Objects, state & identity
- [ ] Constructors & invariants

**Try aloud**
What is the difference between a class member and an instance member?

### OOP Principles

- [ ] Encapsulation & abstraction
- [ ] Inheritance & polymorphism

**Try aloud**
When should you prefer composition?

### Interfaces & Dispatch

- [ ] Interfaces vs abstract classes
- [ ] Overloading vs overriding

**Try aloud**
How would you support different notification channels?

### SOLID & Coupling

- [ ] Single responsibility, open-closed & substitution
- [ ] Interface segregation & dependency inversion

**Try aloud**
How would you unit-test a service that reads the current time?

### Creational Patterns

- [ ] Factory, builder & prototype
- [ ] Singleton trade-offs

**Try aloud**
Which pattern fits a multi-step object with optional fields?

### Design Patterns

- [ ] Adapter, decorator & facade
- [ ] Strategy, state & observer

**Try aloud**
What lets a caller switch sorting policies at runtime?

### LLD Interview Cases

- [ ] UML, parking lot & library
- [ ] Elevators, booking & concurrency

**Try aloud**
How do you avoid selling the same seat twice?

## System Design

### Requirements & Scale

- [ ] Functional requirements & SLOs
- [ ] Capacity estimation

**Try aloud**
Why estimate peak traffic separately?

### Scaling & Load Balancing

- [ ] Horizontal vs vertical scaling
- [ ] Proxies, gateways & balancing

**Try aloud**
What happens when one worker fails?

### Distributed Storage

- [ ] Sharding & consistent hashing
- [ ] Replication & consistency

**Try aloud**
What can go wrong with a read replica immediately after a write?

### Queues & Streaming

- [ ] Message queues & pub/sub
- [ ] Retries, idempotency & backpressure

**Try aloud**
Why might a job run twice?

### Caching & CDN

- [ ] Cache-aside, write-through & TTL
- [ ] CDN & cache stampedes

**Try aloud**
How do you improve a slow read-heavy service?

### Reliability & Consensus

- [ ] CAP, quorums & leader election
- [ ] Timeouts, circuit breakers & monitoring

**Try aloud**
How can retries amplify a failure?

### HLD Interview Cases

- [ ] URL shortener & rate limiter
- [ ] Chat, feeds & file storage

**Try aloud**
Why might fan-out on write be expensive for celebrity posts?

## Programming Languages

### Programming Basics

- [ ] Types, control flow & functions
- [ ] Value, reference & lifetime

**Try aloud**
What does a shallow copy share?

### C & C++

- [ ] Pointers, references & RAII
- [ ] STL, iterators & move semantics

**Try aloud**
Why avoid a pointer to a returned local variable?

### Java & JVM

- [ ] JVM, garbage collection & exceptions
- [ ] Collections, generics & streams

**Try aloud**
Why avoid mutable map keys?

### Python

- [ ] Lists, tuples, dicts & sets
- [ ] Iterators, generators & decorators

**Try aloud**
Why use None instead of a list as a default argument?

### Memory & Ownership

- [ ] Allocation & object lifetime
- [ ] Copy constructors & smart pointers

**Try aloud**
Why can reference counting miss unused objects?

### Async & Concurrency

- [ ] Futures, thread pools & tasks
- [ ] Race conditions & atomicity

**Try aloud**
How do concurrency and parallelism differ?

### JavaScript & TypeScript

- [ ] Closures, scope & hoisting
- [ ] Event loop, promises & types

**Try aloud**
Why does await not block the whole page?

## Web & API Development

### Web Fundamentals

- [ ] DOM, HTML & accessibility
- [ ] CSS layout & responsiveness

**Try aloud**
Why use a label instead of only a placeholder?

### Frontend & React

- [ ] Components, props & state
- [ ] Hooks, effects & rendering

**Try aloud**
Why use stable list keys?

### REST & GraphQL

- [ ] Resources, pagination & versioning
- [ ] REST, GraphQL & gRPC

**Try aloud**
Why is offset pagination unstable during inserts?

### Backend Services

- [ ] Validation, middleware & errors
- [ ] Connection pools & background jobs

**Try aloud**
What if all database connections are busy?

### Browser Performance

- [ ] Rendering & Core Web Vitals
- [ ] Caching & code splitting

**Try aloud**
How do you investigate a slow page?

### Identity & Access

- [ ] Sessions, cookies & tokens
- [ ] OAuth & OpenID Connect

**Try aloud**
Where should permission checks be enforced?

### API Quality

- [ ] Contracts & testing
- [ ] Observability & request tracing

**Try aloud**
How should an API evolve without breaking clients?

## Git, Testing & DevOps

### Git Fundamentals

- [ ] Working tree, staging & commits
- [ ] Branches, merge & rebase

**Try aloud**
How do you undo a shared commit while preserving history?

### Software Testing

- [ ] Unit, integration & end-to-end tests
- [ ] Test doubles & boundaries

**Try aloud**
What should a regression test demonstrate?

### Linux & Shell

- [ ] Paths, processes & permissions
- [ ] Pipes & exit codes

**Try aloud**
Why separate standard error from output?

### CI/CD & Releases

- [ ] Build pipelines
- [ ] Canary & blue-green rollout

**Try aloud**
Why plan database changes separately from application rollback?

### Software Engineering

- [ ] SDLC, Agile & Scrum
- [ ] Code review & refactoring

**Try aloud**
What makes a change easy to review?

### Containers & Cloud

- [ ] Docker images & containers
- [ ] Kubernetes & scaling

**Try aloud**
Why separate configuration from the image?

### Debugging & Operations

- [ ] Logs, metrics & traces
- [ ] Profiling & incident response

**Try aloud**
What distinguishes a useful alert?

## Interview & Project Prep

### Tell Your Story

- [ ] Introduction & role fit
- [ ] Resume walkthrough

**Try aloud**
How would you introduce yourself in a minute?

### Coding Interviews

- [ ] Clarify & plan
- [ ] Explain & test

**Try aloud**
What do you do when stuck?

### Project Deep Dive

- [ ] Architecture & ownership
- [ ] Trade-offs & lessons

**Try aloud**
What would you improve next?

### Behavioral & HR

- [ ] STAR answers
- [ ] Feedback & conflict

**Try aloud**
How do you discuss a mistake?

### Aptitude & Reasoning

- [ ] Ratios, percentages & averages
- [ ] Time, work & speed

**Try aloud**
Why can averaging two average speeds be wrong?

### Mock Interviews

- [ ] Timed rounds
- [ ] Mistake log

**Try aloud**
What should you review after a mock interview?

### Questions & Follow-Up

- [ ] Questions for the team
- [ ] Offer comparison

**Try aloud**
How do you assess expectations for a role?
