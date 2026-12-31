import { dpGroups } from "./dp.ts";
import {
  dsa as starterDSA,
  sql as starterSQL,
  DX,
  DY,
  type Subject,
  type Topic,
} from "./content.ts";

// A block starts with a stable key, a card title and an illustration.
// The last row contains a recall prompt, a hint and a worked answer.
function expand(
  base: Subject,
  blocks: string,
  extras: Record<string, string> = {},
): Subject {
  const read = (line: string) => line.split("|");
  const topics = base.topics.map((t) => ({
    ...t,
    lessons: [
      ...t.lessons,
      ...(extras[t.id]?.trim().split("\n").map(read) ?? []),
    ],
  }));
  const edges = [...base.edges];
  for (const block of blocks.trim().split(/\n\s*\n/)) {
    const rows = block.split("\n").map(read);
    const [key, title, art] = rows.shift()!;
    const [question, hint, answer] = rows.pop()!;
    const i = topics.length;
    const id = base.id + "-" + key;
    const color = ["lilac", "yellow", "blue", "rose", "mint", "peach"][i % 6];
    const t: Topic = {
      id,
      title,
      color,
      art,
      x: i ? (((i - 1) % 3) - 1) * DX : 0,
      y: Math.ceil(i / 3) * DY,
      lessons: rows,
      problems: [[title + " check", question, hint, answer]],
    };
    const prev = topics[Math.max(0, i - 3)];
    if (prev)
      edges.push({
        id: prev.id + "-" + id,
        from: prev.id,
        to: id,
        label: rows[0][1],
      });
    topics.push(t);
  }
  return { ...base, topics, edges };
}
function track(id: string, title: string, blocks: string) {
  return expand({ id, title, topics: [], edges: [] }, blocks);
}

export const dsa = expand(
  starterDSA,
  `
sort|Sorting Fundamentals|heap
Bubble sort|Swap adjacent inversions. Each pass puts the largest remaining element at the end. Stop if a pass makes no swaps.|[3, 1, 2] becomes [1, 2, 3] after two swaps.
Selection sort|Find the smallest remaining value and swap it into place. There are O(n²) comparisons and at most n − 1 swaps.|The first pass on [8, 3, 4] puts 3 at index 0.
Insertion sort|Insert each new key into the sorted prefix by shifting larger items right. The work is linear on already sorted data.|Insert 3 into [2, 5, 7] by shifting 7 and 5.
Stability & comparators|A stable sort preserves the order of equal keys. Use a consistent tie breaker when the order matters.|Sort by name first, then stably by department to keep names ordered within each department.
Which of these three sorts would you choose for nearly sorted records?|Count shifts in terms of inversions.|Insertion sort takes O(n + inversions) time and can preserve the order of equal keys.

dp1|1D & Grid DP|dp
House robber|At each house, choose between skipping it and adding its value to the best total two positions back.|For [2, 7, 9, 3, 1], choose 2 + 9 + 1 = 12.
Coin change|For a minimum coin count, try every coin as the final choice. Initialize zero to 0 and unreachable totals to infinity.|Coins [1, 3, 4] make 6 with two 3s. Greedy needs three coins.
Grid paths & obstacles|Count incoming paths from above and left, giving blocked cells zero. For a minimum sum, take the cheaper predecessor instead.|A 2 × 3 open grid has three paths from top left to bottom right.
Stock trading states|Track the best cash balance with and without a share. Include cooldown, fees or trade count only when the rules require them.|With prices [2, 5, 1, 4], two independent trades can earn 6.
Why is it safe to keep one row of path counts?|Which neighbors does a cell read?|The old value at column j is the count above. The updated value at j − 1 is the count to the left.

shortest|Shortest Paths|graphs
Dijkstra’s algorithm|Repeatedly settle the smallest tentative distance using a min-heap. Ignore stale entries. Nonnegative edge costs make a settled distance final.|A→B costs 7, A→C costs 2 and C→B costs 1. Relaxing C improves B to 3.
0–1 BFS|For weights 0 or 1, push an improved zero-cost neighbor to the front of a deque and a one-cost neighbor to the back.|A free transfer is processed before a paid transfer at the same starting distance.
Bellman–Ford|Relax every edge up to V − 1 times. Another reachable improvement indicates a reachable negative cycle.|Use when a directed edge can reduce the path cost.
Floyd–Warshall|Allow one more intermediate vertex per outer iteration. Update each pair through that vertex in O(V³) time.|If d(A,B)=8, d(A,C)=3 and d(C,B)=2, update d(A,B) to 5.
DAG shortest paths|Relax edges in topological order. Since every predecessor is processed earlier, negative edges are allowed.|A weighted dependency chain needs one pass after sorting.
When is ordinary BFS enough for shortest paths?|Compare cost with hop count.|BFS suffices for an unweighted graph or identical positive edge weights. Otherwise fewer hops can cost more.

divide|Divide & Conquer|trees
Merge sort|Recursively sort halves, then merge with two read positions. Standard array merging costs O(n) extra space and O(n log n) time overall.|Merge [1, 4] with [2, 3] by choosing 1, 2, 3 and then 4.
Quicksort & partitioning|Partition around a pivot and recurse on both sides. Random pivots give expected O(n log n) time. A three-way partition handles many equal keys.|Partition [3, 2, 3, 1] into [2, 1], [3, 3], [] around 3.
Quickselect|Partition like quicksort but visit only the side containing the requested rank. Expected time is linear with randomized pivots.|To find the second smallest, seek zero-based rank 1.
Inversion counting|During a merge, when the right value is smaller, every remaining value on the left forms an inversion with it.|[3, 1, 2] has two inversions.
What makes a merge stable?|Consider equal values on different sides.|Take from the left on equality. Left-half items originally preceded equal right-half items.

knapsack|Knapsack & Subsets|dp
0/1 knapsack|For each item, visit capacities from high to low so the item is used at most once.|With one item of weight 2 and capacity 4, dp[4] must read the old dp[2].
Unbounded knapsack|Iterate capacity upward so the current item may be used again.|A weight-2 item worth 3 can fill capacity 6 for value 9.
Subset sum & partition|Track reachable totals. Equal partition requires an even total and a subset reaching half of it.|[1, 5, 11, 5] splits into [11] and [1, 5, 5].
Target sum & counting|Count paths to each sum. Starting with one way to make zero preserves the empty choice.|Two distinct 1s provide two ways to form 1 by selecting one item.
Can [2, 3, 7] be split equally?|Look for a subset totaling 6.|No. Using 7 overshoots, and the remaining two values add to only 5.

mst|Union Find & MST|linked
Disjoint sets (DSU)|Represent each component by a root. Path compression shortens future searches, and union by size attaches the smaller tree to the larger.|After union(A,B) and union(B,C), A and C have the same representative.
Kruskal’s algorithm|Sort edges by increasing weight. Add an edge only if its endpoints belong to different components.|A triangle with weights 1, 2, 5 has a minimum spanning tree of cost 3.
Prim’s algorithm|Start at a vertex and repeatedly take the lightest edge connecting the growing tree to a new vertex.|The priority is the crossing edge cost, independent of the total route from the start.
What happens when Kruskal runs on a disconnected graph?|Count the components at the end.|It builds a minimum spanning forest. With k connected components it accepts V − k edges.

linear|Linear-Time Sorting|rank
Counting sort|Count keys in a small integer range. Cumulative counts and stable placement recover sorted records in O(n + range) time.|For [2, 1, 2] the counts for keys 1 and 2 are 1 and 2.
Radix sort|Sort a digit at a time. Least-significant-digit ordering needs a stable digit sort.|Sort 21, 12, 11 by ones, then tens, keeping the ones order for equal tens.
Bucket sort|Distribute values into ordered buckets and sort within each bucket. Expected performance depends on the distribution.|Uniform values in [0, 1) can be grouped by floor(10x).
Dutch national flag|Maintain low, unknown and high ranges. On a swap with the high end, inspect the incoming value before advancing.|[2, 0, 1] can be ordered in one pass with three boundaries.
Why avoid counting sort for three IDs spread across a billion values?|Compare input length with key range.|A direct count array would be huge. A comparison sort uses far less memory for this sparse range.

seq|Sequence DP|window
Longest increasing subsequence (LIS)|For each length keep the smallest possible tail. Replace the first tail ≥ x for a strictly increasing subsequence.|The LIS of [3, 1, 2, 5, 4] has length 3.
Longest common subsequence (LCS)|When letters match, extend both shorter prefixes. Otherwise take the larger result from dropping either final letter.|The LCS of “abcde” and “ace” is “ace”.
Edit distance|Minimize insertion, deletion and replacement costs. Equal final characters use the diagonal unchanged.|“cat” to “cut” costs one replacement.
Longest palindromic subsequence|For matching ends add two to the inner solution. Otherwise drop one end and compare both options.|“bbbab” contains a length-four subsequence “bbbb”.
Word break|Mark a prefix reachable if a reachable earlier split leaves a dictionary word.|“icecream” is reachable from “ice” and “cream”.
How does a substring differ from a subsequence?|Think about skipped positions.|A substring is contiguous. The subsequence “ace” skips b and d in “abcde”.

dag|Directed Graphs|graphs
Cycle detection|In directed DFS, an edge to a vertex still on the active recursion path reveals a cycle. An edge to a finished vertex does not.|A → B → C → A revisits active A.
Topological sort & Kahn’s algorithm|Repeatedly remove a vertex with zero incoming edges and reduce each successor’s indegree.|If A and B both precede C, C enters the queue after both leave.
Strongly connected components|Kosaraju uses reverse finishing order on the transposed graph. Tarjan tracks low links and an active stack in one DFS.|If A and B reach each other but only B reaches C, the components are {A,B} and {C}.
Course scheduling|Represent prerequisites as directed edges. In a DAG, the earliest finish is a task’s duration plus the latest prerequisite finish.|Independent one-day prerequisites A and B can both finish before C starts on day two.
How do you detect a cycle using indegrees?|Count removed vertices.|If fewer than V vertices can be removed, at least one directed cycle remains.

strings|Strings & Parsing|tries
Character counts|Check whether the problem treats characters as bytes, code points or user-visible symbols. Normalize only when the requirements permit it.|Case-insensitive matching may treat A and a as equal.
Palindromes & center expansion|Expand around every character and every gap to cover odd and even lengths. Worst-case time is quadratic.|“abba” expands from the gap between the two b characters.
Run-length encoding|Consume one maximal run at a time and record its count. Define how digits and separators are escaped.|“aaabbc” becomes “a3b2c1” for a letter-only alphabet.
Tokenization & parsing|Track a cursor and the current token. Use a stack or recursive parser when groups can nest.|To parse −12, read the sign once and fold digits with value × 10 + digit.
String building|Repeated concatenation can copy the growing prefix each time. A buffer avoids quadratic copying.|Append pieces to a list, then join once.
Why test both types of palindrome centers?|Compare “aba” with “abba”.|Odd lengths have a middle character. Even lengths have a middle gap.

dpplus|Advanced DP|dp
Interval DP & matrix chains|Evaluate small intervals before larger ones. Try each split and combine the two subinterval costs with the merge cost.|For 10×30, 30×5 and 5×60 matrices, left grouping costs 4,500 scalar multiplications.
Bitmask DP|Encode a visited subset as bits and keep the endpoint when the next transition depends on location.|A traveling salesperson state can be (visited mask, last city).
Digit DP|Process digits left to right. Track whether the bound is still tight and whether a significant digit has appeared.|Count numbers up to 325 without a repeated adjacent digit by also storing the last digit.
Tree DP & rerooting|Compute subtree values bottom up, then pass the remaining contribution from parent to child.|Moving the root into a child subtree of size k changes the sum of distances by n − 2k.
Game DP|A state is winning if a legal move reaches a losing state for the opponent.|When taking one or two stones, multiples of three are losing positions under normal play.
Why store an endpoint for a route through a subset?|Compare two routes visiting the same cities in a different order.|The cost of the next edge depends on the last city. A subset alone discards that information.

connectivity|Graph Connectivity|graphs
Bipartite coloring|Alternate two colors during traversal. A same-color edge exposes an odd cycle. Start again in every unvisited component.|A triangle cannot be colored with two colors.
Bridges & articulation points|A DFS child whose low value exceeds its parent’s discovery time has no back route past the connecting edge.|Two triangles joined by one edge lose connectivity if that edge is removed.
Euler paths & circuits|In a connected undirected graph ignoring isolates, zero odd-degree vertices allow a circuit. Two odd vertices allow an open trail.|Hierholzer’s method splices cycles as it consumes unused edges.
Hamiltonian paths|Visit each vertex exactly once. Small instances can use backtracking or subset DP.|A four-vertex star has no Hamiltonian path because the center would need to be reused.
How does an Euler trail differ from a Hamiltonian path?|Decide what must be used exactly once.|An Euler trail uses each edge once. A Hamiltonian path visits each vertex once.

matching|Pattern Matching|binary
KMP & prefix function|After a mismatch, use the longest proper prefix that is also a suffix of the matched portion. Never rewind the text pointer.|The prefix table of “abab” is [0, 0, 1, 2].
Z algorithm|At each position store the length of the match with the prefix. Reuse the rightmost known match interval.|In “ababa”, Z[2] is 3.
Rabin–Karp|Update a rolling fingerprint as a window slides. Compare actual text when fingerprints agree to confirm the match.|An equal fingerprint makes a window a candidate.
Aho–Corasick|Build a trie of patterns with failure links. Follow suffix links on a mismatch and report matching terminal patterns.|The text “she” contains both “she” and “he”.
Manacher’s algorithm|Reuse the mirrored palindrome radius inside the current rightmost palindrome, then expand where needed.|Maintain separate odd and even radii to avoid inserting separators.
Suffix arrays & LCP|Sort suffix starting positions. Common prefixes of neighboring suffixes reveal repeated substrings.|The suffixes “ana” and “anana” share “ana”.
Why can KMP find overlapping matches?|Do not discard the final border after a full match.|After finding “aba” in “ababa”, keep the final a as a matched prefix and find the second occurrence at index 2.

bits|Bit Manipulation|arrays
AND, OR, XOR & shifts|Use a one-bit mask to read, set, clear or toggle a bit. Always specify the word width for complement and shifts.|5 XOR 3 is 6 because 101 XOR 011 is 110.
Set bits & powers of two|For a positive integer x, x AND (x − 1) clears its lowest set bit. Repeating counts set bits.|12 becomes 8 and then 0. It has two set bits.
XOR cancellation|XOR is associative and each value cancels itself. This isolates a unique value when all others appear twice.|4 XOR 7 XOR 4 equals 7.
Subset enumeration|An n-bit mask selects one subset of n positions. Enumerating all masks takes 2ⁿ iterations.|Mask 101 selects indices 0 and 2.
Why check x > 0 before testing a power of two?|Consider the all-zero bit pattern.|Zero also passes the bit-clearing equality but is not a power of two.

flow|Flow & Matching|graphs
Residual graphs|Represent remaining capacity and a reverse edge that permits canceling prior flow.|Sending 3 units on a capacity-5 edge leaves 2 forward and adds 3 backward.
Max flow & min cut|Augment along residual paths until none remain. The vertices reachable from the source then define a minimum cut.|Edmonds–Karp chooses augmenting paths by BFS. Dinic uses a level graph and blocking flows.
Bipartite matching|Connect source to left vertices and right vertices to sink with unit capacities. Each allowed pair gets a unit edge.|A student can take at most one seat and each seat can be assigned once.
Why include reverse capacity?|A first assignment can block a better one.|Reverse edges let later paths reroute earlier choices, recovering capacity for an alternative assignment.

matrix|Matrices & Grids|dp
Traversal & spiral order|Maintain top, bottom, left and right boundaries. After each pass, check whether the remaining row or column still exists.|A single-row matrix must be emitted only once.
Rotate & transpose|For an n × n matrix, transpose and reverse each row to rotate clockwise in place.|[[1,2],[3,4]] becomes [[3,1],[4,2]].
Flood fill & islands|Each unvisited land cell starts one component. Mark cells when queued and follow the specified neighbor directions.|Diagonal cells are disconnected with four neighbors and connected with eight.
Multi-source BFS|Enqueue all starting cells at distance zero. The first visit gives distance to the closest source on an unweighted grid.|Use it for nearest exits or time to spread across a grid.
Sorted matrix search|When both rows and columns increase, start at the top right. Move left if too large or down if too small.|Each move eliminates one row or column.
Why mark a cell at enqueue time?|Consider two neighbors reaching it simultaneously.|It prevents duplicate queue entries and keeps the traversal linear in the number of cells.

math|Math & Number Theory|bigo
GCD & LCM|Use Euclid’s remainder recurrence on nonnegative integers. For positive values, divide by the GCD before multiplying to find the LCM.|gcd(24, 18) = 6 and lcm(24, 18) = 72.
Prime sieve|Mark multiples of each surviving prime starting at its square. The sieve lists primes up to n in O(n log log n) time.|The primes below 12 are 2, 3, 5, 7 and 11.
Modular arithmetic|Reduce intermediate sums and products. Normalize negative remainders according to the language.|17 + 9 modulo 5 equals 1.
Fast exponentiation|Square the running base and halve the remaining exponent at every step.|Compute 3⁵ as 3 × (3²)².
Combinatorics & probability|Use permutations for ordered selections and combinations when order does not matter.|Choosing two of five people gives ten pairs.
Why can the sieve start crossing off multiples at p²?|Think about the other factor.|All smaller multiples of p have a smaller factor that has already been processed.

treeplus|Advanced Trees|trees
Balanced BSTs|AVL trees rebalance by height and red-black trees use color invariants. Rotations preserve inorder order.|A right rotation can correct a left-left imbalance.
Lowest common ancestor (LCA)|In a binary tree combine search results from both children. For repeated queries preprocess powers of two of each ancestor.|Binary lifting jumps 13 levels as 8 + 4 + 1.
Euler tours|Give nodes entry and exit times during DFS. A subtree occupies a contiguous interval in entry order.|Range sums over a flattened subtree become array queries.
Diameter & path sums|Keep the best downward path for a parent and consider combining both child paths at each node.|A chain of four nodes has diameter three edges.
Tree serialization|Encode missing children or include enough traversal information to reconstruct shape.|Preorder with null markers distinguishes a lone left child from a lone right child.
What is the LCA of two nodes on opposite sides of the root?|Both paths start at the same node.|The root is the deepest node their paths have in common.

range|Range Queries|prefix
Difference arrays|For an inclusive update [l, r], add at l and subtract just after r. Prefix sums recover final values.|Add 3 to indices 1 through 2 of four zeroes to get [0, 3, 3, 0].
Fenwick tree (BIT)|A one-indexed cell stores the sum of a block ending there. For a prefix query subtract the lowest set bit each step.|Querying index 6 combines blocks ending at 6 and 4.
Segment trees|Store a mergeable aggregate at each interval. Point updates and range queries take O(log n).|A range minimum query combines the minimums of the covered nodes.
Lazy propagation|Record deferred range updates on covered nodes. Push them before descending to children.|Adding d to k values increases the node sum by d × k.
Sparse tables|Precompute power-of-two intervals for static data. Two overlapping blocks suffice for idempotent operations such as minimum.|The overlapping minimum is safe because counting a value twice cannot change a minimum.
Which structure suits frequent point additions and prefix sums?|Look for logarithmic operations and a compact array.|A Fenwick tree supports both operations in O(log n) using O(n) memory.

geometry|Geometry & Sweep Line|greedy
Orientation & cross product|For three points, the sign of the 2D cross product distinguishes left turns, right turns and collinearity.|(0,0), (1,0), (1,1) form a left turn in Cartesian coordinates.
Line intersection|Test the orientations of endpoints against the opposite segment. Handle collinear overlap with bounds checks.|Two collinear segments on disjoint intervals never meet.
Convex hull|Sort the points, then maintain lower and upper chains by removing invalid turns.|Four corners and an interior point produce a four-corner hull.
Sweep line & events|Sort start and end events, then update an active count. Specify the order of ties.|For half-open intervals, process ends before starts at the same time.
How many rooms do [1,3), [2,4), [3,5) need?|Track the peak overlap at each time.|Two. At time 3, the first meeting ends before the third starts.

design|Data Structure Design|stack
LRU cache|Pair a hash map with a doubly linked recency list for expected constant-time access and eviction.|With capacity two, read A after inserting A and B. Inserting C then evicts B.
LFU cache|Group keys by access frequency and keep a recency order within each group. Track the lowest active frequency.|Evict the least recently used key among the least frequently used group.
Randomized set|Store values in an array and map each value to its index. Delete by moving the final value into the hole.|Deleting B from [A, B, C] moves C to index 1 and updates its map entry.
Streaming median|Use a max-heap for the smaller half and a min-heap for the larger half. Keep their sizes within one.|After 2, 8, 3 the middle value is 3.
Circular buffer|Move read and write indices modulo capacity. Track size or reserve an empty slot to distinguish full from empty.|Writing after index 4 in a five-slot queue wraps to index 0.
Why use a doubly linked list in an LRU cache?|What does moving a known node to the front require?|Both neighboring links can be updated without finding the predecessor by traversal.

patterns|Array Patterns|arrays
Kadane’s algorithm|Maintain the best nonempty sum ending here. Either start over at x or extend the previous sum.|For [−4, −2, −9], initializing from the first item yields −2.
Boyer–Moore majority vote|Cancel differing pairs while maintaining one candidate and balance. Verify the result if a majority is not guaranteed.|[2, 1, 2] leaves 2 with positive balance.
Cyclic sort & missing values|For a bounded index range, place each value into its designated slot. Detect duplicates before swapping.|In [3, 1, 2], 3 belongs at index 2.
Next permutation|Find the rightmost ascending pair, swap the pivot with its smallest larger successor, then reverse the suffix.|[1, 3, 2] advances to [2, 1, 3].
Product except self|Write the product of values before each index, then multiply by a running product from the right.|[2, 0, 4] yields [0, 8, 0] without division.
Why verify the majority candidate?|Can a non-majority leave a positive balance?|Yes. [1, 2, 3] leaves 3 as the candidate, but it has only one occurrence.

advanced|Advanced Techniques|recursion
Meet in the middle|Split the choices into two halves. Combine subset sums using sorting and search to reduce exponential work.|For 40 elements, each half has about a million subsets.
Coordinate compression|Map sorted distinct values to consecutive ranks. Order is preserved but distances change.|[50, 10, 500] maps to [1, 0, 2].
Square root decomposition & Mo’s algorithm|Group values into blocks or sort offline range queries to limit window movement. Each add and remove must update the maintained answer.|For distinct counts, track frequencies as boundaries move.
Reservoir sampling|Keep a uniform sample from a stream. For a sample of one, replace the current choice at arrival i with probability 1/i.|After three arrivals, each has probability one third.
Fisher–Yates shuffle|For each remaining end position choose a uniform index from the remaining prefix and swap.|When placing the last of four items, each item has probability one quarter.
What is lost by coordinate compression?|Compare numeric gaps and sorted positions.|Adjacent ranks need not be equally far apart in the original numbers. Keep the original values when distances matter.

complex|Specialized Structures|linked
Ordered maps & multisets|A balanced ordered map supports predecessor and successor search in logarithmic time. A multiset preserves duplicates.|The successor of 5 among [2, 5, 5, 9] strictly above 5 is 9.
Skip lists|Randomized upper levels let a search skip long ranges of a sorted linked list. Expected search time is logarithmic.|Move right without passing the target, then descend one level.
Persistent trees|Copy only the nodes on an updated path and share untouched branches between versions.|A point change in a balanced segment tree creates O(log n) new nodes.
Heavy-light decomposition|Choose a largest-subtree child as heavy. A tree path splits into O(log n) chain pieces suitable for range queries.|Combine chain intervals with a segment tree to query a path maximum.
B-trees & B+ trees|High fan-out reduces page reads. B+ trees keep records or record pointers in linked leaves for ordered scans.|A range scan finds its starting leaf and follows successive leaves.
Why prefer high fan-out for a disk index?|Count page reads from root to leaf.|More children per page make the tree shallower, reducing expensive page accesses.
`,
  {
    arrays: `Dynamic arrays & amortized append|Grow capacity geometrically when full. Rare O(n) copies spread over many appends give O(1) amortized cost.|Doubling capacities from 1 to 8 copies 1 + 2 + 4 items.
Hash collisions & load factor|Distinct keys may choose the same slot. Chaining uses buckets and open addressing probes other slots. Resize before probes grow too long.|A table with 6 entries and 8 slots has load factor 0.75.
Sorting vs hashing|Compare the cost of keeping order with the extra space of an index. A sorted scan can find duplicate neighbors.|A set finds duplicates in expected O(n) time with O(n) additional space.`,
    pointers: `Three sum & four sum|Sort and fix one or two values, then search the remaining suffix with two pointers. Skip repeated values at each depth.|For [−1, −1, 0, 1, 2], zero triples are [−1, −1, 2] and [−1, 0, 1].
Trapping rainwater|The side with the smaller running maximum has a known water level. Process that side first.|Heights [3, 0, 2] trap two units at the middle.`,
    stack: `Monotonic deque|Keep useful candidates in order and expire indices outside the window. Each index enters and leaves at most once.|In [3, 1, 5], the 5 removes both smaller candidates for a sliding maximum.
Min stack|Save the minimum so far alongside each pushed value.|Popping 2 from [5, 2] restores the minimum 5.
Infix, postfix & evaluation|In postfix notation, pop the right operand before the left operand for a binary operator.|5 2 − gives 3.
Largest rectangle in a histogram|An increasing stack finds the nearest smaller bar on each side. When a lower bar arrives, calculate the area of each popped height.|[2, 1, 2] has a maximum rectangle of area 3.`,
    binary: `Linear search vs binary search|Scanning unordered values can be cheaper than sorting for a single query.|For repeated queries, sorting once can amortize its cost.
Upper bound & occurrence counts|Find the first element strictly greater than the target. Subtract the lower bound to count matches.|In [1, 2, 2, 4], the two boundaries of 2 are 1 and 3.
Rotated sorted arrays|Identify the sorted half and test whether it can contain the target. Duplicates can force linear worst-case work.|In [6, 7, 1, 2, 4], 4 lies in the sorted right section.
Peak finding|Compare the midpoint to its next neighbor and follow the upward direction when adjacent values differ.|[1, 4, 3] peaks at index 1.`,
    window: `Minimum covering substring|Track how many required counts remain unmet. Expand until valid, then shrink while preserving coverage.|In “ABCA”, the shortest window containing B and C is “BC”.
Exactly k distinct values|Subtract the number of windows with at most k − 1 distinct elements from the number with at most k.|[1, 2, 1] has three subarrays with exactly two distinct values.`,
    linked: `Doubly & circular lists|A doubly linked node has a predecessor and a successor. A circular list links the tail back to the first node.|Terminate a circular traversal on returning to its starting node.
Floyd’s cycle detection|After a slow and fast pointer meet inside a cycle, reset one to the head and advance both by one to find the entry.|A → B → C → B has cycle entry B.
Merge two sorted lists|Append the smaller current node to a dummy-headed output chain and advance that list.|[1, 4] and [2, 3] become [1, 2, 3, 4].
Reverse k-group & reorder|Check that a full block remains before reversing its links. Preserve both boundaries for reconnection.|Reversing groups of two in [1, 2, 3] yields [2, 1, 3].
Copy random pointers|Map each original node to its copy before assigning next and random references.|A random link back to the source head must instead point to the copied head.`,
    trees: `BST insertion & deletion|Follow comparisons to insert. For deletion with two children, replace the key with its inorder successor, then remove the successor.|Deleting 5 with children 3 and 7 can promote 7.
Construct from traversals|With distinct keys, the preorder root splits the inorder sequence into left and right subtrees.|Preorder [2,1,3] and inorder [1,2,3] recover root 2 with children 1 and 3.
Views & vertical order|Track horizontal distance during traversal. Define how equal rows and columns are ordered.|The root is column 0 and its left child is column −1.`,
    prefix: `Subarray sum equals k|Count earlier prefixes equal to the running total minus k. Seed the frequency of zero with one.|For [1, −1, 1] and k = 1, three subarrays qualify.
2D prefix sums|Use inclusion-exclusion to subtract the rows and columns outside a rectangle. Add back the corner removed twice.|A padded zero row and column simplify boundary queries.`,
    heap: `Heapify & heapsort|Sift down from the last parent to build a heap in O(n). Repeated root extraction sorts in O(n log n).|A max-heap can place the largest value at the end of an array.
K-way merge|Keep only the next value from each sorted input in a min-heap. Processing n values across k lists costs O(n log k).|Pop one list’s head, then push its successor.`,
    recursion: `Recursion trees & the Master theorem|Compare work per level with the number of levels for balanced divide-and-conquer recurrences.|T(n) = 2T(n/2) + n has logarithmic levels each costing n.
Tail recursion|A call is in tail position if its result is returned directly. Stack reuse depends on the language runtime.|Python does not guarantee tail-call elimination.`,
    backtrack: `Permutations & combinations|Use a used-index array for permutations and an increasing start index for combinations.|Choosing two letters from ABC gives AB, AC and BC.
N-Queens|Place one queen per row and track occupied columns and both diagonal keys.|The diagonals through (r,c) are identified by r − c and r + c.
Sudoku & word search|Choose a legal unused value or cell, recurse, and undo the choice when retreating.|A word path cannot reuse a cell within the same candidate.`,
    greedy: `Fractional knapsack|Take the highest value per unit weight first when arbitrary fractions are allowed.|The same rule can fail when items cannot be divided.
Huffman coding|Repeatedly merge the two least frequent nodes into a binary tree to minimize weighted code lengths.|Frequencies 1, 2 and 7 first combine 1 and 2.
Exchange arguments|Prove that an optimal solution can adopt the greedy first choice without becoming worse.|Replacing a first meeting with an earlier-finishing one leaves at least as much time.`,
    tries: `Bitwise trie & maximum XOR|Follow the opposite bit when available, from the most significant bit down.|With keys 2 and 7, querying 1 chooses 7 for XOR 6.
Autocomplete & deletion|Keep prefix counts or ranked completions. Remove a node only if no remaining word needs its path.|Deleting “car” must preserve “cart”.`,
    graphs: `Adjacency matrices & edge lists|A matrix offers constant-time edge checks at quadratic space cost. An edge list is useful when processing all edges together.|Kruskal sorts an edge list by weight.
Undirected cycles|In a simple undirected graph, a visited neighbor other than the DFS parent reveals a cycle.|A tree with n vertices has n − 1 edges.
Connected components|Start a traversal from each unseen vertex, including isolates.|Two disconnected edges plus one isolated vertex give three components.`,
    bigo: `Big O, Ω and Θ|Use O for an upper bound, Ω for a lower bound and Θ when both match. State whether the cost is worst-case or expected.|A full scan of n items takes Θ(n) time.
Amortized vs expected|Amortized analysis bounds a sequence of operations. Expected analysis averages over a stated probability model.|Dynamic array growth can be analyzed without assuming random input.`,
  },
);

// Preserve all original lesson positions, including the 20 existing DP
// notebooks. Fill remaining slots in stable lesson order, independent of the sheet order.
for (const row of dpGroups.flatMap((g) => g.rows)) {
  const topic = dsa.topics.find((t) => t.id === row.topic)!;
  topic.lessons[row.lesson] ??= [
    row.title,
    row.state + " " + row.rule,
    row.example,
  ];
}

export const sql = expand(
  starterSQL,
  `
ddl|Tables & Constraints|plans
DDL & data types|Define structure with CREATE, change it with ALTER and remove it with DROP. SQLite uses type affinity for ordinary tables.|CREATE TABLE teams(id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE)
Primary & foreign keys|A foreign key describes a relationship. Enable enforcement per connection in SQLite.|CREATE TABLE members(id INTEGER PRIMARY KEY, team_id INTEGER REFERENCES teams(id))
CHECK & DEFAULT|CHECK limits acceptable values. DEFAULT supplies a value for an omitted field.|CREATE TABLE jobs(id INTEGER PRIMARY KEY, hours INTEGER DEFAULT 1 CHECK(hours > 0))
How can a database reject duplicate names and missing names?|One constraint alone may allow NULL.|Declare the column NOT NULL UNIQUE.

sets|Set Operations|join
UNION vs UNION ALL|UNION removes duplicate rows. UNION ALL preserves them. Align the number and meaning of columns.|SELECT customer_id FROM orders UNION ALL SELECT id FROM customers
INTERSECT & EXCEPT|Find shared rows with INTERSECT and remove matching rows with EXCEPT.|SELECT id FROM customers EXCEPT SELECT customer_id FROM orders
Which operator keeps two identical purchase rows?|Consider the cost of duplicate elimination.|UNION ALL keeps both rows.

analysis|Analytics Patterns|rank
Top N per group|Rank inside each group, then filter the row number in an outer query.|WITH ranked AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY id DESC) AS rn FROM orders) SELECT * FROM ranked WHERE rn = 1
LAG, LEAD & running totals|Specify the ordering inside the window. Use explicit ROWS bounds when equal sort keys are possible.|SELECT id, LAG(id) OVER (ORDER BY id), COUNT(*) OVER (ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) FROM orders
Gaps and islands|Consecutive distinct integers share a constant difference from their row number.|SELECT id, id - ROW_NUMBER() OVER (ORDER BY id) AS island FROM orders
How do you keep ties for the largest value in a group?|Which window function gives tied rows the same rank?|Use RANK or DENSE_RANK in descending order and filter for rank 1.

dml|Data Modification|arrays
INSERT, UPDATE & DELETE|Use WHERE to scope changes. Preview affected IDs before updating persistent data.|UPDATE customers SET name = 'Benjamin' WHERE id = 2; SELECT * FROM customers
Upserts|Handle an expected uniqueness conflict explicitly. The excluded row contains the proposed values.|INSERT INTO customers VALUES(2,'Bee') ON CONFLICT(id) DO UPDATE SET name=excluded.name; SELECT * FROM customers
How do you test a change without committing it?|Group the statements.|Use BEGIN, perform and inspect the change, then ROLLBACK.

functions|SQL Functions|window
String functions & LIKE|Use LOWER, TRIM and SUBSTR for simple transformations. In LIKE, % matches a sequence and _ matches a single character.|SELECT UPPER(name), LENGTH(name) FROM customers WHERE name LIKE 'A%'
Dates, casts & rounding|Date arithmetic varies by dialect. In SQLite, modifiers can move a date to a reporting boundary.|SELECT date('2026-03-21','start of month'), ROUND(CAST(7 AS REAL)/2, 1)
COALESCE & NULLIF|COALESCE picks the first non-null value. NULLIF can convert a sentinel value to NULL.|SELECT COALESCE(NULLIF('', ''), 'Unknown')
What does NULLIF(x, 0) do in a denominator?|Consider x equal to zero.|It produces NULL when x is zero, so the resulting quotient is NULL.

views|Views & Query Tuning|binary
Views & materialization|A view names a query. A materialized view stores its computed result and needs a refresh strategy.|CREATE VIEW buyer_counts AS SELECT customer_id, COUNT(*) AS n FROM orders GROUP BY customer_id; SELECT * FROM buyer_counts
Composite indexes|Choose leading columns for the filters used most often. Verify the plan against realistic data.|CREATE INDEX buyer_order ON orders(customer_id,id); EXPLAIN QUERY PLAN SELECT id FROM orders WHERE customer_id = 1 ORDER BY id
Recursive CTEs|Combine a starting row and a recursive step with a termination condition.|WITH RECURSIVE nums(x) AS (VALUES(1) UNION ALL SELECT x+1 FROM nums WHERE x<5) SELECT * FROM nums
Why can a full scan beat an index lookup?|Think about the fraction of rows returned.|If nearly every row is needed, sequential access may cost less than many index lookups.
`,
  {
    select: `DISTINCT, aliases & BETWEEN|DISTINCT removes duplicate output rows. BETWEEN includes both endpoints.|SELECT DISTINCT customer_id AS buyer FROM orders WHERE id BETWEEN 101 AND 103
Logical query order|Reason through FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY and LIMIT.|SELECT customer_id, COUNT(*) AS n FROM orders GROUP BY customer_id ORDER BY n DESC`,
    join: `Right, full outer & cross joins|A right join preserves right rows and a full join preserves unmatched rows on both sides. A cross join pairs every possible combination.|SELECT c.name, o.id FROM customers c CROSS JOIN orders o
Semi joins & anti joins|Use EXISTS to ask whether a match exists and NOT EXISTS for the opposite. This avoids duplicating a left row with multiple matches.|SELECT name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id=c.id)`,
    cte: `Correlated subqueries|A correlated subquery refers to a column from its outer query.|SELECT name, (SELECT COUNT(*) FROM orders o WHERE o.customer_id=c.id) AS n FROM customers c`,
  },
);

const db = track(
  "dbms",
  "Database Management Systems",
  `
models|Data Models & ERDs|plans
Entities, attributes & cardinality|Model objects and ask how many of each can be connected. Draw an entity relationship diagram before choosing tables.|One customer may place many orders. Each order references one customer.
Keys & relationships|A candidate key is a minimal unique identifier. Choose one primary key and enforce relationships with foreign keys.|A junction table maps many students to many courses.
How would you prevent duplicate enrollment?|Identify the pair that must be unique.|A composite key on student_id and course_id allows multiple courses but blocks duplicate enrollment.

normal|Normalization|join
Functional dependencies & normal forms|1NF keeps values atomic within the model. 2NF removes partial dependencies of non-key attributes. 3NF addresses transitive dependencies on keys.|Store a department name once in Departments and reference its ID from Employees.
BCNF, 4NF & decomposition|In BCNF every nontrivial determinant is a superkey. Fourth normal form also addresses independent multivalued dependencies.|Separate independent employee skills and languages to avoid generating every pair.
Why check for a lossless join?|Consider rejoining decomposed tables.|The join must reconstruct exactly the original relation without inventing extra rows.

transactions|ACID & Isolation|stack
Atomicity, consistency, isolation & durability|A transaction should commit as a unit, preserve rules, isolate concurrent work as promised and survive a crash once durable.|A balance transfer includes both debit and credit.
Isolation anomalies|A dirty read sees uncommitted data. A non-repeatable read sees one row change. A phantom changes which rows match a predicate.|Serializable isolation requires results equivalent to some serial execution.
What is a lost update?|Two clients read the same old value.|Both write changes based on that value, and one overwrites the other. An atomic update or version check can prevent this.

storage|Storage & Indexes|trees
Pages, B+ trees & hash indexes|B+ trees support ordered scans. Hash indexes specialize in equality lookups. Both consume storage and add write cost.|A date range benefits from an ordered index.
Row vs column stores|Row stores keep a record together. Column stores let analytical scans read only needed attributes.|Summing a single column across millions of events favors columnar storage.
Why can an index slow inserts?|Consider what else must change with a row.|Every affected index needs a new entry, sometimes requiring extra page writes or splits.

design|Schema Design|dp
Integrity constraints & cascades|Place invariants in the database when multiple applications can write the same data.|Use RESTRICT to prevent removing a referenced account.
Denormalization|Duplicate selected information when read costs justify the maintenance burden. Define how updates propagate.|A cached comment count must reflect additions and deletions.
How can you preserve historical prices?|The catalog price can change.|Store the agreed unit price on each order line at purchase time.

locking|Concurrency & Recovery|linked
Locks, deadlocks & MVCC|Locks coordinate conflicting operations. Multiversion concurrency control lets readers use snapshots while writers produce newer versions.|Taking account locks in sorted order helps avoid cycles.
Write-ahead logging & checkpoints|Persist log records before the affected data pages. Checkpoints bound recovery work.|After a crash, committed changes may need to be replayed.
Why can a transaction need a retry under serializable isolation?|Look for a conflicting read and write set.|A database may abort one transaction when concurrent effects cannot be serialized safely.

nosql|NoSQL & Replication|graphs
Document, key-value & graph databases|Pick a data model from the access patterns, update boundaries and query requirements.|A document store can retrieve one nested product record in a single read.
Partitioning & replication|Partitioning divides ownership of data. Replication maintains copies. They solve different capacity and availability problems.|A read replica may lag the primary immediately after a write.
Why is a timestamp-only partition key risky for event ingestion?|Where do current writes land?|All recent writes may hit one partition. Distributing by tenant or a bucket can spread the load.
`,
);
const os = track(
  "os",
  "Operating Systems",
  `
kernel|Kernel & System Calls|stack
User mode & kernel mode|The kernel mediates hardware access. A system call requests a privileged service through a defined interface.|Reading a file can enter the kernel, even if its data is already cached.
Interrupts & context switches|Interrupts report events. A context switch saves one execution context and restores another.|A timer interrupt can cause the scheduler to choose a different thread.
Does every system call switch to another process?|Distinguish privilege from scheduling.|No. The same thread can enter kernel mode and return without giving up the CPU.

process|Processes & Threads|linked
Address spaces, fork & exec|A process owns an address space and resources. Threads within a process share memory but have distinct stacks and registers.|On Unix, fork creates a child and exec replaces its program image.
IPC, zombies & orphans|Processes communicate through pipes, sockets or shared memory. Parents collect exit status using wait.|A zombie has exited but still has an uncollected status.
Why does shared memory need synchronization?|Two writers can overlap.|A read-modify-write sequence can lose an update unless writers coordinate.

memory|Virtual Memory|dp
Paging, page tables & TLB|Translate virtual pages to physical frames. A translation lookaside buffer caches recent translations.|A TLB miss can require a page table walk without any disk I/O.
Page faults & replacement|Demand paging loads data as needed. FIFO evicts the oldest page, while LRU favors recently accessed pages.|A working set larger than available memory can cause thrashing.
Is a page fault always an error?|Think about demand allocation.|No. A valid first access can allocate a page or load it from backing storage.

sync|Synchronization|graphs
Mutexes, semaphores & condition variables|Use a mutex for mutually exclusive access, a semaphore to count permits and a condition variable to wait for a predicate.|A pool of five connections can use five permits.
Producer-consumer & readers-writers|Protect shared state and check wait conditions inside loops. Define fairness to prevent starvation.|A consumer waits while the queue is empty, then removes one item while holding the lock.
Why wait in a loop?|A wake-up offers a chance to recheck.|Another thread may have consumed the item first, or the wake-up may be spurious.

schedule|CPU Scheduling|rank
FCFS, SJF & round robin|First-come first-served preserves arrival order. Shortest job first favors short bursts. Round robin divides time into quanta.|An excessively short time slice increases context switching.
Priority, aging & metrics|Aging raises the priority of waiting work. Response time measures the delay until first service.|A job arriving at 2 and finishing at 9 has turnaround time 7.
A job uses 4 CPU units over 7 elapsed units with no I/O. How long did it wait?|Subtract running time.|It waited for 3 time units.

files|Files & I/O|plans
File systems, inodes & links|A directory maps names to file metadata. Hard links reference the same inode. Symbolic links contain a path.|Removing one hard link can leave the other fully usable.
Fragmentation & allocation|Internal fragmentation wastes space inside a block. External fragmentation leaves small gaps between allocated ranges.|A 1 KB file in a dedicated 4 KB block leaves space unused.
When is a deleted file’s storage released on Unix?|Check names and open handles.|Normally after the last directory link and final open reference are gone.

deadlock|Deadlocks & Liveness|recursion
Coffman conditions|Mutual exclusion, hold and wait, no preemption and circular wait must coexist for deadlock under the standard model.|A holds X while waiting for Y, and B holds Y while waiting for X.
Prevention, avoidance & detection|Ordering locks prevents cycles. Banker’s algorithm checks whether granting a request leaves a safe sequence.|A detection strategy may instead find cycles and cancel selected work.
How does starvation differ from deadlock?|Can other work proceed?|Starvation lets others progress while one participant is repeatedly denied service. Deadlocked participants cannot progress.
`,
);
const networks = track(
  "networks",
  "Computer Networks",
  `
layers|OSI & TCP/IP|stack
Layers & encapsulation|A message travels through application, transport, network and link responsibilities. Each layer adds information for its peer.|An HTTP message can ride in TCP segments carried by IP packets inside Ethernet frames.
Switches vs routers|A switch forwards local frames using MAC addresses. A router forwards packets between networks using IP prefixes.|A home router connects a local subnet to an upstream network.
Which address changes on a typical routed hop?|Think about the next local link.|The link-layer addresses change. IP endpoints generally remain unless address translation occurs.

ip|IP & Subnetting|arrays
IPv4, IPv6 & CIDR|The prefix length counts network bits. A longer prefix selects a smaller range.|An IPv4 /24 contains 256 addresses. A /26 contains 64.
ARP, DHCP & NAT|ARP resolves local IPv4 neighbors. DHCP assigns network configuration. NAT rewrites addresses and often ports at a boundary.|A laptop uses its default gateway’s link address to reach remote networks.
How many /26 networks fit into a /24?|Count the two additional prefix bits.|Four equal subnets, each with 64 addresses.

transport|TCP & UDP|linked
Handshake, sequence numbers & reliability|TCP establishes state with SYN, SYN-ACK and ACK. Acknowledgements and retransmissions deliver an ordered byte stream.|One application write can arrive across multiple reads.
Datagrams & QUIC|UDP preserves message boundaries and does not guarantee delivery. QUIC builds reliable independent streams over UDP.|HTTP/3 runs over QUIC.
Why must TCP applications define message framing?|Consider two adjacent writes.|TCP preserves byte order but has no application message boundaries. A length prefix or delimiter can separate messages.

http|HTTP & HTTPS|binary
Methods, status codes & idempotency|GET retrieves a representation. PUT usually replaces the addressed resource. Idempotence means repetition has the same intended effect.|201 indicates creation and 404 indicates that the requested resource was not found.
HTTPS & browser connections|HTTPS protects HTTP communication with TLS. Use platform certificate verification and standard high-level clients.|Browsers can reuse a connection for multiple requests.
What is the difference between 401 and 403?|Consider identity and permission separately.|401 asks for valid authentication. 403 means the server refuses the requested action.

dns|DNS & Routing|trees
Name resolution|A recursive resolver can consult root, top-level domain and authoritative servers. Cache lifetimes are controlled by TTLs.|A records return IPv4 addresses. AAAA records return IPv6 addresses.
Forwarding & longest prefix|Among matching network routes choose the most specific prefix first.|A matching /24 beats a matching /16.
Why can two clients see different DNS responses after a change?|Check cache lifetime.|Their resolvers may have cached different versions at different times.

latency|Performance & Control|window
Flow vs congestion control|Flow control protects the receiver. Congestion control adapts sending to network conditions.|An available receiver can still be on a congested network path.
Latency, throughput & loss|Latency measures time and throughput measures delivered data per time. A path may have high capacity and high delay.|A 100 Mbps path with a 0.1 s round trip has a bandwidth-delay product of 10 megabits.
Why can small requests be slow on fast links?|Consider how many round trips are needed.|Connection setup and sequential dependencies can dominate the transfer time.

realtime|Real-Time Protocols|graphs
Polling, SSE & WebSockets|Polling periodically asks for updates. Server-sent events stream from server to client. WebSockets allow messages in both directions.|Use SSE for a simple live score feed and consider WebSockets for interactive chat.
HTTP versions|HTTP/2 multiplexes streams over TCP. HTTP/3 uses QUIC to avoid transport-wide ordering stalls across streams.|Loss on one independent QUIC stream need not block delivery on another.
How would a live feed recover missed events?|Remember a position in the stream.|Give events IDs. On reconnect, request events after the last processed ID or fetch a fresh snapshot.
`,
);

const oop = track(
  "oop",
  "OOP & Low-Level Design",
  `
classes|Classes & Objects|arrays
Objects, state & identity|A class describes shared behavior and structure. An object has its own identity and state.|Two carts may contain identical items but belong to different sessions.
Constructors & invariants|Require valid state during creation and protect it during every update.|A quantity value object rejects negative values.
What is the difference between a class member and an instance member?|Count how many copies exist.|A static member belongs to the class. An instance field belongs to a particular object.

pillars|OOP Principles|trees
Encapsulation & abstraction|Expose useful operations and hide the details needed to keep state consistent.|A wallet offers withdraw(amount) and checks available funds internally.
Inheritance & polymorphism|An implementation can be substituted wherever its contract is expected. Composition delegates behavior to another object.|Different delivery methods implement the same shipping quote operation.
When should you prefer composition?|Can the behavior change independently?|Use a collaborator when the object needs a capability that can vary independently of its identity.

interfaces|Interfaces & Dispatch|join
Interfaces vs abstract classes|An interface describes a capability. An abstract base class can share implementation and internal state among related types.|Several unrelated classes can implement Comparable.
Overloading vs overriding|Overloading supplies different parameter signatures. Overriding replaces inherited behavior for a compatible subtype.|In Java an overridden instance method dispatches using the runtime object.
How would you support different notification channels?|Separate client code from concrete implementations.|Define a send operation and inject a channel implementation such as email or push.

solid|SOLID & Coupling|linked
Single responsibility, open-closed & substitution|Keep reasons to change together. Support extensions through stable contracts and preserve caller expectations in subtypes.|A rate calculator can accept new pricing rules without editing invoice output.
Interface segregation & dependency inversion|Define small capabilities and let higher-level policy depend on abstractions.|A report generator needs a read interface without administrative write operations.
How would you unit-test a service that reads the current time?|Remove the hidden dependency.|Inject a clock. Tests can provide a fixed instant.

creation|Creational Patterns|stack
Factory, builder & prototype|Factories select implementations. Builders assemble complex configurations. Prototypes create objects from an existing instance.|A document builder can collect optional sections before validating the final document.
Singleton trade-offs|Single instance control can introduce global mutable state and make dependencies hard to replace.|Prefer explicit application-scoped dependencies for shared configuration.
Which pattern fits a multi-step object with optional fields?|Construction has several stages.|A builder can collect fields and validate required values at build time.

patterns|Design Patterns|graphs
Adapter, decorator & facade|An adapter converts interfaces, a decorator adds behavior and a facade offers one simpler entry point.|Wrap a data reader with a caching decorator.
Strategy, state & observer|Strategy replaces a policy. State changes behavior with lifecycle. Observer publishes updates to listeners.|A cart can apply a discount strategy and notify listeners when totals change.
What lets a caller switch sorting policies at runtime?|Separate the choice from the caller.|Use a strategy interface or a function parameter.

cases|LLD Interview Cases|dp
UML, parking lot & library|Clarify use cases, model entities and responsibilities, then draw class relationships and sequence diagrams.|Separate a parking spot, a ticket and the pricing policy.
Elevators, booking & concurrency|Model legal state transitions and identify operations that require atomic updates.|A seat can go from available to held to booked. Hold expiry returns it to available.
How do you avoid selling the same seat twice?|Do not separate the availability check from the claim.|Use an atomic conditional update or a transaction with an appropriate uniqueness constraint.
`,
);
const system = track(
  "system",
  "System Design",
  `
requirements|Requirements & Scale|bigo
Functional requirements & SLOs|Clarify users, operations, consistency expectations, latency percentiles and availability targets before drawing services.|A chat service may prioritize timely delivery and ordering within one conversation.
Capacity estimation|Estimate request rate, payload size, storage growth and peak load. State every assumption.|8.64 million requests per day average 100 requests per second.
Why estimate peak traffic separately?|Compare midnight with a major launch.|The average can hide bursts that saturate queues and connection pools.

traffic|Scaling & Load Balancing|graphs
Horizontal vs vertical scaling|A larger machine simplifies coordination. Additional instances distribute load and introduce routing concerns.|Stateless API workers can be added behind a load balancer.
Proxies, gateways & balancing|A reverse proxy routes requests. A gateway can also apply policy and quotas. Choose a balancing rule with request duration in mind.|Least connections may help when requests have very different lifetimes.
What happens when one worker fails?|Consider traffic routing and state.|Stop sending new traffic to the failed worker, preserve required state elsewhere and retry only safe operations.

data|Distributed Storage|plans
Sharding & consistent hashing|Choose keys that spread work while keeping common queries affordable. Consistent hashing limits reassignment when membership changes.|Partitioning only by a very large customer can create a hot shard.
Replication & consistency|Synchronous replicas can increase write latency. Asynchronous replication may serve stale reads.|After saving a profile, read from the primary for read-your-writes consistency.
What can go wrong with a read replica immediately after a write?|Consider propagation time.|A read may return an old value because the write has not arrived yet.

async|Queues & Streaming|stack
Message queues & pub/sub|A work queue assigns a job to a consumer. A publication may go to multiple independent subscribers.|Order creation can trigger inventory and notification subscribers.
Retries, idempotency & backpressure|Bound retries, use delayed backoff and make duplicate delivery safe. Limit producers when consumers fall behind.|A stable job ID can prevent duplicate processing.
Why might a job run twice?|Consider a crash after success.|The worker can finish a side effect and crash before acknowledging the message. Deduplicate by a stable key.

cache|Caching & CDN|heap
Cache-aside, write-through & TTL|On a miss, cache-aside reads from storage and fills the cache. Decide when entries expire or are invalidated.|A short TTL bounds ordinary staleness for frequently updated profile data.
CDN & cache stampedes|Edge caches serve popular objects nearby. Coalesce identical requests when a popular key expires.|One worker refreshes an expired value while others await its result.
How do you improve a slow read-heavy service?|Measure repeated reads before deciding.|Cache high-reuse data, track hit rates and define invalidation before rollout.

consistency|Reliability & Consensus|linked
CAP, quorums & leader election|During a network partition, a distributed service may have to choose between answering every request and preserving linearizable behavior.|A majority-backed leader can reject writes from an isolated minority.
Timeouts, circuit breakers & monitoring|Bound waits, stop repeatedly calling an unhealthy dependency and monitor error rate, latency, traffic and saturation.|A recommendations outage can fall back to popular items.
How can retries amplify a failure?|Consider multiple layers retrying.|Retries at every layer multiply load. Put retries at one appropriate layer with a bounded budget.

cases|HLD Interview Cases|trees
URL shortener & rate limiter|Choose a unique short ID, index the destination, estimate reads and cache popular redirects. A token bucket permits bounded bursts.|A bucket with ten available tokens can admit ten immediate requests.
Chat, feeds & file storage|Decide where to store history, how to order updates, and which work can run asynchronously.|Large media objects can go in object storage while metadata and permissions stay in a database.
Why might fan-out on write be expensive for celebrity posts?|Count recipient updates.|One post could trigger millions of writes. A hybrid can merge high-fan-out authors at read time.
`,
);
const language = track(
  "languages",
  "Programming Languages",
  `
concepts|Programming Basics|arrays
Types, control flow & functions|Specify inputs and output types, then trace branches and loop invariants. Be explicit about mutation and error cases.|A minimum function needs a defined behavior for an empty list.
Value, reference & lifetime|Distinguish copying a value from copying access to a shared object. Lifetime determines when the object is valid.|Two names can reference one list, so mutation through one is visible through the other.
What does a shallow copy share?|Consider nested collections.|The outer container is new but nested objects may still be shared.

cpp|C & C++|pointers
Pointers, references & RAII|Pointers hold addresses. A reference aliases an object. Resource acquisition is initialization ties cleanup to object lifetime.|A scoped lock releases its mutex when the guard is destroyed.
STL, iterators & move semantics|Use vector for contiguous storage and ordered or unordered maps for key lookup. Moving can transfer ownership of resources.|A vector reallocation invalidates existing pointers and iterators to elements.
Why avoid a pointer to a returned local variable?|Consider lifetime after the function exits.|Its automatic storage ends when the function returns. Return a value or an appropriate owning object instead.

java|Java & JVM|stack
JVM, garbage collection & exceptions|Java bytecode runs on a JVM. Garbage collection recovers unreachable memory. Close external resources explicitly.|Try-with-resources closes a file even when processing throws.
Collections, generics & streams|List preserves sequence, Set enforces uniqueness and Map associates keys with values. Generics express element types.|A HashSet relies on compatible equals and hashCode implementations.
Why avoid mutable map keys?|Imagine changing the field used by hashCode.|The entry may be stored in a different bucket from where a later lookup searches.

python|Python|linked
Lists, tuples, dicts & sets|Lists are mutable sequences. Dictionary keys require stable hash and equality behavior. Tuples are immutable containers.|A tuple containing a list cannot be used as a dictionary key.
Iterators, generators & decorators|Yield produces values lazily. A decorator wraps a callable to add behavior.|A generator can process a large file one line at a time.
Why use None instead of a list as a default argument?|Check when defaults are evaluated.|A mutable default is created once and reused across calls. Create a fresh list inside the function.

memory|Memory & Ownership|dp
Allocation & object lifetime|Stack frames hold call-specific state. Dynamic allocation supports data whose lifetime extends beyond a call.|A container may manage a dynamic backing array through an object with automatic lifetime.
Copy constructors & smart pointers|Define whether copying shares data or creates independent ownership. Use unique ownership when possible.|A weak reference can break a cycle of shared owners.
Why can reference counting miss unused objects?|Consider two objects that own each other.|A cycle can keep counts positive after outside references vanish.

concurrency|Async & Concurrency|recursion
Futures, thread pools & tasks|A future represents a result available later. A bounded pool limits how much work runs simultaneously.|An I/O-bound service can await network responses while serving other requests.
Race conditions & atomicity|Make shared updates atomic and consider the ordering between threads. A thread-safe container alone cannot protect every multi-step invariant.|Two separate calls to check then insert can interleave.
How do concurrency and parallelism differ?|Think about one processor.|Concurrency permits overlapping progress. Parallelism executes multiple operations at the same instant.

js|JavaScript & TypeScript|binary
Closures, scope & hoisting|A closure retains access to its lexical environment. Let and const have block scope.|A counter function can retain its private count between calls.
Event loop, promises & types|Promise reactions run as microtasks. TypeScript checks declared shapes during development, while external data still needs runtime validation.|A resolved promise callback normally runs before a zero-delay timer in the same browser task.
Why does await not block the whole page?|Consider who schedules the continuation.|It suspends the async function while other scheduled work can proceed.
`,
);
const web = track(
  "web",
  "Web & API Development",
  `
web|Web Fundamentals|graphs
DOM, HTML & accessibility|Choose semantic elements with keyboard behavior and visible focus. Associate controls with labels.|A button supports activation by keyboard without custom key handling.
CSS layout & responsiveness|Use flexible sizes, a clear content hierarchy and breakpoints where the layout stops fitting.|Grid handles cards in rows and columns. Flexbox aligns actions in a toolbar.
Why use a label instead of only a placeholder?|Imagine entering a value.|The label stays visible and gives assistive technology a stable accessible name.

ui|Frontend & React|trees
Components, props & state|Keep shared state with its nearest common owner. Derive display values directly when possible.|A cart total can be computed from line items.
Hooks, effects & rendering|Use effects to synchronize with external systems. Clean up subscriptions and timers when dependencies change.|Cancel a stale search request when a new query replaces it.
Why use stable list keys?|Consider reordering stateful rows.|Keys preserve the identity of each item across insertions and moves.

api|REST & GraphQL|linked
Resources, pagination & versioning|Model resources with stable identifiers. Cursor pagination needs a deterministic ordering and tie breaker.|Paginate messages by timestamp followed by message ID.
REST, GraphQL & gRPC|REST uses resource-oriented operations. GraphQL lets callers select fields. gRPC uses typed service definitions.|A mobile feed may request only a small selection of profile fields.
Why is offset pagination unstable during inserts?|Rows can shift between requests.|New rows before the offset can cause duplicates or skips. A cursor anchored to a stable key helps.

back|Backend Services|stack
Validation, middleware & errors|Validate input at the service boundary. Use middleware for common request handling and consistent error reporting.|Reject a negative page size before calling the data layer.
Connection pools & background jobs|Bound shared resources. Move slow work outside the request path when immediate completion is unnecessary.|An export endpoint can return a job ID and expose progress separately.
What if all database connections are busy?|Consider queued work and deadlines.|Use a bounded wait and return a clear overload response rather than allowing unbounded waiting.

browser|Browser Performance|bigo
Rendering & Core Web Vitals|Measure main content loading, layout stability and interaction responsiveness. Optimize from a trace.|Reserve image dimensions before loading to reduce layout shift.
Caching & code splitting|Cache versioned assets and load expensive features on demand.|Download a large query engine only when a user opens the SQL playground.
How do you investigate a slow page?|Split network and rendering time.|Measure resource requests, long tasks and layout costs, then verify the effect of one change at a time.

auth|Identity & Access|plans
Sessions, cookies & tokens|Treat authentication as identity verification and authorization as permission checking. Prefer established libraries.|A signed-in user may read their own notes but still lack permission to edit another account.
OAuth & OpenID Connect|OAuth delegates access to resources. OpenID Connect adds an identity layer for sign-in.|A calendar app may request read-only access to events.
Where should permission checks be enforced?|Can a client decide what data a server returns?|Enforce access in the backend for each resource and action. UI visibility is a usability aid.

delivery|API Quality|rank
Contracts & testing|Define success and error response shapes. Check compatibility before changing public fields.|A contract test verifies that existing clients can still parse the response.
Observability & request tracing|Use structured logs, metrics and trace IDs to follow requests across services. Exclude sensitive fields.|A request ID connects a slow browser request with a database call.
How should an API evolve without breaking clients?|Consider clients that update slowly.|Add compatible fields, version breaking changes and offer a documented migration period.
`,
);

const engineering = track(
  "engineering",
  "Git, Testing & DevOps",
  `
git|Git Fundamentals|graphs
Working tree, staging & commits|A commit records a snapshot of staged changes. Inspect the diff before staging and the staged diff before committing.|A modified file can have staged and unstaged changes at once.
Branches, merge & rebase|A merge preserves branch history. Rebase recreates commits on another base. Coordinate before rewriting shared history.|Rebase a private branch to replay its work after updated upstream commits.
How do you undo a shared commit while preserving history?|Consider an inverse change.|A revert records a new commit that reverses the selected changes.

testing|Software Testing|dp
Unit, integration & end-to-end tests|Test local decisions in isolation, component boundaries together and critical user journeys in a browser.|Verify an input parser, a database round trip and a saved note after page reload separately.
Test doubles & boundaries|Use stubs for controlled answers and mocks for relevant interactions. Include empty, boundary and invalid cases.|A fake clock makes due dates deterministic.
What should a regression test demonstrate?|Think about the original bug.|It should reproduce the failure before the fix and verify the intended behavior afterward.

linux|Linux & Shell|stack
Paths, processes & permissions|Understand working directories, ownership and read, write and execute permissions. Each process has its own environment.|A directory needs execute permission to traverse it.
Pipes & exit codes|A pipe connects standard output to another command’s standard input. Check errors separately.|A log filter and a counter can form a pipeline.
Why separate standard error from output?|Consider downstream consumers.|Diagnostics should not be mistaken for normal records by the next program.

delivery|CI/CD & Releases|linked
Build pipelines|Install pinned dependencies, run checks and package an immutable artifact for each release.|Promote the same tested artifact from staging to production.
Canary & blue-green rollout|A canary exposes a fraction of traffic. Blue-green keeps two environments available for switching.|Stop a rollout when the error rate exceeds a defined budget.
Why plan database changes separately from application rollback?|Think about mixed application versions.|Old code may run against a new schema. Use compatible expansions before removing fields.

quality|Software Engineering|recursion
SDLC, Agile & Scrum|Break work into small increments with observable acceptance criteria. Review results and adapt plans.|A story can specify that a saved note survives refresh.
Code review & refactoring|Keep behavior unchanged during refactoring. Use tests to protect the public contract.|Extract a pure calculation from a UI component and test it independently.
What makes a change easy to review?|Think about reviewer context.|Give it one clear purpose, describe trade-offs and show the checks that substantiate it.

containers|Containers & Cloud|plans
Docker images & containers|An image packages a filesystem and configuration. Running containers add process state and a writable layer.|Use a persistent volume for data that must outlive a container.
Kubernetes & scaling|Pods run workloads. Deployments reconcile replicas and Services provide stable network access.|A readiness check keeps a warming instance out of the traffic pool.
Why separate configuration from the image?|Consider promotion across environments.|The same build can run with environment-specific settings without rebuilding it.

debug|Debugging & Operations|binary
Logs, metrics & traces|Use metrics to identify a change, traces to locate latency and logs to inspect individual events.|An increased p99 can expose a slow dependency hidden by the mean.
Profiling & incident response|Reproduce, measure, isolate and verify. During an incident, limit impact before investigating root causes.|A rollback can stabilize traffic while engineers compare release profiles.
What distinguishes a useful alert?|Think about what the responder can do.|It should signal meaningful impact and point to an actionable first investigation.
`,
);
const interview = track(
  "interview",
  "Interview & Project Prep",
  `
intro|Tell Your Story|arrays
Introduction & role fit|Prepare a short narrative connecting your current focus, one relevant achievement and the work you want to do.|An engineering student can connect a course project to a specific part of the job.
Resume walkthrough|Be able to explain every listed technology and quantify outcomes only when you have evidence.|If you list a caching improvement, know how you measured it.
How would you introduce yourself in a minute?|Choose a relevant example.|Describe your current focus, one concrete contribution and why this role fits your next step.

coding|Coding Interviews|binary
Clarify & plan|Ask about input bounds, duplicates, ordering and expected output. State a baseline solution before optimizing.|For pair sum, ask whether the input is sorted and whether indices must be returned.
Explain & test|State an invariant, trace a small example and analyze time and auxiliary space.|Check empty input, duplicates and a case where no solution exists.
What do you do when stuck?|Expose your reasoning in manageable pieces.|Return to the baseline, identify repeated work and ask whether a constraint would remove it.

projects|Project Deep Dive|graphs
Architecture & ownership|Draw the system boundary, request path and data model. Separate personal contributions from team work.|Explain how a note flows from the editor to storage and back after refresh.
Trade-offs & lessons|Describe a design decision, its constraints, consequences and evidence that would change your choice.|Local storage simplifies a prototype but requires a migration for multi-device sync.
What would you improve next?|Name a real constraint.|Prioritize one improvement, state the expected user benefit and explain how you would verify it.

star|Behavioral & HR|rank
STAR answers|Structure a real example around situation, task, action and result. Spend most time on actions you took.|Choose a deadline conflict and describe what you prioritized and why.
Feedback & conflict|Explain competing goals fairly. Describe how you listened, tested assumptions and reached a decision.|A small experiment can resolve a disagreement about performance.
How do you discuss a mistake?|Choose an honest example.|Take responsibility, describe the repair and explain the concrete change that prevents repetition.

aptitude|Aptitude & Reasoning|bigo
Ratios, percentages & averages|Track the base of each percentage. Combine group averages using group sizes.|A 20% rise then a 20% fall leaves 96% of the original value.
Time, work & speed|Express contributions as rates in consistent units. Add independent work rates.|If two workers finish alone in 3 and 6 hours, together they take 2 hours.
Why can averaging two average speeds be wrong?|Compare time spent at each speed.|The overall speed is total distance divided by total time. The arithmetic mean works for equal durations.

mock|Mock Interviews|window
Timed rounds|Set a real time limit, talk through your approach and reserve time for testing. Record where you needed hints.|For a 40-minute round, reserve the final five minutes to test and discuss complexity.
Mistake log|Write the symptom, root cause and a test you will use next time. Turn that test into a review card.|An off-by-one error can become a one-element binary search question.
What should you review after a mock interview?|Separate reasoning from implementation.|Identify the first point you got stuck and prepare one focused exercise to practice it.

closing|Questions & Follow-Up|linked
Questions for the team|Ask how work is prioritized, how quality is measured and how new engineers receive feedback.|Ask for a recent technical trade-off and why the team chose it.
Offer comparison|Compare responsibilities, mentorship, compensation structure, location and growth using the same criteria.|Keep guaranteed compensation and variable pay separate.
How do you assess expectations for a role?|Ask about observable outcomes.|Ask what a successful first three months would look like and how the team measures that success.
`,
);
export const curriculum = [
  dsa,
  sql,
  db,
  os,
  networks,
  oop,
  system,
  language,
  web,
  engineering,
  interview,
];
