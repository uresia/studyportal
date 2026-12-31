// Stable topic + lesson pairs share the map's notebooks and study checks.
export type DPNote = {
  topic: string;
  lesson: number;
  title: string;
  creator: string;
  video: string;
  episode?: number;
  problem?: string;
  state: string;
  rule: string;
  example: string;
  time: string;
  space: string;
  tip: string;
};
export const dpGroups: { name: string; guide: string; rows: DPNote[] }[] = [
  {
    name: "Foundations & 1D DP",
    guide:
      "Track a single changing position. Ask which earlier answers determine this one.",
    rows: [
      {
        topic: "dp",
        lesson: 0,
        title: "Fibonacci · memoization to tabulation",
        video: "tyB0ztf0DNY",
        creator: "Striver",
        state:
          "F(i) is the ith Fibonacci number. Start with F(0) = 0 and F(1) = 1.",
        rule: "F(i) = F(i−1) + F(i−2). Cache a call the first time it returns. In a forward loop only the previous two numbers survive.",
        example:
          "F(5) needs F(4) and F(3). Both branches ask for F(2). Compute 0 → 1 → 1 → 2 → 3 → 5 once.",
        time: "O(n)",
        space: "O(1) rolling",
        tip: "Memoization still needs the recursion stack. With a cache, test for a missing key because zero is a valid answer.",
        episode: 1,
        problem: "fibonacci-number",
      },
      {
        topic: "dp",
        lesson: 1,
        title: "Climbing stairs",
        video: "mLfjzJsN8us",
        creator: "Striver",
        state:
          "ways(i) counts ordered climbs of i steps using strides of 1 or 2. The empty climb counts once.",
        rule: "A last stride of 1 comes from i−1 and a stride of 2 from i−2. Add those disjoint counts. Set ways(0) = ways(1) = 1.",
        example:
          "For 4 stairs the counts are 1, 1, 2, 3, 5. The five routes are 1111, 112, 121, 211 and 22.",
        time: "O(n)",
        space: "O(1)",
        tip: "Explain why 12 and 21 count separately before choosing a counting recurrence.",
        episode: 2,
        problem: "climbing-stairs",
      },
      {
        topic: "dp",
        lesson: 2,
        title: "Frog jump · minimum energy",
        video: "EgG3jsGoPvQ",
        creator: "Striver",
        state:
          "E(i) is the least energy to land on stone i. Start on stone 0 with E(0) = 0.",
        rule: "For every valid predecessor j in {i−1, i−2}, pay E(j) + abs(h[i] − h[j]). Keep the smaller cost.",
        example:
          "Heights [10,30,20,25] give costs [0,20,10,15]. Jump 0 → 2 → 3 to pay 10 + 5.",
        time: "O(n)",
        space: "O(1)",
        tip: "Check that the predecessor exists. A negative index can silently read the last height in Python.",
        episode: 3,
      },
      {
        topic: "dp",
        lesson: 3,
        title: "Frog jump with up to K steps",
        video: "Kmh3rhyEtB8",
        creator: "Striver",
        state:
          "E(i) stores the cheapest arrival with jump length between 1 and K. Seed E(0) = 0.",
        rule: "Minimize E(j) + abs(h[i] − h[j]) over max(0,i−K) ≤ j < i. A ring buffer can retain the last K costs.",
        example:
          "With [2,40,30,3] and K = 3, the direct jump costs 1. With K = 2 the best route costs 28 + 27 = 55.",
        time: "O(n min(K,n))",
        space: "O(min(K,n))",
        tip: "The cheapest earlier landing can be far from the new height. A plain sliding minimum loses this penalty.",
        episode: 4,
      },
      {
        topic: "dsa-dp1",
        lesson: 0,
        title: "House robber · non-adjacent sum",
        video: "GrMBfJNk_NY",
        creator: "Striver",
        state:
          "B(i) is the most cash from the first i houses. Empty prefixes pay zero.",
        rule: "Either skip the final house for B(i−1) or rob it for cash[i−1] + B(i−2). Use zero for a missing prefix.",
        example:
          "[4,7,5,2] gives prefix optima 0,4,7,9,9. Either 4 + 5 or 7 + 2 works.",
        time: "O(n)",
        space: "O(1)",
        tip: "If at least one house must be taken and rewards can be negative, an empty choice cannot win.",
        episode: 5,
        problem: "house-robber",
      },
      {
        topic: "dp",
        lesson: 4,
        title: "House robber II · a circle",
        video: "3WaxQMELSkw",
        creator: "Striver",
        state:
          "The first and last houses are neighbors. Let linear(l,r) solve one inclusive interval.",
        rule: "For n ≥ 2 take max(linear(0,n−2), linear(1,n−1)). Every feasible robbery excludes at least one endpoint.",
        example:
          "For [8,1,2,9], excluding the last gives 10. Excluding the first gives 10 too. Taking 8 + 9 breaks the circle.",
        time: "O(n)",
        space: "O(1)",
        tip: "Handle a single house directly. Pass index bounds to avoid copying slices.",
        episode: 6,
        problem: "house-robber-ii",
      },
      {
        topic: "dp",
        lesson: 5,
        title: "Ninja training · daily choices",
        video: "AE39gJYuRog",
        creator: "Striver",
        state:
          "best[d,a] is the best score ending day d with activity a. On day zero take its own points.",
        rule: "Add today’s points for a to the largest score yesterday among activities other than a. Return the maximum on the final day.",
        example:
          "Days [3,8,4] and [9,5,2] yield [17,9,10] on day two. Pick the middle activity first, then the first.",
        time: "O(n) for 3 choices",
        space: "O(1)",
        tip: "Write into a new row. Reading a value just updated for today accidentally allows two activities on one day.",
        episode: 7,
      },
      {
        topic: "dp",
        lesson: 6,
        title: "Minimum cost climbing stairs",
        video: "ktmzAZWkEZ0",
        creator: "NeetCode",
        state:
          "C(i) is the minimum cost to reach position i before paying for that stair. Start at 0 or 1 for free.",
        rule: "C(0) = C(1) = 0. Take the smaller of C(i−1)+cost[i−1] and C(i−2)+cost[i−2]. Return C(n).",
        example:
          "On [10,15,20] the cost to reach position 2 is 10. The top costs min(10 + 20, 0 + 15) = 15.",
        time: "O(n)",
        space: "O(1)",
        tip: "The top sits one step beyond the input. Charge for the stair you leave.",
        problem: "min-cost-climbing-stairs",
      },
      {
        topic: "dp",
        lesson: 7,
        title: "Maximum product subarray",
        video: "lXVy6YWFcRM",
        creator: "NeetCode",
        state:
          "Track the largest and smallest product of any nonempty subarray ending here. Initialize both from the first value.",
        rule: "For x, choose the new extremes among x, x·oldMax and x·oldMin. Track the largest end value over all positions.",
        example:
          "On [−2,3,−4], the minimum after 3 is −6. Multiplying it by −4 produces 24.",
        time: "O(n)",
        space: "O(1)",
        tip: "Save both old extremes before updating. Starting from x also handles a zero in the input.",
        problem: "maximum-product-subarray",
      },
    ],
  },
  {
    name: "Grids & paths",
    guide:
      "Decide which moves can reach the current cell. Keep the previous row until its last dependent cell is done.",
    rows: [
      {
        topic: "dsa-dp1",
        lesson: 4,
        title: "Unique paths",
        video: "sdE0A2Oxofw",
        creator: "Striver",
        state:
          "P(r,c) counts routes from the top left using right and down moves. Seed the start with one route.",
        rule: "Each other cell adds the counts from above and left. A missing neighbor contributes zero. In one row do row[c] += row[c−1].",
        example:
          "A 2 × 3 grid has rows [1,1,1] then [1,2,3]. The last entry counts RRD, RDR and DRR.",
        time: "O(RC)",
        space: "O(C)",
        tip: "Do not add the seed again while processing the start.",
        episode: 8,
        problem: "unique-paths",
      },
      {
        topic: "dsa-dp1",
        lesson: 2,
        title: "Unique paths with obstacles",
        video: "TmhpgXScLyY",
        creator: "Striver",
        state:
          "Count paths ending at each free cell. Start with a single way into the first column before scanning.",
        rule: "An obstacle forces row[c] = 0. Otherwise add the current left count to the old count from above.",
        example:
          "In a 3 × 3 grid with the center blocked, the second row is [1,0,1] and the last is [1,1,2].",
        time: "O(RC)",
        space: "O(C)",
        tip: "An obstacle in the first column must erase its old count, including a blocked start.",
        episode: 9,
        problem: "unique-paths-ii",
      },
      {
        topic: "dsa-dp1",
        lesson: 5,
        title: "Minimum path sum",
        video: "_rgTlyky1uQ",
        creator: "Striver",
        state:
          "D(r,c) is the cheapest route to a cell including its own weight. Seed the upper left with its weight.",
        rule: "Add the current weight to min(above,left). Treat unavailable neighbors as infinity and process left to right.",
        example:
          "For rows [1,4,2] and [2,1,3], costs become [1,5,7] and [3,4,7]. The route down, right, right costs 7.",
        time: "O(RC)",
        space: "O(C)",
        tip: "A missing predecessor with cost zero creates a free entry from outside the grid.",
        episode: 10,
        problem: "minimum-path-sum",
      },
      {
        topic: "dsa-dp1",
        lesson: 6,
        title: "Triangle minimum path",
        video: "SrP-PiLSYC0",
        creator: "Striver",
        state:
          "D(r,c) is the minimum sum from a triangle cell to the bottom. Copy the last row as the base.",
        rule: "Moving upward, write D(r,c) = a[r,c] + min(D(r+1,c),D(r+1,c+1)). Overwrite the row from left to right.",
        example:
          "[2], [4,3], [8,1,6] collapses to [5,4] and then [6]. The winning path is 2 → 3 → 1.",
        time: "O(n²)",
        space: "O(n)",
        tip: "Right-to-left overwriting would read a child that has already become a parent.",
        episode: 11,
        problem: "triangle",
      },
      {
        topic: "dsa-dp1",
        lesson: 7,
        title: "Minimum falling path sum",
        video: "N_aJ5qQbYA0",
        creator: "Striver",
        state:
          "D(r,c) is the cheapest arrival from any cell of the top row. Initialize every top cell with its weight.",
        rule: "Add the best of up-left, up and up-right to the new value. Return the smallest value in the last row.",
        example:
          "For [9,2,7] over [3,8,1], the bottom costs are [5,10,3]. The cheapest fall is 2 → 1.",
        time: "O(RC)",
        space: "O(C)",
        tip: "Keep separate rows or buffer the old diagonal. Never let a move wrap across a boundary.",
        episode: 12,
        problem: "minimum-falling-path-sum",
      },
      {
        topic: "dsa-dp1",
        lesson: 8,
        title: "Cherry pickup II · two agents",
        video: "QGfn7JeXK54",
        creator: "Striver",
        state:
          "F(r,a,b) holds the best future score when two robots occupy columns a and b on row r. Start at opposite corners.",
        rule: "Collect both cells once, then maximize over the nine pairs of shifts in {−1,0,1}. On the final row collect and stop.",
        example:
          "For [1,0,2] then [0,9,4], move to columns 1 and 2. Earn 3 + 13 = 16. Sharing column 1 earns only 9 there.",
        time: "O(RC²)",
        space: "O(C²)",
        tip: "Count a shared cell once. Skip invalid column pairs before maximizing.",
        episode: 13,
        problem: "cherry-pickup-ii",
      },
      {
        topic: "dsa-dp1",
        lesson: 9,
        title: "Longest increasing path in a matrix",
        video: "wCc_nd-GiEc",
        creator: "NeetCode",
        state:
          "L(r,c) is the longest strictly rising path starting at this cell, including the cell itself.",
        rule: "Memoize 1 + max(L(next)) over larger orthogonal neighbors. Without a larger neighbor the answer is 1. Try every start.",
        example:
          "In [1,2] above [4,3], follow 1 → 2 → 3 → 4. The answer is 4 even though the route turns twice.",
        time: "O(RC)",
        space: "O(RC)",
        tip: "Strictly increasing edges forbid cycles. A shared visited flag without lengths can discard a better prefix.",
        problem: "longest-increasing-path-in-a-matrix",
      },
    ],
  },
  {
    name: "Subsets & counting",
    guide:
      "For each item decide whether to include it. Decide first whether the answer is boolean, a count or a minimum.",
    rows: [
      {
        topic: "dsa-knapsack",
        lesson: 2,
        title: "Subset sum · reachability",
        video: "fWX9xDmIzRI",
        creator: "Striver",
        state:
          "ok[s] records whether processed nonnegative numbers can form s. Initially only ok[0] is true.",
        rule: "For each number x, scan s from target down to x. Set ok[s] to ok[s] OR ok[s−x].",
        example:
          "For [2,3,7] and target 5, the first two items reach 0,2,3,5. The 7 changes nothing.",
        time: "O(nT)",
        space: "O(T)",
        tip: "An ascending scan reuses x. A single 2 must never produce 4.",
        episode: 14,
      },
      {
        topic: "dsa-knapsack",
        lesson: 4,
        title: "Equal subset partition",
        video: "7win3dcgo3k",
        creator: "Striver",
        state:
          "A split into two equal sums requires a subset totaling half the sum S. Assume nonnegative integers.",
        rule: "Reject odd S. Otherwise run descending subset reachability from ok[0] = true to S/2. The complement supplies the other half.",
        example:
          "[1,5,11,5] totals 22. The subset [11] and its complement [1,5,5] both total 11.",
        time: "O(nS)",
        space: "O(S)",
        tip: "Equal sums do not require equally many elements.",
        episode: 15,
        problem: "partition-equal-subset-sum",
      },
      {
        topic: "dsa-knapsack",
        lesson: 5,
        title: "Minimum subset sum difference",
        video: "GS_OqZb2CWc",
        creator: "Striver",
        state:
          "For a subset of sum s the other side has sum S−s. Their distance is abs(S−2s).",
        rule: "Build descending reachability from zero through floor(S/2). Return S−2s for the largest reachable s in that range.",
        example:
          "[1,6,11,5] totals 23. A reachable 11 leaves 12, so the minimum gap is 1.",
        time: "O(nS)",
        space: "O(S)",
        tip: "This bounded table assumes nonnegative numbers. Signed values need an offset or a set of reachable sums.",
        episode: 16,
        problem: "last-stone-weight-ii",
      },
      {
        topic: "dsa-knapsack",
        lesson: 6,
        title: "Count subsets with sum K",
        video: "ZHyb-A2Mte4",
        creator: "Striver",
        state:
          "ways[s] counts index subsets reaching s. Seed ways[0] = 1 for the empty subset.",
        rule: "For each x ≥ 0, visit s from K down to x and add ways[s−x] to ways[s]. Equal values at different indices remain separate choices.",
        example:
          "[0,2,2] has four subsets summing to 2. Choose either 2 and independently take or skip the zero.",
        time: "O(n(K+1))",
        space: "O(K+1)",
        tip: "Processing a zero must double every count, even ways[0]. Avoid returning early at sum zero.",
        episode: 17,
      },
      {
        topic: "dsa-knapsack",
        lesson: 7,
        title: "Count partitions with a given difference",
        video: "zoilQD1kYSg",
        creator: "Striver",
        state:
          "For labeled groups A and B with A−B = D and total S, group B must sum to (S−D)/2.",
        rule: "If D ≥ 0, reject S < D or an odd remainder. Count index subsets at that target using the empty subset as the seed.",
        example:
          "[1,1,2,3] totals 7. For D = 1, B needs 3. Take the 3 alone or the 2 with either 1, giving three choices.",
        time: "O(n(S+1))",
        space: "O(S+1)",
        tip: "When D = 0, clarify whether swapping the two labeled sides counts again.",
        episode: 18,
      },
      {
        topic: "dsa-knapsack",
        lesson: 3,
        title: "Target sum · assign signs",
        video: "b3GD8263-PQ",
        creator: "Striver",
        state:
          "Let N be the sum of values given a minus sign. The signed result is total S minus 2N.",
        rule: "Reject abs(T) > S or odd S−T. Count subsets totaling (S−T)/2, starting with one empty assignment.",
        example:
          "For [1,2,1] and target 2, negate either copy of 1. There are two assignments.",
        time: "O(n(S+1))",
        space: "O(S+1)",
        tip: "A signed target can be negative. Check both ends of the possible range and keep both signs of zero.",
        episode: 21,
        problem: "target-sum",
      },
    ],
  },
  {
    name: "Knapsack & coins",
    guide:
      "Look at the supply of each item. The direction of the capacity loop decides whether one item can be used again.",
    rows: [
      {
        topic: "dsa-knapsack",
        lesson: 0,
        title: "0/1 knapsack",
        video: "GqOmJHQZivw",
        creator: "Striver",
        state:
          "best[c] is the highest value with weight at most c after processing some items. Start at zero for every capacity.",
        rule: "For each (weight w, value v), scan c downward from W to w. Take max(best[c], v + best[c−w]).",
        example:
          "Items (2,4) and (3,5) with capacity 5 fit together for value 9. Capacity 4 gets only 5.",
        time: "O(nW)",
        space: "O(W)",
        tip: "For exact fill use unreachable states below zero, except best[0] = 0. The running time depends on the numeric capacity.",
        episode: 19,
      },
      {
        topic: "dsa-dp1",
        lesson: 1,
        title: "Coin change · fewest coins",
        video: "myPeWb3Y68A",
        creator: "Striver",
        state:
          "few[s] is the minimum number of coins to make s exactly with unlimited positive denominations.",
        rule: "Set few[0] = 0 and other entries to infinity. For each increasing sum s try 1 + few[s−coin] for every coin ≤ s.",
        example:
          "Using [1,3,4] for 6, greedy takes 4+1+1. The table reaches 6 through 3+3 in two coins.",
        time: "O(nT)",
        space: "O(T)",
        tip: "Return −1 for an unreachable target. Skip infinite predecessors when using a fixed-width sentinel.",
        episode: 20,
        problem: "coin-change",
      },
      {
        topic: "dsa-knapsack",
        lesson: 8,
        title: "Coin change II · combinations",
        video: "HgyouUi11zk",
        creator: "Striver",
        state:
          "ways[s] counts unordered ways to pay s. Only the empty payment makes zero before processing coins.",
        rule: "Start ways[0] = 1. Loop over distinct positive coins outside, then amounts from coin up to T. Add ways[s−coin].",
        example:
          "With [1,2] and amount 4 the possibilities are 1111,112,22. The result is 3.",
        time: "O(nT)",
        space: "O(T)",
        tip: "Making the amount the outer loop counts 112, 121 and 211 separately.",
        episode: 22,
        problem: "coin-change-ii",
      },
      {
        topic: "dsa-knapsack",
        lesson: 1,
        title: "Unbounded knapsack",
        video: "OgvOZ6OrJoY",
        creator: "Striver",
        state:
          "best[c] is the maximum reward under capacity c when each item can be used repeatedly. All capacities start at zero.",
        rule: "For a positive weight w, scan upward from w. Compare best[c] with best[c−w]+v. The smaller state can already contain this item.",
        example:
          "With (2,3) and (3,4) at capacity 6, three copies of weight 2 give 9. Two of weight 3 give 8.",
        time: "O(nW)",
        space: "O(W)",
        tip: "A weight-zero item with positive value makes the optimum unbounded.",
        episode: 23,
      },
      {
        topic: "dsa-knapsack",
        lesson: 9,
        title: "Rod cutting",
        video: "mO8XpGoJwuo",
        creator: "Striver",
        state:
          "R(len) is the most revenue from selling an entire rod of this length. R(0) = 0.",
        rule: "Try each first piece x between 1 and len. Maximize price[x] + R(len−x). Allow x = len for an uncut rod.",
        example:
          "For lengths 1 through 4 priced [2,5,7,8], selling two pieces of length 2 earns 10.",
        time: "O(n²)",
        space: "O(n)",
        tip: "Price arrays often start at index zero. Charge price[x−1] for a length-x piece in that representation.",
        episode: 24,
      },
      {
        topic: "dsa-knapsack",
        lesson: 10,
        title: "Combination sum IV · ordered counts",
        video: "dw2nMCxG0ik",
        creator: "NeetCode",
        state:
          "ways[s] counts sequences totaling s using positive numbers. Seed the empty sequence at zero.",
        rule: "Loop over increasing target sums first. For each possible last value x ≤ s, add ways[s−x].",
        example:
          "With choices [1,2] and target 4 there are five sequences. Three permutations of 112 count separately.",
        time: "O(nT)",
        space: "O(T)",
        tip: "Allowing zero creates infinitely many sequences for a reachable target unless length is bounded.",
        problem: "combination-sum-iv",
      },
      {
        topic: "dsa-knapsack",
        lesson: 11,
        title: "Ones and zeroes · two capacities",
        video: "miZ3qV04b1g",
        creator: "NeetCode",
        state:
          "best[a,b] counts the most strings fitting a zeros and b ones. Empty selections give zero.",
        rule: "Count z zeros and o ones per string. Descend both budgets and compare best[a,b] with 1 + best[a−z,b−o].",
        example:
          "For [“10”,“0”,“1”] with budgets (1,1), take the two single-character strings to reach 2.",
        time: "O(total length + nAB)",
        space: "O(AB)",
        tip: "Both loops must descend because a string may spend only one of the budgets.",
        problem: "ones-and-zeroes",
      },
    ],
  },
  {
    name: "Strings & matching",
    guide:
      "Let i and j mean prefix lengths. An empty prefix gives you a clean boundary for each recurrence.",
    rows: [
      {
        topic: "dsa-seq",
        lesson: 1,
        title: "Longest common subsequence · LCS",
        video: "NPZn9jBrX8U",
        creator: "Striver",
        state:
          "L(i,j) is the length shared by the first i and j characters in order. Empty prefixes give zero.",
        rule: "Matching final characters extend L(i−1,j−1) by one. Otherwise take max(L(i−1,j),L(i,j−1)).",
        example:
          "“stone” and “tone” match t, o, n, e after skipping s. The length is 4.",
        time: "O(mn)",
        space: "O(min(m,n))",
        tip: "A subsequence may contain gaps. Save the previous diagonal before overwriting a row.",
        episode: 25,
        problem: "longest-common-subsequence",
      },
      {
        topic: "dsa-seq",
        lesson: 5,
        title: "Reconstruct an LCS",
        video: "-zI4mrF2Pb4",
        creator: "Striver",
        state:
          "Keep the complete LCS length table. Start a traceback at its lower right corner.",
        rule: "On equality append the shared character and move diagonally. Otherwise step to a larger neighbor above or left. Stop at a zero prefix and reverse what you collected.",
        example:
          "“abc” against “ac” collects c, skips b, then collects a. Reverse ca to get ac.",
        time: "O(mn)",
        space: "O(mn)",
        tip: "Tied neighbors can yield different optimal strings. A fixed tie rule alone does not guarantee the lexicographically smallest answer.",
        episode: 26,
      },
      {
        topic: "dsa-seq",
        lesson: 6,
        title: "Longest common substring",
        video: "_wP9mWNPL5w",
        creator: "Striver",
        state:
          "S(i,j) is the length of a common contiguous suffix of the two prefixes. Give empty prefixes length zero.",
        rule: "On a match write 1 + S(i−1,j−1). On a mismatch reset to zero. Track the largest cell anywhere.",
        example:
          "“pilot” and “plot” share the run “lot” of length 3. The subsequence “plot” has length 4 but skips i.",
        time: "O(mn)",
        space: "O(min(m,n))",
        tip: "The longest run might end in the middle of both inputs. The bottom-right entry alone can miss it.",
        episode: 27,
      },
      {
        topic: "dsa-seq",
        lesson: 3,
        title: "Longest palindromic subsequence",
        video: "6i_T5kkfv4A",
        creator: "Striver",
        state:
          "P(l,r) measures the best palindrome inside an inclusive interval. Empty intervals give 0 and single letters give 1.",
        rule: "Matching ends give 2 + P(l+1,r−1). Otherwise drop one end and keep the larger answer. Fill shorter intervals first.",
        example:
          "In “bbab” the matching outer b characters surround “ba”, whose best length is 1. The total is 3.",
        time: "O(n²)",
        space: "O(n²)",
        tip: "Reversing the input and running LCS gives the length. Use interval traceback when you need the actual palindrome.",
        episode: 28,
        problem: "longest-palindromic-subsequence",
      },
      {
        topic: "dsa-seq",
        lesson: 7,
        title: "Minimum insertions for a palindrome",
        video: "xPBLEj41rFU",
        creator: "Striver",
        state:
          "Let P be the longest palindromic subsequence length. These P positions already pair or form the center.",
        rule: "Compute P from short intervals upward. Every remaining character needs a matching insertion, giving n−P.",
        example:
          "“abcda” keeps “aba” of length 3. Insert two letters to get “abcdcba”, which contains the original in order.",
        time: "O(n²)",
        space: "O(n²) with intervals",
        tip: "The retained letters may have gaps. A longest palindromic substring can overestimate the edits.",
        episode: 29,
        problem: "minimum-insertion-steps-to-make-a-string-palindrome",
      },
      {
        topic: "dsa-seq",
        lesson: 8,
        title: "Convert strings with insertions and deletions",
        video: "yMnH0jrir0Q",
        creator: "Striver",
        state:
          "An unchanged core must be a subsequence of both strings. Maximize its length L using LCS.",
        rule: "Delete m−L characters from the source and insert n−L from the target. Total cost is m+n−2L with unit operations.",
        example:
          "“heap” → “pea” keeps “ea”. Delete h and the final p, then insert p at the front. Cost 3.",
        time: "O(mn)",
        space: "O(min(m,n))",
        tip: "A replacement costs two operations here. Use edit distance if replacement costs one.",
        episode: 30,
        problem: "delete-operation-for-two-strings",
      },
      {
        topic: "dsa-seq",
        lesson: 9,
        title: "Shortest common supersequence",
        video: "xElxAuBcvsU",
        creator: "Striver",
        state:
          "Build a shortest string containing both inputs in order. Its length is m+n−LCS.",
        rule: "Walk the full LCS table backward. Emit a matching character once. Otherwise emit from the side whose removal preserves the LCS. Append leftovers backward, then reverse.",
        example:
          "“ab” and “bc” share b. The combined string “abc” has length 2+2−1 = 3.",
        time: "O(mn + m + n)",
        space: "O(mn + m + n)",
        tip: "When a prefix becomes empty, the other prefix still has to appear.",
        episode: 31,
        problem: "shortest-common-supersequence",
      },
      {
        topic: "dsa-seq",
        lesson: 10,
        title: "Distinct subsequences",
        video: "nVG7eTiD2bY",
        creator: "Striver",
        state:
          "ways[j] counts ways to form the first j target characters using the source so far. ways[0] = 1.",
        rule: "For each source character, visit j backward. If it equals target[j−1], add ways[j−1] to ways[j]. Skipping it preserves the old count.",
        example:
          "“aaa” supplies “aa” in three ways using pairs (1,2), (1,3), (2,3).",
        time: "O(mn)",
        space: "O(n) for target",
        tip: "A forward scan can use the same source character twice. Test one a against aa.",
        episode: 32,
        problem: "distinct-subsequences",
      },
      {
        topic: "dsa-seq",
        lesson: 2,
        title: "Edit distance · Levenshtein",
        video: "fJaKO8FbDdo",
        creator: "Striver",
        state:
          "D(i,j) transforms the first i characters into the first j. D(i,0) = i and D(0,j) = j.",
        rule: "Equal ends copy the diagonal. Otherwise add one to the cheapest of deletion from above, insertion from left and substitution from diagonal.",
        example:
          "“cat” → “cut” replaces a with u. “cut” → “cute” adds e. Distance from cat to cute is 2.",
        time: "O(mn)",
        space: "O(min(m,n))",
        tip: "The empty row counts insertions, while the empty column counts deletions. They may have different costs in variants.",
        episode: 33,
        problem: "edit-distance",
      },
      {
        topic: "dsa-seq",
        lesson: 11,
        title: "Wildcard matching · ? and *",
        video: "ZmlQ3vgAOMo",
        creator: "Striver",
        state:
          "M(i,j) means text prefix i fully matches pattern prefix j. Start M(0,0) true. Only leading stars match empty text.",
        rule: "A literal match or ? copies the diagonal. A star can vanish via M(i,j−1) or consume one more character via M(i−1,j).",
        example:
          "“abcde” matches “a*?e”. The star takes bc, the question mark takes d, and the final e matches.",
        time: "O(mn)",
        space: "O(n) for pattern",
        tip: "A wildcard star stands alone. Check empty text and patterns containing consecutive stars.",
        episode: 34,
        problem: "wildcard-matching",
      },
      {
        topic: "dsa-seq",
        lesson: 12,
        title: "Regular expression matching · dot and star",
        video: "HAA8mgxlov8",
        creator: "NeetCode",
        state:
          "M(i,j) tests a full match. A star repeats the preceding token. Seed only M(0,0), then allow zero copies of starred pairs.",
        rule: "A matching literal or dot uses the diagonal. For a star use M(i,j−2), or M(i−1,j) when the preceding token matches this character.",
        example:
          "“aab” matches “c*a*b”. Use zero c characters and two a characters, then match b.",
        time: "O(mn)",
        space: "O(mn)",
        tip: "Assume a valid pattern. Zero repetitions remove both the atom and its star.",
        problem: "regular-expression-matching",
      },
      {
        topic: "dsa-seq",
        lesson: 4,
        title: "Word break",
        video: "Sx9NNgInc3A",
        creator: "NeetCode",
        state:
          "ok[i] means the first i characters split into dictionary words. The empty prefix is valid.",
        rule: "From each reachable start follow a dictionary trie for up to L letters. Mark an endpoint reachable whenever you hit a word, and continue while the prefix exists.",
        example:
          "With “cars” and {car, ca, rs}, the longer first choice leaves s. Marking both 2 and 3 lets ca + rs succeed.",
        time: "O(nL + dictionary size)",
        space: "O(n + dictionary size)",
        tip: "Greedy longest-prefix matching can get stuck. In a slicing solution include substring creation in the cost.",
        problem: "word-break",
      },
      {
        topic: "dsa-seq",
        lesson: 13,
        title: "Interleaving strings",
        video: "3Rw3p9LrgvE",
        creator: "NeetCode",
        state:
          "I(i,j) means the first i+j output characters can be made from prefixes i and j while preserving each input order.",
        rule: "Require matching total lengths. From I(0,0) = true, advance either input whose next character matches the next output character.",
        example:
          "“ab” and “cd” form “acbd”. They cannot form “adbc” because d would appear before c.",
        time: "O(mn)",
        space: "O(min(m,n))",
        tip: "Both sources may offer the same next letter. Preserve both possibilities until one fails.",
        problem: "interleaving-string",
      },
      {
        topic: "dsa-seq",
        lesson: 14,
        title: "Decode ways",
        video: "6aEyTjOwlJU",
        creator: "NeetCode",
        state:
          "D(i) counts valid decodings of i digits with 1 to 26 standing for letters. Start D(0) = 1.",
        rule: "Add D(i−1) when the last digit is nonzero. Also add D(i−2) if the last two digits form a number from 10 to 26.",
        example: "“226” has 2·2·6, 22·6 and 2·26. “206” has only 20·6.",
        time: "O(n)",
        space: "O(1)",
        tip: "A leading zero cannot stand alone and “06” cannot be read as 6.",
        problem: "decode-ways",
      },
    ],
  },
  {
    name: "Stock trading",
    guide:
      "Represent what you hold and which actions are still legal. Count a transaction when you sell.",
    rows: [
      {
        topic: "dsa-dp1",
        lesson: 10,
        title: "One transaction",
        video: "excAOvwF_Wk",
        creator: "Striver",
        state:
          "low is the cheapest earlier purchase price. best is the most profit from zero or one sale so far.",
        rule: "Seed low with the first price and best with zero. At each later price p, update best with p−low, then lower the purchase price if needed.",
        example:
          "On [9,3,6,2,5], selling at 6 after buying at 3 earns 3. The later 2 cannot fund the earlier sale.",
        time: "O(n)",
        space: "O(1)",
        tip: "Allow no trade. Decreasing prices should give zero profit.",
        episode: 35,
        problem: "best-time-to-buy-and-sell-stock",
      },
      {
        topic: "dsa-dp1",
        lesson: 3,
        title: "Unlimited transactions",
        video: "nGJmxkUJQGs",
        creator: "Striver",
        state:
          "cash and hold are the best balances after a day ending flat or holding one share. Start at 0 and −∞.",
        rule: "For price p, newCash = max(cash,hold+p) and newHold = max(hold,cash−p). Return cash on the final day.",
        example:
          "[2,5,1,6] gives two completed trades. Earn 3 on the first and 5 on the second, totaling 8.",
        time: "O(n)",
        space: "O(1)",
        tip: "Compute both balances from yesterday’s pair. The final answer must exclude an unsold share.",
        episode: 36,
        problem: "best-time-to-buy-and-sell-stock-ii",
      },
      {
        topic: "dsa-dp1",
        lesson: 11,
        title: "At most two transactions",
        video: "-uQGzhYj8BQ",
        creator: "Striver",
        state:
          "Track the best balance after each action in the order buy₁, sell₁, buy₂, sell₂. Start purchases at −∞ and sales at 0.",
        rule: "A purchase subtracts p from the previous sale balance. A sale adds p to its purchase balance. Update the four states in reverse action order.",
        example:
          "On [3,8,2,7,1,4], take 3 → 8 and 2 → 7. The final gain of 3 is too small to replace either trade.",
        time: "O(n)",
        space: "O(1)",
        tip: "Two independently best intervals may overlap. The second purchase must use the balance after the first sale.",
        episode: 37,
        problem: "best-time-to-buy-and-sell-stock-iii",
      },
      {
        topic: "dsa-dp1",
        lesson: 12,
        title: "At most K transactions",
        video: "IV1dHbk5CDc",
        creator: "Striver",
        state:
          "C[t] is the best cash with up to t completed trades. H[t] is the balance after buying for trade t. Seed C with 0 and H with −∞.",
        rule: "At each price p, descend t from K to 1. Update C[t] from H[t]+p and H[t] from C[t−1]−p, keeping the better old balance in each case.",
        example:
          "[1,4,2,9] yields 8 with K = 1. With K = 2, take gains 3 and 7 for 10.",
        time: "O(nK)",
        space: "O(K)",
        tip: "If K ≥ floor(n/2), use unlimited transactions. No sequence needs more complete trades.",
        episode: 38,
        problem: "best-time-to-buy-and-sell-stock-iv",
      },
      {
        topic: "dsa-dp1",
        lesson: 13,
        title: "One-day cooldown",
        video: "IGIe46xw3YY",
        creator: "Striver",
        state:
          "rest is available cash, sold means a sale today, and hold means owning one share. Start with 0, −∞, −∞ respectively.",
        rule: "From yesterday compute hold′ = max(hold,rest−p), sold′ = hold+p and rest′ = max(rest,sold). Finish with max(rest,sold).",
        example:
          "On [1,2,3,0,2], sell at 2 on day two, rest on day three, then buy at 0 and sell at 2. Profit 3.",
        time: "O(n)",
        space: "O(1)",
        tip: "Buying from yesterday’s sold balance would skip the mandatory rest day.",
        episode: 39,
        problem: "best-time-to-buy-and-sell-stock-with-cooldown",
      },
      {
        topic: "dsa-dp1",
        lesson: 14,
        title: "Transaction fee",
        video: "k4eK-vEmnKg",
        creator: "Striver",
        state:
          "cash is the best realized balance and hold is the best balance with one share. Seed cash = 0, hold = −∞.",
        rule: "Use newCash = max(cash,hold+p−fee) and newHold = max(hold,cash−p). The fee applies once per completed trade.",
        example:
          "For [1,3,2,8,4,9] with fee 2, trades 1 → 8 and 4 → 9 earn 5 and 3. Total 8.",
        time: "O(n)",
        space: "O(1)",
        tip: "Charging on both buy and sell doubles the fee. Small rises can be worth holding through.",
        episode: 40,
        problem: "best-time-to-buy-and-sell-stock-with-transaction-fee",
      },
    ],
  },
  {
    name: "Increasing subsequences",
    guide:
      "An ending index makes the previous value explicit. Decide whether you need a length, an actual sequence or a count.",
    rows: [
      {
        topic: "dsa-seq",
        lesson: 0,
        title: "Longest increasing subsequence · LIS",
        video: "ekcwMsSIzVc",
        creator: "Striver",
        state:
          "L[i] is the longest strictly increasing sequence ending at index i. Every element alone has length 1.",
        rule: "For every j < i with a[j] < a[i], maximize L[i] with L[j]+1. The result is the largest entry or 0 for empty input.",
        example: "[3,1,2,5,4] gives [1,1,2,3,3]. One answer is 1 → 2 → 4.",
        time: "O(n²)",
        space: "O(n)",
        tip: "The best sequence may end before the final element. Equal values cannot extend a strict sequence.",
        episode: 41,
        problem: "longest-increasing-subsequence",
      },
      {
        topic: "dsa-seq",
        lesson: 15,
        title: "Reconstruct an LIS",
        video: "IFfYfonAFGc",
        creator: "Striver",
        state:
          "Keep a predecessor for every ending index as well as its best length. A singleton has no predecessor.",
        rule: "When j improves L[i], record parent[i] = j. Start at an index of maximum length and follow parent links to the start, then reverse.",
        example:
          "[4,1,3,2,6] can give parent links 6 → 3 → 1. Reverse them to read [1,3,6].",
        time: "O(n²)",
        space: "O(n)",
        tip: "Store predecessor indices, since repeated values occupy different positions.",
        episode: 42,
      },
      {
        topic: "dsa-seq",
        lesson: 16,
        title: "LIS with binary search",
        video: "on2hvxBXJH4",
        creator: "Striver",
        state:
          "tails[k] is the smallest known ending value for an increasing subsequence of length k+1. Start with an empty list.",
        rule: "For each x, replace the first tail ≥ x. If none exists, append x. A smaller tail leaves at least as many future extension choices.",
        example:
          "[2,5,6,1] leaves tails [1,5,6]. Its length 3 is correct even though 1 occurs after 6.",
        time: "O(n log n)",
        space: "O(n)",
        tip: "Use upper bound for a nondecreasing variant. Keep parent links if the interviewer asks for the sequence itself.",
        episode: 43,
        problem: "longest-increasing-subsequence",
      },
      {
        topic: "dsa-seq",
        lesson: 17,
        title: "Largest divisible subset",
        video: "gDuZwBW9VvM",
        creator: "Striver",
        state:
          "Sort positive integers. L[i] ends a longest divisibility chain at value a[i]. Each number alone forms a chain.",
        rule: "Extend from j < i when a[i] mod a[j] = 0. Save the winning parent and reconstruct from the longest chain. Divisibility is transitive.",
        example:
          "[1,2,3,6,12] admits [1,2,6,12] and [1,3,6,12], both of length 4.",
        time: "O(n²)",
        space: "O(n)",
        tip: "Sorting creates the direction. Zero would require a separate rule before using a remainder test.",
        episode: 44,
        problem: "largest-divisible-subset",
      },
      {
        topic: "dsa-seq",
        lesson: 18,
        title: "Longest string chain",
        video: "YY8iBaYcc4g",
        creator: "Striver",
        state:
          "best[word] is the longest chain ending at this word. Process shorter lengths first.",
        rule: "Delete each single character in turn. Start at 1 and try best[shorter]+1 for every known predecessor.",
        example:
          "[a,at,cat,chat] forms a length-4 chain. Removing h from chat gives cat without reordering letters.",
        time: "O(n log n + nL²)",
        space: "O(nL)",
        tip: "Each constructed candidate can cost O(L) to copy and hash. A substitution cannot extend the chain.",
        episode: 45,
        problem: "longest-string-chain",
      },
      {
        topic: "dsa-seq",
        lesson: 19,
        title: "Longest bitonic subsequence",
        video: "y4vN0WNdrlg",
        creator: "Striver",
        state:
          "up[i] ends an increasing chain at i. down[i] starts a decreasing chain there. Initialize both arrays to one.",
        rule: "Compute up left to right and down right to left. For each peak try up[i]+down[i]−1.",
        example:
          "[1,4,2,3,1] peaks at 4 for the chain 1 → 4 → 3 → 1. Its length is 2+3−1 = 4.",
        time: "O(n²)",
        space: "O(n)",
        tip: "Subtract the shared peak once. If both slopes must be present require both lengths above one.",
        episode: 46,
      },
      {
        topic: "dsa-seq",
        lesson: 20,
        title: "Count the longest increasing subsequences",
        video: "cKVl1TFdNXg",
        creator: "Striver",
        state:
          "For each endpoint keep a best length and the number of ways to reach it. Each starts at (1,1).",
        rule: "For a smaller earlier value, replace the count on a strictly longer candidate and add counts on an equal candidate. Sum counts at the global best length.",
        example:
          "[1,3,5,4,7] has length 4 in two ways. Either 5 or 4 can precede 7.",
        time: "O(n²)",
        space: "O(n)",
        tip: "A minimal tail table loses multiplicity. Equal elements at different positions create separate index sequences.",
        episode: 47,
        problem: "number-of-longest-increasing-subsequence",
      },
    ],
  },
  {
    name: "Intervals & partitions",
    guide:
      "Fix the last operation inside an interval, or try every legal end of its first piece.",
    rows: [
      {
        topic: "dsa-dpplus",
        lesson: 0,
        title: "Matrix chain multiplication · memoization",
        video: "vRVfmbCFW7Y",
        creator: "Striver",
        state:
          "C(i,j) is the least scalar work for matrices i through j. Matrix i has dimensions d[i−1] × d[i]. A lone matrix costs zero.",
        rule: "Try each split k from i to j−1. Minimize C(i,k) + C(k+1,j) + d[i−1]·d[k]·d[j]. Memoize by both endpoints.",
        example:
          "Dimensions [10,30,5,60] cost 1,500 + 3,000 = 4,500 for (AB)C. A(BC) costs 9,000 + 18,000 = 27,000.",
        time: "O(n³)",
        space: "O(n²)",
        tip: "The product keeps its two outer dimensions regardless of split. The inner dimension is d[k].",
        episode: 48,
      },
      {
        topic: "dsa-dpplus",
        lesson: 5,
        title: "Matrix chain multiplication · tabulation",
        video: "pDCXsbAw5Cg",
        creator: "Striver",
        state:
          "Use the same interval costs, with zeros on the diagonal. Store the best split alongside each cost to recover the order.",
        rule: "For chain lengths 2 through n, slide the left endpoint, derive the right endpoint and try every split. Both shorter chains are already filled.",
        example:
          "For [5,2,4,3], the length-two costs are 40 and 24. The final candidates are 40+60 and 24+30. Pick A(BC) for 54.",
        time: "O(n³)",
        space: "O(n²)",
        tip: "There are n matrices for n+1 dimensions. Fill by increasing span so every read is ready.",
        episode: 49,
      },
      {
        topic: "dsa-dpplus",
        lesson: 6,
        title: "Minimum cost to cut a stick",
        video: "xwomavsC86c",
        creator: "Striver",
        state:
          "Sort cuts with endpoints 0 and length. C(l,r) is the cost to perform all cuts strictly between two endpoints.",
        rule: "Adjacent endpoints cost 0. Try every interior cut k first and minimize pos[r]−pos[l]+C(l,k)+C(k,r).",
        example:
          "For a stick of length 8 with cuts 2 and 5, cutting at 2 costs 8+6. Cutting at 5 costs 8+5 = 13 and wins.",
        time: "O(c³)",
        space: "O(c²)",
        tip: "A cut costs the current physical length. Subtract the endpoint coordinates.",
        episode: 50,
        problem: "minimum-cost-to-cut-a-stick",
      },
      {
        topic: "dsa-dpplus",
        lesson: 7,
        title: "Burst balloons",
        video: "Yz4LlDSlkns",
        creator: "Striver",
        state:
          "B(l,r) is the best reward for bursting everything strictly between two surviving boundaries. Pad with ones. Empty interiors score zero.",
        rule: "Choose k as the last balloon burst inside. Maximize B(l,k) + a[l]·a[k]·a[r] + B(k,r). The last burst sees known neighbors.",
        example:
          "For [2,3], burst 2 first to earn 1·2·3 = 6, then 3 for another 3. The opposite order earns 8.",
        time: "O(n³)",
        space: "O(n²)",
        tip: "Choosing the first burst leaves the two sides interacting. Choosing the last one fixes their boundaries.",
        episode: 51,
        problem: "burst-balloons",
      },
      {
        topic: "dsa-dpplus",
        lesson: 8,
        title: "Boolean parenthesization",
        video: "MM7fXopgyjw",
        creator: "Striver",
        state:
          "For each expression interval store counts (true,false). A literal starts as (1,0) or (0,1).",
        rule: "Split at each operator. For every left and right truth pair multiply their counts and add to the bucket given by the operator. Sum over splits.",
        example:
          "T XOR F AND F is true as T XOR (F AND F) and false as (T XOR F) AND F. The count of true orders is 1.",
        time: "O(n³)",
        space: "O(n²)",
        tip: "Keep false counts too. A parent XOR needs one false child to produce true.",
        episode: 52,
      },
      {
        topic: "dsa-dpplus",
        lesson: 9,
        title: "Palindrome partitioning · minimum cuts",
        video: "_H8V5hJUGd0",
        creator: "Striver",
        state:
          "P(i,j) says whether a substring is a palindrome. pieces[i] is the fewest palindromes covering the suffix starting at i.",
        rule: "Equal ends with length ≤ 2 or a palindromic interior set P true. Seed pieces[n] = 0 and minimize 1 + pieces[j+1] over palindromic prefixes.",
        example:
          "“aab” can use “aa” then “b”. Two pieces require just one cut.",
        time: "O(n²)",
        space: "O(n²)",
        tip: "Return pieces[0]−1 for a nonempty string. Empty input needs zero cuts.",
        episode: 53,
        problem: "palindrome-partitioning-ii",
      },
      {
        topic: "dsa-dpplus",
        lesson: 10,
        title: "Partition array for maximum sum",
        video: "PhWWJmaKfMc",
        creator: "Striver",
        state:
          "B(i) is the best suffix total when every block of at most K values is replaced by its maximum. B(n) = 0.",
        rule: "Extend the first block one position at a time. Track its maximum m and try length·m + B(i+length). Maximize over legal lengths.",
        example:
          "For [2,6,3] and K = 2, [2,6] then [3] gives 12+3 = 15. The other two-block split gives 2+12 = 14.",
        time: "O(nK)",
        space: "O(n)",
        tip: "Reset the running maximum for each start. A longer first block can sacrifice a better later block.",
        episode: 54,
        problem: "partition-array-for-maximum-sum",
      },
      {
        topic: "dsa-dpplus",
        lesson: 11,
        title: "Unique binary search trees · Catalan DP",
        video: "Ox0TenN3Zpg",
        creator: "NeetCode",
        state:
          "C(n) counts structurally distinct search trees on n sorted unique keys. The empty tree is one valid shape.",
        rule: "Select the root by its rank. With l keys on the left and n−1−l on the right, add C(l)·C(n−1−l) for l from 0 to n−1.",
        example:
          "C(3) = 1·2 + 1·1 + 2·1 = 5. The middle root permits one balanced shape.",
        time: "O(n²)",
        space: "O(n)",
        tip: "C(0) must be one so a missing child still permits a valid combination.",
        problem: "unique-binary-search-trees",
      },
    ],
  },
  {
    name: "Squares & rectangles",
    guide:
      "Let every cell represent a bottom boundary. Decide whether you need a maximal side, a total count or a histogram.",
    rows: [
      {
        topic: "dsa-dp1",
        lesson: 15,
        title: "Maximal rectangle of ones",
        video: "tOylVCugy9k",
        creator: "Striver",
        state:
          "height[c] counts consecutive ones ending in each column of the current row. Start all heights at zero.",
        rule: "Increment on one and reset on zero. Solve a largest histogram rectangle per row with increasing bar indices. When popping, multiply its height by the width between smaller neighbors.",
        example:
          "Rows 101 and 111 give heights [1,0,1] then [2,1,2]. The best rectangle has height 1 and width 3.",
        time: "O(RC)",
        space: "O(C)",
        tip: "Flush remaining bars with a zero sentinel after each row. A missing flush loses rectangles reaching the right edge.",
        episode: 55,
        problem: "maximal-rectangle",
      },
      {
        topic: "dsa-dp1",
        lesson: 16,
        title: "Count square submatrices of ones",
        video: "auS1fynpnjo",
        creator: "Striver",
        state:
          "S(r,c) stores the largest all-one square side ending at this lower right corner. A zero cell gives zero.",
        rule: "For a one, add 1 to the minimum of the left, upper and upper-left values. Use zero outside the grid. Sum all side lengths.",
        example:
          "An all-one 2 × 2 grid yields rows [1,1] and [1,2]. Their sum 5 counts four unit squares and one larger square.",
        time: "O(RC)",
        space: "O(C)",
        tip: "Each corner contributes all sizes 1 through S. Summing areas would overcount.",
        episode: 56,
        problem: "count-square-submatrices-with-all-ones",
      },
      {
        topic: "dsa-dp1",
        lesson: 17,
        title: "Maximal square",
        video: "6X7Ha2PrDmM",
        creator: "NeetCode",
        state:
          "At each one, compute the longest square side ending here. Track the greatest side encountered, starting at zero.",
        rule: "Use 1 + min(left,above,diagonal) on a one and zero otherwise. Square the greatest side to report area.",
        example:
          "Rows 111 and 110 give [1,1,1] and [1,2,0]. The best side is 2, so the area is 4.",
        time: "O(RC)",
        space: "O(C)",
        tip: "Keep the old diagonal before writing over the previous row. A stale diagonal can bridge a zero.",
        problem: "maximal-square",
      },
    ],
  },
  {
    name: "Trees, graphs & bitmasks",
    guide:
      "Encode the smallest boundary between solved and unsolved work. For a tree it can be one flag. For a tour it includes a visited set.",
    rows: [
      {
        topic: "dsa-dpplus",
        lesson: 3,
        title: "Tree DP · house robber III",
        video: "nHR8ytpzz7c",
        creator: "NeetCode",
        state:
          "At each node return two totals for taking and skipping it. Empty children contribute (0,0).",
        rule: "Take = node value + each child’s skip. Skip = sum of each child’s better total. Combine after visiting children and return the better root value.",
        example:
          "A root worth 5 has children worth 4 and 6. Taking the root gives 5. Skipping it gives 4+6 = 10.",
        time: "O(n)",
        space: "O(tree height)",
        tip: "When a parent is skipped, a child still has a choice. For rerooting, pass the contribution from outside each subtree down in a second traversal.",
        problem: "house-robber-iii",
      },
      {
        topic: "dsa-dpplus",
        lesson: 12,
        title: "Binary tree maximum path sum",
        video: "Hr5cWUld4vU",
        creator: "NeetCode",
        state:
          "gain(u) is the best downward path starting at u that a parent can extend. Missing or unhelpful child gains contribute zero.",
        rule: "Update the global maximum with value + left + right. Return value + max(left,right) to the parent because a path cannot branch there.",
        example:
          "For root −2 with children 5 and 7, a through-path scores 5−2+7 = 10. Its upward gain is only 5.",
        time: "O(n)",
        space: "O(tree height)",
        tip: "Initialize the global best to −∞ for a nonempty tree. All-negative input must pick a real node.",
        problem: "binary-tree-maximum-path-sum",
      },
      {
        topic: "dsa-dpplus",
        lesson: 13,
        title: "Shortest paths in a DAG",
        video: "ZUFQfFaU-8U",
        creator: "Striver",
        state:
          "dist[v] is the cheapest path from a fixed source. Begin at zero there and infinity elsewhere.",
        rule: "Process vertices in topological order. From each reachable u minimize dist[v] with dist[u]+weight(u,v) on every outgoing edge.",
        example:
          "A → B costs 4, A → C costs 7 and B → C costs −2. By the time C is processed its distance is 2.",
        time: "O(V+E)",
        space: "O(V) beyond graph",
        tip: "Negative edges work because dependencies cannot cycle. Verify the topological order includes every vertex.",
      },
      {
        topic: "dsa-dpplus",
        lesson: 1,
        title: "Bitmask DP · traveling salesman",
        video: "cY4HiiFHO1o",
        creator: "William Fiset",
        state:
          "D(mask,v) is the minimum cost from city 0 through exactly the visited mask ending at v. Start D(1,0) = 0.",
        rule: "From each reachable state append each unvisited city u, adding cost(v,u) and setting bit u. At the full mask add the return edge to city 0.",
        example:
          "For three cities with symmetric distances 0–1 = 2, 1–2 = 3 and 0–2 = 4, either tour costs 9.",
        time: "O(n²·2ⁿ)",
        space: "O(n·2ⁿ)",
        tip: "A mask alone forgets where you stand. Check the final edge exists before accepting a tour.",
      },
      {
        topic: "dsa-dpplus",
        lesson: 14,
        title: "Bitmask DP · pairing for maximum score",
        video: "RRQVDqp5RSE",
        creator: "NeetCode",
        state:
          "F(mask) is the best remaining score with an even number of used indices. Operation k = popcount(mask)/2 + 1.",
        rule: "Try all unused pairs (i,j). Maximize k·gcd(a[i],a[j]) plus the result after marking both indices. A full mask returns zero. Precompute pair GCDs.",
        example:
          "For [3,4,6,8], pair 3 with 6 first and 4 with 8 second. Gain 1·3 + 2·4 = 11.",
        time: "O(n²·2ⁿ + n² log M)",
        space: "O(2ⁿ + n²)",
        tip: "Fixing the first unused index can force its pair into a low multiplier. Try both pair orders. M denotes the largest value.",
        problem: "maximize-score-after-n-operations",
      },
    ],
  },
  {
    name: "Digits, games & probability",
    guide:
      "Add a flag or a score difference when legal moves depend on the prefix or the player to move.",
    rows: [
      {
        topic: "dsa-dpplus",
        lesson: 2,
        title: "Digit DP · range counting",
        video: "heUFId6Qd1A",
        creator: "USACO Guide pick",
        state:
          "F(pos,tight,sum) counts suffixes making a target digit sum S under a D-digit limit. Start at (0,true,0).",
        rule: "Try digits from 0 through the limit digit when tight, otherwise 9. Keep tight only on equality. Prune sums over S. At the end return one exactly when sum = S.",
        example:
          "From 0 through 23, digit sum 3 occurs at 03, 12 and 21. For [10,23] subtract the one match up to 9, leaving 2.",
        time: "O(10D(S+1))",
        space: "O(D(S+1))",
        tip: "Define count(negative) = 0 for range subtraction. Add a started flag when leading zeros change the property.",
      },
      {
        topic: "dsa-dpplus",
        lesson: 4,
        title: "Stone game · choose an end",
        video: "uhgdXOlGYqE",
        creator: "NeetCode",
        state:
          "D(l,r) is the best lead of the player to move with piles l through r remaining. A single pile gives its value.",
        rule: "Either take a[l]−D(l+1,r) or a[r]−D(l,r−1). Maximize those leads. The first player wins when the final lead is positive.",
        example:
          "For [5,3,4,5], taking the left 5 leaves the opponent a best lead of 4 on [3,4,5]. The first player wins by 1.",
        time: "O(n²)",
        space: "O(n²)",
        tip: "The recurrence already switches perspective. Adding the opponent’s best lead makes both players cooperate.",
        problem: "stone-game",
      },
      {
        topic: "dsa-dpplus",
        lesson: 15,
        title: "Stone game III · take one to three",
        video: "HsLG5QW9CFQ",
        creator: "NeetCode",
        state: "D(i) is the optimal current-player lead on suffix i. D(n) = 0.",
        rule: "Try a legal prefix of one, two or three stones. Maximize the sum taken minus D at the next position. The sign identifies win, loss or draw.",
        example:
          "For [1,2,3,7], taking the first three gives 6 and leaves 7. The best first-player lead is −1.",
        time: "O(n)",
        space: "O(1) rolling",
        tip: "A move is mandatory. Initialize the best candidate below every score because stones can be negative.",
        problem: "stone-game-iii",
      },
      {
        topic: "dsa-dpplus",
        lesson: 16,
        title: "New 21 Game · probability DP",
        video: "zKi4LzjK27k",
        creator: "NeetCode",
        state:
          "P(s) is the chance of finishing at or below N from score s. Drawing stops at K. Terminal values are 1 for s ≤ N and 0 otherwise.",
        rule: "For s < K, average P(s+1) through P(s+W) for W equally likely draws. Scan backward and maintain the rolling sum of those W values.",
        example:
          "With K = 1, N = 2 and W = 3, draw once. Scores 1 and 2 win, 3 loses. P(0) = 2/3.",
        time: "O(K+W)",
        space: "O(W)",
        tip: "Scores at or above K are terminal. Never feed another draw out of them. Use floating-point division.",
        problem: "new-21-game",
      },
    ],
  },
  {
    name: "Advanced counting & optimization",
    guide:
      "Recognize a smaller equivalent problem. Look for a bounded history, an aggregate by value or a count of missing choices.",
    rows: [
      {
        topic: "dsa-dpplus",
        lesson: 17,
        title: "Minimum cost for travel passes",
        video: "4pY1bsBpIY4",
        creator: "NeetCode",
        state:
          "D(day) is the smallest cost covering all required trips through this day. Costs are zero through day 0.",
        rule: "Copy yesterday on a nontravel day. Otherwise minimize passPrice + D(day−duration) for 1, 7 and 30 day passes.",
        example:
          "With days [1,2,8] and prices [3,5,20], a week starting on day 1 covers 1 and 2. A day pass covers 8 for a total of 8.",
        time: "O(last day + trips)",
        space: "O(last day)",
        tip: "A seven-day pass starting on day 1 expires before day 8. Count calendar days, including days without trips.",
        problem: "minimum-cost-for-tickets",
      },
      {
        topic: "dsa-dpplus",
        lesson: 18,
        title: "Delete and earn · aggregate by value",
        video: "7FCemBxvGw0",
        creator: "NeetCode",
        state:
          "Combine equal positive values into gain[x] = x·frequency[x]. Picking x blocks only x−1 and x+1.",
        rule: "Use B(0) = 0. For increasing x maximize B(x−1) against gain[x]+B(x−2), treating negative indices as zero.",
        example:
          "[2,2,3,3,3,4] gives gains 4,9,4. Taking only the threes yields 9, more than 4+4.",
        time: "O(n+M)",
        space: "O(M)",
        tip: "M is the largest value. For sparse large keys sort the distinct values and explicitly check adjacency.",
        problem: "delete-and-earn",
      },
      {
        topic: "dsa-dpplus",
        lesson: 19,
        title: "Perfect squares · minimum count",
        video: "HLZLwjzIVGo",
        creator: "NeetCode",
        state: "D(i) is the fewest positive squares summing to i. D(0) = 0.",
        rule: "For each increasing i minimize 1 + D(i−k²) for 1 ≤ k ≤ floor(√i). Every choice leaves a smaller solved amount.",
        example:
          "12 = 4+4+4 uses three squares. Starting with 9 leaves three ones and needs four squares.",
        time: "O(n√n)",
        space: "O(n)",
        tip: "Keep the exact square in the loop. A strict k² < i would miss every one-square answer.",
        problem: "perfect-squares",
      },
      {
        topic: "dsa-dpplus",
        lesson: 20,
        title: "Maximum value of K coins from piles",
        video: "ZRdEd_eun8g",
        creator: "NeetCode",
        state:
          "D(j) is the best value from exactly j coins of processed piles. Seed zero coins at 0, others at −∞.",
        rule: "In a fresh row try t top coins from the new pile, including t = 0. Maximize old[j−t]+prefix[t] for t ≤ j and within the pile.",
        example:
          "With [1,100] and [50,1] shown top first, K = 2 earns 101 by taking both from the first pile.",
        time: "O(K·total coins)",
        space: "O(K) with capped prefixes",
        tip: "A buried coin requires taking every coin above it. Sorting a pile changes the problem.",
        problem: "maximum-value-of-k-coins-from-piles",
      },
      {
        topic: "dsa-dpplus",
        lesson: 21,
        title: "Counting music playlists",
        video: "gk4qzZSmyrs",
        creator: "NeetCode",
        state:
          "D(i,j) counts length-i sequences with j distinct songs from n choices. Replays require at least K intervening songs. Seed D(0,0) = 1.",
        rule: "A new song adds D(i−1,j−1)·(n−j+1). A replay adds D(i−1,j)·max(j−K,0). Return D(goal,n) modulo the requested modulus.",
        example:
          "With n = 2, goal = 3 and K = 1, only ABA and BAB use both songs. The answer is 2.",
        time: "O(goal·n)",
        space: "O(n)",
        tip: "For a replay exclude the K most recent choices. The new-song multiplier uses the distinct count before adding that song.",
        problem: "number-of-music-playlists",
      },
      {
        topic: "dsa-dpplus",
        lesson: 22,
        title: "Profitable schemes · capped states",
        video: "CcLKQLKvOl8",
        creator: "NeetCode",
        state:
          "D(g,p) counts subsets using g members with profit bucket p. Cap p at threshold P. Start with one empty subset at (0,0).",
        rule: "For each job using w > 0 people and earning v, descend g. Add the old count into (g+w,min(P,p+v)) within capacity G. Sum bucket P over g.",
        example:
          "Capacity 3 and jobs (2,4),(1,2) with threshold 4 have two winning subsets. Take the first alone or both.",
        time: "O(nG(P+1))",
        space: "O(G(P+1))",
        tip: "Excess profit can be merged because all future gains are nonnegative. Keep the empty subset when P = 0.",
        problem: "profitable-schemes",
      },
    ],
  },
];
