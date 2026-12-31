export type Point = { x: number; y: number };
export type Topic = Point & {
  id: string;
  title: string;
  color: string;
  lessons: string[][];
  problems: string[][];
  custom?: boolean;
  art?: string;
};
export type Edge = {
  id: string;
  from: string;
  to: string;
  label: string;
  related?: boolean;
};
export type Subject = {
  id: string;
  title: string;
  topics: Topic[];
  edges: Edge[];
};
export const colors = ["lilac", "yellow", "blue", "rose", "mint", "peach"];
export const W = 248,
  H = 142,
  DX = 350,
  DY = 208;
function topic(
  id: string,
  title: string,
  color: string,
  c: number,
  r: number,
  sections: string,
  practice: string,
): Topic {
  const split = (s: string) =>
    s
      .trim()
      .split("\n")
      .map((line) => line.split("|"));
  return {
    id,
    title,
    color,
    x: c * DX,
    y: r * DY,
    lessons: split(sections),
    problems: split(practice),
  };
}
function edge(from: string, to: string, label: string): Edge {
  return { id: from + "-" + to, from, to, label };
}
export const dsa: Subject = {
  id: "dsa",
  title: "Data Structures & Algorithms",
  topics: [
    topic(
      "arrays",
      "Arrays & Hashing",
      "lilac",
      0,
      0,
      `
Array indexing|An array keeps items in order. Use a zero-based position when you already know where to look. Reading one position is O(1). Looking for a value without an index can take O(n).|For prices = [5, 2, 7, 4], prices[2] is 7. Inserting 9 at index 1 requires shifting 2, 7 and 4.
Membership with sets|A hash set records which values you have seen. Reach for it when the question asks about duplicates or membership. Lookup is O(1) on average.|Scan [4, 2, 4]. Insert 4 and 2. The last 4 is already in the set, so you can stop.
Frequency maps|Use a hash map to associate each key with a count, index or other value. After processing i items, the counts should describe exactly that prefix.|Count the letters in “level”. The result is l → 2, e → 2, v → 1. Only v occurs once.
Pair sum|Instead of trying every pair in O(n²), look for target − x in a map of earlier values. Store x after checking, so the current position cannot pair with itself. This costs O(n) expected time and O(n) extra space.|For [5, 2, 7, 4] and target 12, the map contains 5 → 0 when 7 arrives. Return [0, 2]. A lone [6] must fail for target 12.`,
      `First repeat|Which value repeats first while scanning [9, 2, 5, 2, 9] from the left? Explain the extra space.|Add each new value to a set.|2. It is already present at index 3. The set holds at most n values, so auxiliary space is O(n).
Pair of prices|Find two different indices totaling 10 in [5, 3, 5, 7]. Return the first match encountered in a left-to-right scan.|Store the index of each previous value. Look up 10 − x before adding x.|[0, 2]. The first 5 is stored. The second 5 finds the first. Expected O(n) time and O(n) space.
Anagram check|Can “silent” be rearranged to form “listen”? Describe a linear-time approach.|Compare character frequencies.|Yes. Count letters in the first string, then decrement for the second. All counts reach zero.`,
    ),
    topic(
      "pointers",
      "Two Pointers",
      "yellow",
      -1,
      1,
      `
Opposite ends|Use two indices for a sorted pair search or a symmetric comparison. They bound the part that might still contain the answer. Moving at least one index each turn limits the work to O(n).|In [1, 3, 4, 6, 10], target 9, 1 + 10 is too large. Every other partner for 10 is at least 1, so discard 10.
Sorted pair sum|Try all pairs in O(n²), or use order to discard one endpoint each turn in O(n) time and O(1) space. Stop at L = R so you never reuse an element.|[3, 1, 2] is unsorted. Moving inward for target 3 can miss the pair 1 + 2. Sort first if allowed, or use a map to preserve original indices.
Read and write pointers|One pointer reads each item. The other marks the first free slot after the kept prefix. This works for stable in-place filtering.|Remove zeroes from [0, 4, 0, 7]. Write 4 at 0 and 7 at 1. The kept prefix is [4, 7].`,
      `Pair on a budget|Which indices in [1, 4, 6, 8, 9] add up to 12? Use constant extra space.|If the total is small, increase L. Otherwise decrease R.|1 and 3. The sums are 10, 13, 12. O(n) time and O(1) space.
Mirror word|How can you determine if “radar” is a palindrome without reversing it?|Compare the first and last remaining letters.|Match r with r, then a with a. The pointers meet at d. The word is a palindrome.`,
    ),
    topic(
      "stack",
      "Stacks & Queues",
      "blue",
      0,
      1,
      `
The stack|Last in, first out. Push an item when work starts and pop it when the matching work ends. A stack models nesting and undo history.|Push A, then B. Pop returns B and leaves A.
Matching brackets|The stack contains unmatched opening brackets in order. A closer must match the top. Check for an empty stack before reading it. One pass takes O(n) time and O(n) space. Repeatedly removing adjacent pairs can take O(n²).|In ([)] the ) arrives while [ is on top. Stop immediately. Counting bracket types alone misses this error.
The queue|First in, first out. Use a deque for constant-time operations on both ends. A queue preserves arrival order in a task scheduler or breadth-first search.|Enqueue A, B, C. Dequeue returns A. The next task is B.
Monotonic stacks|Keep candidate indices in decreasing value order. A larger value resolves all smaller candidates at the top. Each item is pushed and popped at most once.|For [2, 1, 4], the 4 is the next larger value for both 1 and 2.`,
      `Check the nesting|Is {([])} valid? Show the stack after the first four characters.|The most recent opener must match the next closer.|Yes. After {([] the stack holds { and (. The final two closers empty it.
Queue with stacks|How can two stacks simulate a queue? Explain the amortized cost.|Reverse the input stack when the output stack becomes empty.|Push to the input stack. If output is empty, move every item to output, then pop from it. Each item moves once, so the amortized cost is O(1).`,
    ),
    topic(
      "binary",
      "Binary Search",
      "rose",
      1,
      1,
      `
Sorted search|Binary search needs an ordered decision. With a sorted array you can rule out half the remaining positions by testing the middle. Sorting first generally costs O(n log n), so consider how often you will search.|To find 11 in [3, 5, 8, 11, 17], test 8. Only [11, 17] can still contain the target.
Lower bound|Find the first position whose value is at least the target. Use a half-open interval [lo, hi). Everything before lo is smaller and everything from hi onward meets the condition. This uses O(log n) time and O(1) space, versus a linear scan.|In [1, 4, 4, 4, 8], finding a 4 at index 2 is not enough. Set hi to 2 and keep looking left. The answer is 1.
Search the answer|If every feasible choice implies larger choices are feasible, binary search for the first feasible value. The cost of the feasibility test multiplies the search cost.|Given tasks [2, 3, 4] in order, can two days with a daily limit of 5 suffice? Yes, split [2, 3] and [4]. A limit of 4 fails.`,
      `First occurrence|Find the first position of 3 in [1, 3, 3, 3, 9]. Why keep searching after equality?|Equality can have another match on its left.|Index 1. Set hi = mid on equality to preserve the earliest candidate.
Insertion point|Where should 7 be inserted in [1, 2, 6, 9]?|Seek the first element greater than or equal to 7.|Index 3, immediately before 9. Return the length if all elements are smaller.`,
    ),
    topic(
      "window",
      "Sliding Window",
      "mint",
      -1,
      2,
      `
Fixed windows|Look for a contiguous block of a given length. Compute the initial sum once. Subtract the outgoing value and add the incoming one to preserve the window sum. This reduces O(nk) work to O(n) time and O(1) extra space.|For [4, −1, 2, 7, 0] with width 3 the sums are 5, 8 and 9. Initialize the best from the first sum, since all values could be negative.
Variable windows|Expand the right edge, then shrink the left until the window is valid again. This works when shrinking reliably restores the condition.|For a longest distinct substring of abba, the second b forces both a and the earlier b out. The best length stays 2.
Limits of shrinking|Sum-based shrinking depends on monotonicity. Negative numbers can lower the sum when you extend the window.|For a sum limit of 3, discarding 5 immediately in [5, −3] loses the valid length-two window.`,
      `Peak demand|What is the maximum sum of two adjacent values in [4, 1, 7, 6, 2]?|Update the previous sum using just two values.|13 from [7, 6]. The sums are 5, 8, 13, 8.
Distinct run|Find the longest substring without repeats in “pwwkew”.|Keep the last index of every character seen.|“wke” or “kew”, length 3. Move the left edge past a repeated character only if it is inside the window.`,
    ),
    topic(
      "linked",
      "Linked Lists",
      "peach",
      0,
      2,
      `
Links and traversal|Each node stores a value and a reference to its successor. Finding the kth item takes O(k) time. Inserting after a known node takes O(1).|To insert B between A and C, set B.next to C before setting A.next to B.
Reverse a chain|Save the successor before reversing each link. The previous pointer always identifies the head of the reversed prefix.|A → B → C becomes C → B → A. The first rewrite makes A.next empty.
Fast and slow|Move one pointer by two links and another by one. They meet inside a cycle or the faster pointer reaches the end.|On A → B → C → D → E the slow pointer reaches C when the fast pointer reaches E.`,
      `Middle node|Which node is returned for 1 → 2 → 3 → 4 if both pointers start at 1 and the fast pointer moves twice whenever possible?|Stop when fast or its next pointer is empty.|3, the second middle. Slow visits 1, 2, 3.
Reverse safely|Why store next before rewriting a link?|Consider the only link from the head to the suffix.|Rewriting first can disconnect the remaining nodes. Save next, point current to previous, and advance both pointers.`,
    ),
    topic(
      "trees",
      "Trees & BSTs",
      "lilac",
      1,
      2,
      `
Tree structure|A tree has a unique path from its root to each node. A leaf has no children. Height measured in edges counts the longest downward path.|A root with two leaf children has height 1.
Traversal orders|Preorder visits a node before its children, inorder visits between left and right, and postorder visits after both.|For root 5 with children 2 and 7, inorder gives 2, 5, 7. Postorder gives 2, 7, 5.
Binary search trees|With unique keys, all left descendants are smaller and all right descendants are larger. A search costs O(h), where h is the height.|Searching for 7 from 5 moves right. In a skewed tree the search can visit all n nodes.
Level order|Use a queue to visit nodes by distance from the root. Save the queue length before processing a level.|If the queue begins with 2 and 7, process both before starting any of their children.`,
      `Inorder output|What is the inorder traversal of a BST containing 9, 4, 8 and 1?|Visit the left subtree before the root.|1, 4, 8, 9. Inorder traverses a BST in sorted order.
Validate a BST|Can a root of 8 have a left child 4 whose right child is 10?|Carry ancestor bounds down the tree.|No. All nodes in the left subtree must be smaller than 8.`,
    ),

    topic(
      "prefix",
      "Prefix Sums",
      "blue",
      -1,
      3,
      `Running totals|Start with a zero. Each prefix stores the sum of values before its index.|[2, 3, 1] becomes [0, 2, 5, 6].
Range queries|Subtract two prefixes for a half-open range [l, r). After O(n) preprocessing each query costs O(1).|For [2, 3, 1], the sum of [1, 3) is 6 − 2 = 4.`,
      `Range total|Sum indices 1 through 3 inclusive of [2, 7, 5, 8, 1] using two prefix values.|Use the prefix just after index 3.|22 − 2 = 20.`,
    ),
    topic(
      "recursion",
      "Recursion",
      "rose",
      0,
      3,
      `Base case|Each call should move toward a smaller instance and eventually return directly.|factorial(0) = 1. For n > 0 use n × factorial(n − 1).
Call stack|Suspended calls retain their local state. A chain of n calls typically needs O(n) stack space.|factorial(3) waits for factorial(2), then multiplies the returned 2 by 3.`,
      `Unwind a call|What does f(3) return if f(0) = 0 and f(n) = n + f(n − 1)?|Expand the recurrence.|3 + 2 + 1 + 0 = 6.`,
    ),
    topic(
      "heap",
      "Heaps & Priority Queues",
      "yellow",
      1,
      3,
      `Heap order|In a min-heap every parent is at most its children. The root gives the smallest element in O(1). Insertion and removal cost O(log n).|[1, 5, 3] is a valid min-heap even though 5 comes before 3.
Top k|Maintain a min-heap of k items. Replace its root only when a larger candidate appears.|For the two largest of [5, 1, 8], replace 1 with 8.`,
      `Third largest|After processing [6, 1, 8, 2, 7], what is at the root of a min-heap retaining the three largest values?|Keep only three candidates.|6. The retained values are 6, 7 and 8.`,
    ),
    topic(
      "greedy",
      "Greedy & Intervals",
      "peach",
      -1,
      4,
      `Sort intervals|Sort by start time when merging overlapping intervals. Extend the current end to the larger end.|[1, 5] and [2, 3] merge to [1, 5].
Earliest finish|To maximize the number of non-overlapping meetings, take the earliest finishing compatible meeting. This leaves the most remaining time.|For [1, 5), [2, 3), [3, 4), choose the last two.`,
      `Meeting room|Can one room host [1, 3), [2, 4), [4, 6) without dropping any meetings?|Check consecutive starts against prior ends.|No. The first two overlap from 2 to 3.`,
    ),
    topic(
      "backtrack",
      "Backtracking",
      "lilac",
      0,
      4,
      `Choose and undo|Build an answer one choice at a time. Restore shared state before trying a sibling branch.|Subsets of [a, b] are [], [a], [b] and [a, b].
Prune branches|Stop as soon as no extension could be valid.|When summing only positive numbers to 5, a partial sum of 6 cannot recover.`,
      `Count choices|How many subsets does a three-element set have?|At each level include or exclude one value.|2³ = 8. Each of three binary choices doubles the count.`,
    ),
    topic(
      "tries",
      "Tries",
      "mint",
      1,
      4,
      `Prefix paths|A trie represents words as paths of characters. Common prefixes use the same nodes.|cat and car share c → a before splitting.
Word endings|Mark nodes where complete words end. A path alone proves only a prefix exists.|If only cart is stored, car is a prefix but is not stored as a word.`,
      `Find a prefix|After adding tea, ten and team, how many words begin with tea?|Count terminal markers below and including the prefix node.|Two. The node for tea and the child ending team are terminal.`,
    ),
    topic(
      "bigo",
      "Big O & Memory",
      "yellow",
      -1,
      5,
      `Growth rates|Track how work changes with input size. Ignore constant factors and lower-order terms for asymptotic growth.|3n² + 8n + 4 grows as Θ(n²).
Extra memory|Count temporary data and recursive call frames separately from the input.|An iterative scan with one counter uses O(1) extra space. Storing all distinct keys can take O(n).`,
      `Loop cost|A loop halves n each step until it is at most 1. How many steps for 64?|List successive powers of two.|Six. The time is O(log n).`,
    ),
    topic(
      "dp",
      "Dynamic Programming",
      "blue",
      0,
      5,
      `Overlapping work|Identify a state whose answer can be reused. Memoization caches the answer after the first calculation.|Both ways(5) and ways(4) need ways(3) when taking one or two steps.
Bottom-up tables|Fill smaller states before larger ones. Drop entries no future state uses.|For stair climbing, keep just the two previous counts. The sequence starts 1, 1, 2, 3, 5.`,
      `Climbing stairs|How many ordered ways can you climb four stairs with moves of one or two?|Split by the last move.|Five. Three ways reach step 3 and two ways reach step 2.`,
    ),
    topic(
      "graphs",
      "Graphs, BFS & DFS",
      "rose",
      1,
      5,
      `Adjacency lists|Store each vertex with its neighbors. Undirected edges appear in both directions.|A — B — C gives B the neighbors A and C.
Breadth-first search|Visit in layers with a queue. Mark vertices when enqueued. This finds shortest paths by edge count in an unweighted graph.|For A — B — C with a direct edge A — C, C is one step from A.
Depth-first search|Follow each path until it cannot extend. Track visited nodes to avoid cycles. A full adjacency-list traversal takes O(V + E).|From A with neighbors B and C, finish exploring B before returning to C.`,
      `Shortest route|Which traversal finds a route with the fewest edges in an unweighted graph?|Process vertices in order of distance.|BFS. Its queue visits every vertex at distance d before expanding those at distance d + 1.`,
    ),
  ],
  edges: [
    edge(
      "arrays",
      "pointers",
      "Use array positions to narrow a search from both ends.",
    ),
    edge(
      "arrays",
      "stack",
      "Use an array to store items in the order you need to retrieve them.",
    ),
    edge(
      "arrays",
      "binary",
      "Exploit sorted array order to rule out half the remaining positions.",
    ),
    edge(
      "pointers",
      "window",
      "Move two boundaries together and maintain a running result.",
    ),
    edge("stack", "linked", "Implement a queue with links between nodes."),
    edge("binary", "trees", "Apply ordered search to branches of a tree."),
    edge("window", "prefix", "Reuse sums across many different window sizes."),
    edge(
      "linked",
      "recursion",
      "Treat the rest of a list as a smaller version of the original.",
    ),
    edge(
      "trees",
      "heap",
      "Keep the highest priority item at the root of a complete tree.",
    ),
    edge("prefix", "greedy", "Use ordered ranges to reason about scheduling."),
    edge(
      "recursion",
      "backtrack",
      "Explore decisions recursively and undo each choice.",
    ),
    edge(
      "heap",
      "tries",
      "Compare two specialized trees for ordering and prefix lookup.",
    ),
    edge(
      "greedy",
      "bigo",
      "Compare the costs of sorting and scanning intervals.",
    ),
    edge(
      "backtrack",
      "dp",
      "Save repeated subproblems instead of traversing them twice.",
    ),
    edge(
      "tries",
      "graphs",
      "Extend tree traversal to networks that may contain cycles.",
    ),
  ],
};
export const sql: Subject = {
  id: "sql",
  title: "SQL & Databases",
  topics: [
    topic(
      "select",
      "SELECT & Filtering",
      "lilac",
      0,
      0,
      `Select columns|Project just the columns you need. Use WHERE to filter rows before grouping.|SELECT name FROM customers WHERE id = 2 returns Ben.
Ordering|ORDER BY gives results a defined order. Use a unique tie-breaker for a deterministic LIMIT.|SELECT name FROM customers ORDER BY id LIMIT 1 returns Asha.`,
      `Last customer|Return the name of the customer with the highest id.|Sort in descending order and limit the rows.|SELECT name FROM customers ORDER BY id DESC LIMIT 1`,
    ),
    topic(
      "nulls",
      "NULL & CASE",
      "yellow",
      -1,
      1,
      `Missing values|NULL indicates unknown data. Use IS NULL for the missing-value test.|NULL = NULL evaluates to unknown.
Conditional expressions|CASE chooses the first matching branch.|SELECT CASE WHEN id = 1 THEN 'first' ELSE 'other' END FROM customers`,
      `Count values|How do COUNT(*) and COUNT(name) differ?|One ignores NULL values.|COUNT(*) counts rows. COUNT(name) counts non-NULL names.`,
    ),
    topic(
      "groups",
      "GROUP BY & HAVING",
      "blue",
      0,
      1,
      `Aggregation|GROUP BY creates one result per unique combination of group keys.|SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id
Filter groups|WHERE filters rows before grouping. HAVING checks the groups.|SELECT customer_id FROM orders GROUP BY customer_id HAVING COUNT(*) > 1`,
      `Repeat buyers|List customer IDs with at least two orders.|Group by customer_id.|SELECT customer_id FROM orders GROUP BY customer_id HAVING COUNT(*) >= 2`,
    ),
    topic(
      "join",
      "Joins",
      "rose",
      1,
      1,
      `Inner joins|For each left row, return every matching right row. A customer with two orders appears twice.|Asha matches orders 101 and 102. Ben has no match and disappears.
Left joins|Keep every left row, filling missing right columns with NULL. Test a non-nullable right key to find unmatched rows.|Ben has NULL in the order ID column after a left join. Actual orders always have IDs.
Self joins|Give one table two aliases to compare rows within it.|SELECT a.id, b.id FROM orders a JOIN orders b ON a.customer_id=b.customer_id AND a.id<b.id`,
      `Missing orders|Which customers have never placed an order?|Keep all customers, then filter for a missing order ID.|SELECT c.name FROM customers c LEFT JOIN orders o ON c.id=o.customer_id WHERE o.id IS NULL
Every order|Return the customer name for every order with a matching customer.|Join on customer_id.|SELECT c.name, o.id FROM orders o JOIN customers c ON c.id=o.customer_id`,
    ),
    topic(
      "cte",
      "Subqueries & CTEs",
      "mint",
      -1,
      2,
      `Subqueries|A query can supply values to a containing query.|SELECT name FROM customers WHERE id IN (SELECT customer_id FROM orders)
Named steps|A common table expression gives an intermediate result a name within one statement.|WITH buyers AS (SELECT DISTINCT customer_id FROM orders) SELECT * FROM buyers`,
      `Unique buyers|Count distinct customers who placed an order using a CTE.|Select distinct non-null IDs.|WITH b AS (SELECT DISTINCT customer_id FROM orders WHERE customer_id IS NOT NULL) SELECT COUNT(*) FROM b`,
    ),
    topic(
      "rank",
      "Window Functions",
      "peach",
      0,
      2,
      `Partition rows|Calculate over related rows without collapsing them into a single row.|SELECT id, COUNT(*) OVER (PARTITION BY customer_id) FROM orders
Ordering a window|ROW_NUMBER assigns consecutive positions. Use a tie-breaker for stable ordering.|SELECT id, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY id) FROM orders`,
      `Rank ties|How do RANK and DENSE_RANK score 10, 10, 8 in descending order?|One skips the rank after a tie.|RANK gives 1, 1, 3. DENSE_RANK gives 1, 1, 2.`,
    ),
    topic(
      "plans",
      "Indexes & Transactions",
      "lilac",
      1,
      2,
      `Indexes|Indexes speed up some lookups at the cost of storage and writes. Inspect the query plan to confirm how SQLite accesses a table.|EXPLAIN QUERY PLAN SELECT * FROM orders WHERE id = 101
Transactions|Bundle changes into a single unit. COMMIT keeps them and ROLLBACK cancels them.|Debit and credit in one transaction so a failure cannot leave a partial transfer.`,
      `Index choice|Which index might speed up frequent filters by customer_id on a large orders table?|Index the filtered column.|CREATE INDEX by_customer ON orders(customer_id)`,
    ),
  ],
  edges: [
    edge("select", "nulls", "Test missing values when filtering rows."),
    edge("select", "groups", "Summarize the rows you selected."),
    edge("select", "join", "Combine rows using matching keys."),
    edge("nulls", "cte", "Account for missing values in nested filters."),
    edge(
      "groups",
      "rank",
      "Compute group statistics while keeping individual rows.",
    ),
    edge("join", "plans", "Inspect the cost of matching keys."),
  ],
};
