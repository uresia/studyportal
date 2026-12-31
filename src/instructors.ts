// Public study material only. The keys match the permanent lesson notebook IDs.
export type VideoChoice = { creator: string; label: string; start?: number } & (
  { video: string; playlist?: never } | { playlist: string; video?: never }
);
export type Course = VideoChoice & { topic: string };
export const courses: Course[] = [
  {
    topic: "dp",
    creator: "Striver",
    label: "Dynamic programming · 56 lessons",
    playlist: "PLgUwDviBIf0qUlt5H_kiKYaNSqJ81PMMY",
  },
  {
    topic: "dp",
    creator: "Vivek Gupta",
    label: "Dynamic programming workshop",
    playlist: "PLqf9emQRQrnKA_EeveiXQj_uP25w8_5qL",
  },
  {
    topic: "dp",
    creator: "GeeksforGeeks",
    label: "Dynamic programming problems",
    playlist: "PLqM7alHXFySGbXhWx7sBJEwY2DnhDjmxm",
  },
  {
    topic: "dp",
    creator: "freeCodeCamp",
    label: "Memoization and tabulation with Alvin Zablan",
    video: "oBt53YbR9Kk",
  },
  {
    topic: "arrays",
    creator: "Shradha Khapra · Apna College",
    label: "Data structures and algorithms in C++",
    playlist: "PLfqMhTWNBTe137I_EPQd34TsgV6IO55pt",
  },
  {
    topic: "arrays",
    creator: "CodeWithHarry",
    label: "Data structures and algorithms in Hindi",
    playlist: "PLu0W_9lII9ahIappRPN0MCAgtOu3lQjQi",
  },
  {
    topic: "bigo",
    creator: "Gate Smashers",
    label: "Design and analysis of algorithms",
    playlist: "PLxCzCOWd7aiHcmS4i14bI0VrMbZTUvlTa",
  },
  {
    topic: "arrays",
    creator: "freeCodeCamp",
    label: "Python algorithms and data structures",
    video: "pkYVOmU3MgA",
  },
  {
    topic: "arrays",
    creator: "Apna College",
    label: "Java and data structures",
    playlist: "PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop",
  },
];
export const alternatives: Record<string, VideoChoice[]> = {
  "dp:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "uBA8DkCBdco",
      label: "Introduction to dynamic programming",
    },
    {
      creator: "Nikhil Lohia",
      video: "tHqTq-H5utI",
      label: "Dynamic programming, part 1",
    },
    {
      creator: "Nikhil Lohia",
      video: "fqvwVE0Ds94",
      label: "Dynamic programming, part 2",
    },
    {
      creator: "freeCodeCamp",
      video: "oBt53YbR9Kk",
      label: "Fibonacci with memoization",
      start: 210,
    },
    {
      creator: "freeCodeCamp",
      video: "oBt53YbR9Kk",
      label: "Fibonacci with tabulation",
      start: 11453,
    },
  ],
  "dp:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "3GzA0mz6wp0",
      label: "Climbing stairs",
    },
  ],
  "dp:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "AKqlgskrZwI",
      label: "Frog jump",
    },
  ],
  "dsa-dp1:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "BRmLlJA6ncI",
      label: "House robber",
    },
  ],
  "dp:4": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "hSMJj9AdNBo",
      label: "House robber II",
    },
  ],
  "dp:6": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "KwItlcfF9vE",
      label: "Min cost climbing stairs",
    },
  ],
  "dsa-knapsack:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "tEW-zDckvFw",
      label: "0/1 knapsack in C++",
    },
  ],
  "dsa-dp1:10": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "WBzZCm46mFo",
      label: "Best time to buy and sell stock",
    },
  ],
  "bigo:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "PwKv8fOcriM",
      label: "Time and space complexity",
    },
    {
      creator: "Nikhil Lohia",
      video: "2PydAvq6zvQ",
      label: "Growth rates",
    },
  ],
  "bigo:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "PwKv8fOcriM",
      label: "Time and space complexity",
    },
  ],
  "arrays:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "8wmn7k1TTcI",
      label: "Arrays in C++",
    },
    {
      creator: "Nikhil Lohia",
      video: "4L7exNipj2M",
      label: "Array fundamentals",
    },
    {
      creator: "CS50",
      video: "K1yC1xshF40",
      label: "Array indexing",
    },
  ],
  "arrays:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "0Fxc_jKj2vo",
      label: "Finding duplicates with hashing",
    },
    {
      creator: "Nikhil Lohia",
      video: "TqzbP_3AUR8",
      label: "Checking for common characters",
    },
  ],
  "arrays:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "0Fxc_jKj2vo",
      label: "Two sum with hashing",
    },
    {
      creator: "Nikhil Lohia",
      video: "7jDS9KQEDbI",
      label: "Two sum",
    },
  ],
  "arrays:4": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "NWg38xWYzEg",
      label: "C++ vectors",
    },
  ],
  "dsa-strings:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "sqyCBvEQN9c",
      label: "First unique character",
    },
    {
      creator: "Nikhil Lohia",
      video: "y6ht-CoRI4Q",
      label: "Valid anagrams",
    },
  ],
  "dsa-strings:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "cAB15h6-sWA",
      label: "String compression",
    },
  ],
  "dsa-strings:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "RitppzIdMCo",
      label: "Reverse words in a string",
    },
  ],
  "dsa-strings:4": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "MOSjYaVymcU",
      label: "Strings and character arrays",
    },
  ],
  "dsa-sort:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "1jCFUv-Xlqo",
      label: "Bubble, selection and insertion sort",
    },
    {
      creator: "Nikhil Lohia",
      video: "xQi-8KcAMNw",
      label: "Bubble sort",
    },
    {
      creator: "CS50",
      video: "RT-hUXUWQ2I",
      label: "Bubble sort",
    },
  ],
  "dsa-sort:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "1jCFUv-Xlqo",
      label: "Bubble, selection and insertion sort",
    },
    {
      creator: "Nikhil Lohia",
      video: "RZIrtJ-NgIE",
      label: "Selection sort",
    },
    {
      creator: "CS50",
      video: "3hH8kTHFw2A",
      label: "Selection sort",
    },
    {
      creator: "GeeksforGeeks",
      video: "xWBP4lzkoyM",
      label: "Selection sort",
    },
  ],
  "dsa-sort:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "1jCFUv-Xlqo",
      label: "Bubble, selection and insertion sort",
    },
    {
      creator: "Nikhil Lohia",
      video: "1dxOkfRz6wI",
      label: "Insertion sort",
    },
  ],
  "dsa-divide:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "cQDtOBTy7_Y",
      label: "Merge sort",
    },
    {
      creator: "Nikhil Lohia",
      video: "-qjc4fYsZTU",
      label: "Merge sort",
    },
    {
      creator: "CS50",
      video: "Ns7tGNbtvV4",
      label: "Merge sort",
    },
  ],
  "dsa-divide:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "8MNB0Mba_Dc",
      label: "Quick sort",
    },
    {
      creator: "Nikhil Lohia",
      video: "2SRzQEOaLYw",
      label: "Quick sort",
    },
  ],
  "dsa-divide:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "ynnWDBTdVi0",
      label: "Counting inversions",
    },
  ],
  "dsa-linear:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "J48aGjfjYTI",
      label: "Dutch national flag algorithm",
    },
  ],
  "pointers:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "EbkMABpP52U",
      label: "Container with most water",
    },
    {
      creator: "Nikhil Lohia",
      video: "w7ftYsZtIbs",
      label: "Container with most water",
    },
  ],
  "pointers:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "K-RsltkN63w",
      label: "Three sum",
    },
    {
      creator: "Shradha Khapra · Apna College",
      video: "X6sL8JTROLY",
      label: "Four sum",
    },
  ],
  "pointers:4": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "UHHp8USwx4M",
      label: "Trapping rainwater",
    },
  ],
  "window:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "VXewy91P0S4",
      label: "Permutation in a string",
    },
  ],
  "prefix:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "KDH4mhFVvHw",
      label: "Subarray sum equals K",
    },
  ],
  "binary:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "TbbSJrY5GqQ",
      label: "Iterative and recursive binary search",
    },
    {
      creator: "Nikhil Lohia",
      video: "MBQSC_Shebo",
      label: "Binary search",
    },
    {
      creator: "CS50",
      video: "T98PIp4omUA",
      label: "Binary search",
    },
  ],
  "binary:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "JRAByolWqhw",
      label: "Book allocation",
    },
    {
      creator: "Shradha Khapra · Apna College",
      video: "7wOzDqsfXy0",
      label: "Aggressive cows",
    },
  ],
  "binary:5": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "6WNZQBHWQJs",
      label: "Search a rotated sorted array",
    },
    {
      creator: "Nikhil Lohia",
      video: "iXLMMbdjeNM",
      label: "Search a rotated array",
    },
  ],
  "binary:6": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "RjxD6UXGlhc",
      label: "Peak in a mountain array",
    },
  ],
  "dsa-patterns:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "9IZYqostl2M",
      label: "Kadane’s algorithm",
    },
    {
      creator: "Nikhil Lohia",
      video: "GrNSGC8Z2T0",
      label: "Maximum subarray sum",
    },
  ],
  "dsa-patterns:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "_xqIp2rj8bo",
      label: "Majority element",
    },
  ],
  "dsa-patterns:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "0Fxc_jKj2vo",
      label: "Repeating and missing numbers",
    },
    {
      creator: "Nikhil Lohia",
      video: "lFhiz9ntwqk",
      label: "Find duplicates in an array",
    },
  ],
  "dsa-patterns:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "-1cLK6PaLsQ",
      label: "Merge arrays and next permutation",
    },
  ],
  "dsa-patterns:4": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "TW2m8m_FNJE",
      label: "Product except self",
    },
  ],
  "dsa-matrix:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "XMpdvwUObho",
      label: "Spiral matrix",
    },
  ],
  "dsa-matrix:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "JI_e2RzARbM",
      label: "Flood fill",
    },
    {
      creator: "Shradha Khapra · Apna College",
      video: "AME6baBpswY",
      label: "Number of islands",
    },
    {
      creator: "Nikhil Lohia",
      video: "ZgCZfXPo3hI",
      label: "Count the islands",
    },
  ],
  "dsa-matrix:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "RmXo5SWkhCs",
      label: "Rotting oranges",
    },
    {
      creator: "Nikhil Lohia",
      video: "c2vrwa_gbOE",
      label: "Distance to the nearest zero",
    },
  ],
  "dsa-matrix:4": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "LEFFjgt5i6w",
      label: "Searching a 2D matrix",
    },
  ],
  "linked:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "LyuuqCVkP5I",
      label: "Introduction to linked lists",
    },
    {
      creator: "Nikhil Lohia",
      video: "lrXpTVEAXCM",
      label: "Linked list basics",
    },
    {
      creator: "CS50",
      video: "zQI3FyWm144",
      label: "Singly linked lists",
    },
  ],
  "linked:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "R-CKBYnOv1U",
      label: "Reverse a linked list",
    },
  ],
  "linked:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "nzaHG0dme4g",
      label: "Middle of a linked list",
    },
  ],
  "linked:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "bO5DasTsaRQ",
      label: "Doubly linked lists",
    },
    {
      creator: "Shradha Khapra · Apna College",
      video: "e6lZY5Yha8U",
      label: "Circular linked lists",
    },
    {
      creator: "CS50",
      video: "FHMPswJDCvU",
      label: "Doubly linked lists",
    },
  ],
  "linked:4": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "-1E8ZMS0gSs",
      label: "Detect and remove a cycle",
    },
  ],
  "linked:5": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "f8RPIb-0DDE",
      label: "Merge two sorted lists",
    },
    {
      creator: "Nikhil Lohia",
      video: "0ougDTvVOFI",
      label: "Merge two sorted linked lists",
    },
  ],
  "linked:6": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "-swgIiMIlJo",
      label: "Reverse nodes in groups of K",
    },
  ],
  "linked:7": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "8ze7Zopdsaw",
      label: "Copy a list with random pointers",
    },
  ],
  "stack:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "0X-fV-1ir9c",
      label: "Introduction to stacks",
    },
    {
      creator: "Nikhil Lohia",
      video: "vrVOYj_tF7M",
      label: "Stack fundamentals",
    },
    {
      creator: "CS50",
      video: "hVsNqhEthOk",
      label: "Stacks",
    },
  ],
  "stack:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "NlHupEeDXzY",
      label: "Valid parentheses",
    },
  ],
  "stack:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "Khf9v67Ya30",
      label: "Introduction to queues",
    },
    {
      creator: "Shradha Khapra · Apna College",
      video: "sFvP5Ois0CE",
      label: "Implement a queue using stacks",
    },
    {
      creator: "Nikhil Lohia",
      video: "j-lKqN_NNUE",
      label: "Queue fundamentals",
    },
    {
      creator: "Nikhil Lohia",
      video: "A5eAJmZFgYs",
      label: "Queue using two stacks",
    },
    {
      creator: "CS50",
      video: "3TmUv1uS92s",
      label: "Queues",
    },
  ],
  "stack:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "NKbExYwvjb0",
      label: "Next greater element",
    },
  ],
  "stack:4": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "XwG5cozqfaM",
      label: "Sliding window maximum",
    },
  ],
  "stack:5": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "wHDm-N2m2XY",
      label: "Min stack",
    },
  ],
  "stack:7": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "ysy1o-QEj3k",
      label: "Largest rectangle in a histogram",
    },
  ],
  "recursion:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "9OsMG4fI4OY",
      label: "Recursion fundamentals",
    },
    {
      creator: "Nikhil Lohia",
      video: "FTTHkmnvzlM",
      label: "Recursion",
    },
    {
      creator: "CS50",
      video: "mz6tAJMVmfM",
      label: "Recursion",
    },
  ],
  "recursion:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "4iT-GhvSKzc",
      label: "Fibonacci and recursive search",
    },
    {
      creator: "CS50",
      video: "aCPkszeKRa4",
      label: "Call stacks",
    },
  ],
  "backtrack:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "pNzljlzDCiI",
      label: "Subsets and backtracking",
    },
  ],
  "backtrack:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "jkgZw2WEaqA",
      label: "Combination sum",
    },
  ],
  "backtrack:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "N4gJDGdhpLw",
      label: "Permutations",
    },
  ],
  "backtrack:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "BdSJnIdR-4s",
      label: "N-Queens",
    },
  ],
  "backtrack:4": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "70cP3qtJp-s",
      label: "Sudoku solver",
    },
  ],
  "greedy:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "yggezlvUN2w",
      label: "Fractional knapsack",
    },
  ],
  "dsa-bits:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "r-u4uh3QvsQ",
      label: "Bitwise operators",
    },
    {
      creator: "Nikhil Lohia",
      video: "GuHKKuGjMqQ",
      label: "Bitwise operators",
    },
  ],
  "dsa-bits:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "pNzljlzDCiI",
      label: "Generating subsets with recursion",
    },
  ],
  "dsa-math:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "Y4KdgqV1IqA",
      label: "Euclid’s algorithm",
    },
    {
      creator: "Coding Blocks",
      video: "VWOUh4w_zVI",
      label: "Euclid’s algorithm for GCD",
    },
  ],
  "dsa-math:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "Y4KdgqV1IqA",
      label: "Sieve of Eratosthenes",
    },
  ],
  "dsa-math:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "WBzZCm46mFo",
      label: "Fast powers",
    },
  ],
  "trees:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "eKJrXBCRuNQ",
      label: "Binary tree basics",
    },
  ],
  "trees:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "eKJrXBCRuNQ",
      label: "Tree traversal",
    },
  ],
  "trees:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "RuF7dPfj27Q",
      label: "Binary search trees",
    },
  ],
  "trees:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "ze4JO_ODl3w",
      label: "Find the Kth level",
    },
  ],
  "trees:5": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "33b1M980cCA",
      label: "Build a tree from two traversals",
    },
  ],
  "trees:6": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "FGr-syrhvOA",
      label: "Top view of a binary tree",
    },
  ],
  "dsa-treeplus:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "0s6sCjs_4g0",
      label: "Build a balanced BST",
    },
  ],
  "dsa-treeplus:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "oX5D0uKOMck",
      label: "Lowest common ancestor",
    },
  ],
  "dsa-treeplus:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "aPyDPImR5UM",
      label: "Diameter of a binary tree",
    },
    {
      creator: "Nikhil Lohia",
      video: "zM9N_x_v_24",
      label: "Tree diameter",
    },
  ],
  "graphs:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "RpgyCJBbl5E",
      label: "Introduction to graphs",
    },
  ],
  "graphs:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "scQITTLgFJo",
      label: "Breadth-first traversal",
    },
    {
      creator: "Nikhil Lohia",
      video: "zfwHQNqszP4",
      label: "Breadth-first search",
    },
  ],
  "graphs:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "3czYbhac160",
      label: "Depth-first traversal",
    },
    {
      creator: "Nikhil Lohia",
      video: "bOrCi635kUw",
      label: "Depth-first search",
    },
  ],
  "graphs:4": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "OZClCpPQDR4",
      label: "Undirected cycle with DFS",
    },
    {
      creator: "Shradha Khapra · Apna College",
      video: "MIjOkApZ39g",
      label: "Undirected cycle with BFS",
    },
  ],
  "graphs:5": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "J1yCPIP-K8s",
      label: "Number of provinces",
    },
  ],
  "dsa-dag:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "AcppN5XFt24",
      label: "Directed cycle detection",
    },
  ],
  "dsa-dag:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "BnQpaTZg6Sc",
      label: "Kahn’s algorithm",
    },
  ],
  "dsa-dag:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "lqY8TE0P1S8",
      label: "Kosaraju’s algorithm",
    },
    {
      creator: "GeeksforGeeks",
      video: "5wFyZJ8yH9Q",
      label: "Strongly connected components",
    },
  ],
  "dsa-dag:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "37cJ38HadM4",
      label: "Course schedule",
    },
  ],
  "dsa-shortest:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "8gYBHjtjWBI",
      label: "Dijkstra’s algorithm",
    },
  ],
  "dsa-shortest:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "3rFHlbJ7qKc",
      label: "Bellman–Ford",
    },
  ],
  "dsa-shortest:3": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "iZBXd-vjHUA",
      label: "Floyd–Warshall",
    },
  ],
  "dsa-mst:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "nnrjWxWMo3E",
      label: "Union find with path compression",
    },
  ],
  "dsa-mst:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "inoM6jwj1CA",
      label: "Kruskal’s algorithm",
    },
  ],
  "dsa-mst:2": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "Sflh1z6cIMk",
      label: "Prim’s algorithm",
    },
  ],
  "dsa-connectivity:1": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "6h1SucBNxgc",
      label: "Bridges in a graph",
    },
    {
      creator: "Shradha Khapra · Apna College",
      video: "cn7pov3BEmg",
      label: "Articulation points",
    },
    {
      creator: "GeeksforGeeks",
      video: "thLQYBlz2DM",
      label: "Bridges in a graph",
    },
  ],
  "dsa-design:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "GsY6y0iPaHw",
      label: "Build an LRU cache",
    },
  ],
  "dsa-design:4": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "4mKKolshFD0",
      label: "Circular queue",
    },
  ],
  "dsa-complex:0": [
    {
      creator: "Shradha Khapra · Apna College",
      video: "okhdtEk1iKk",
      label: "C++ STL walkthrough",
    },
  ],
  "dp:7": [
    {
      creator: "Nikhil Lohia",
      video: "Y6B-7ZctiW8",
      label: "Maximum product subarray",
    },
  ],
  "dsa-seq:4": [
    {
      creator: "Nikhil Lohia",
      video: "hK6Git1o42c",
      label: "Word break",
    },
    {
      creator: "freeCodeCamp",
      video: "oBt53YbR9Kk",
      label: "Word construction with memoization",
      start: 7965,
    },
    {
      creator: "freeCodeCamp",
      video: "oBt53YbR9Kk",
      label: "Word construction with tabulation",
      start: 15650,
    },
  ],
  "bigo:2": [
    {
      creator: "Nikhil Lohia",
      video: "-MJ7EIV57dI",
      label: "Big O notation",
    },
  ],
  "arrays:2": [
    {
      creator: "Nikhil Lohia",
      video: "C9V66KyZCP8",
      label: "Group anagrams",
    },
  ],
  "dsa-strings:1": [
    {
      creator: "Nikhil Lohia",
      video: "uX0-xyPkR2w",
      label: "Longest palindromic substring",
    },
  ],
  "dsa-linear:0": [
    {
      creator: "Nikhil Lohia",
      video: "ZcUdXuzOzeU",
      label: "Counting sort",
    },
    {
      creator: "GeeksforGeeks",
      video: "7zuGmKfUt7s",
      label: "Counting sort",
    },
  ],
  "dsa-linear:1": [
    {
      creator: "Nikhil Lohia",
      video: "Tq2tDBLafUk",
      label: "Radix sort",
    },
    {
      creator: "GeeksforGeeks",
      video: "nu4gDuFabIM",
      label: "Radix sort",
    },
  ],
  "dsa-linear:2": [
    {
      creator: "Nikhil Lohia",
      video: "rNdTWHQMvOk",
      label: "Bucket sort",
    },
    {
      creator: "GeeksforGeeks",
      video: "VuXbEb5ywrU",
      label: "Bucket sort",
    },
  ],
  "pointers:2": [
    {
      creator: "Nikhil Lohia",
      video: "k5lIW5XxC7g",
      label: "Move zeroes",
    },
  ],
  "window:3": [
    {
      creator: "Nikhil Lohia",
      video: "SdeaOYoPhIs",
      label: "Minimum window substring",
    },
  ],
  "binary:1": [
    {
      creator: "Nikhil Lohia",
      video: "p07ahfFzMi0",
      label: "Search insert position",
    },
  ],
  "binary:3": [
    {
      creator: "Nikhil Lohia",
      video: "ExOI4bCWyS8",
      label: "Linear search",
    },
    {
      creator: "CS50",
      video: "TwsgCHYmbbA",
      label: "Linear search",
    },
    {
      creator: "GeeksforGeeks",
      video: "4GPdGsB3OSc",
      label: "Linear search",
    },
  ],
  "binary:4": [
    {
      creator: "Nikhil Lohia",
      video: "bvaYNDKp830",
      label: "First and last index",
    },
  ],
  "greedy:0": [
    {
      creator: "Nikhil Lohia",
      video: "wCBtjZxw1xY",
      label: "Insert an interval",
    },
  ],
  "dsa-bits:2": [
    {
      creator: "Nikhil Lohia",
      video: "KNOw_goVGas",
      label: "Single non-repeating number",
    },
  ],
  "dsa-treeplus:4": [
    {
      creator: "Nikhil Lohia",
      video: "Q9DrSCqg1rw",
      label: "Serialize and deserialize a tree",
    },
  ],
  "arrays:5": [
    {
      creator: "CS50",
      video: "nvzVHwrrub0",
      label: "Hash tables",
    },
  ],
  "tries:0": [
    {
      creator: "CS50",
      video: "MC-iQHFdEDI",
      label: "Tries",
    },
  ],
  "dsa-seq:0": [
    {
      creator: "GeeksforGeeks",
      video: "Ns4LCeeOFS4",
      label: "Longest increasing subsequence",
    },
  ],
  "dsa-seq:1": [
    {
      creator: "GeeksforGeeks",
      video: "HgUOWB0StNE",
      label: "Longest common subsequence",
    },
  ],
  "dsa-matching:2": [
    {
      creator: "GeeksforGeeks",
      video: "oxd_Z1osgCk",
      label: "Rabin–Karp",
    },
  ],
  "dsa-dp1:4": [
    {
      creator: "freeCodeCamp",
      video: "oBt53YbR9Kk",
      label: "Grid paths with memoization",
      start: 2319,
    },
    {
      creator: "freeCodeCamp",
      video: "oBt53YbR9Kk",
      label: "Grid paths with tabulation",
      start: 12137,
    },
  ],
  "dsa-dp1:1": [
    {
      creator: "freeCodeCamp",
      video: "oBt53YbR9Kk",
      label: "Fewest coins with bestSum",
      start: 6726,
    },
    {
      creator: "freeCodeCamp",
      video: "oBt53YbR9Kk",
      label: "Tabulating bestSum",
      start: 14841,
    },
  ],
};
