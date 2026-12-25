// ByteCode study order. Source: https://neetcode.io/practice/practice/neetcode150
const phaseData = [
 {
  "title": "Contains Duplicate",
  "level": "Easy",
  "url": "https://leetcode.com/problems/contains-duplicate/",
  "original": 25,
  "group": "Arrays & Hashing"
 },
 {
  "title": "Valid Anagram",
  "level": "Easy",
  "url": "https://leetcode.com/problems/valid-anagram/",
  "original": 27,
  "group": "Arrays & Hashing"
 },
 {
  "title": "Two Sum",
  "level": "Easy",
  "url": "https://leetcode.com/problems/two-sum/",
  "original": 26,
  "group": "Arrays & Hashing"
 },
 {
  "title": "Group Anagrams",
  "level": "Medium",
  "url": "https://leetcode.com/problems/group-anagrams/",
  "original": 29,
  "group": "Arrays & Hashing"
 },
 {
  "title": "Top K Frequent Elements",
  "level": "Medium",
  "url": "https://leetcode.com/problems/top-k-frequent-elements/",
  "original": 150,
  "group": "Arrays & Hashing"
 },
 {
  "title": "Encode and Decode Strings",
  "level": "Medium",
  "url": "https://neetcode.io/problems/string-encode-and-decode/question",
  "original": 0,
  "desc": "Round-trip a list of strings through a single string, even when the inputs contain separators.",
  "hint": "Write each length before a delimiter, then read exactly that many characters. Test empty strings.",
  "group": "Arrays & Hashing"
 },
 {
  "title": "Product of Array Except Self",
  "level": "Medium",
  "url": "https://leetcode.com/problems/product-of-array-except-self/",
  "original": 7,
  "group": "Arrays & Hashing"
 },
 {
  "title": "Valid Sudoku",
  "level": "Medium",
  "url": "https://leetcode.com/problems/valid-sudoku/",
  "original": 31,
  "group": "Arrays & Hashing"
 },
 {
  "title": "Longest Consecutive Sequence",
  "level": "Medium",
  "url": "https://leetcode.com/problems/longest-consecutive-sequence/",
  "original": 30,
  "group": "Arrays & Hashing"
 },
 {
  "title": "Valid Palindrome",
  "level": "Easy",
  "url": "https://leetcode.com/problems/valid-palindrome/",
  "original": 37,
  "group": "Two Pointers"
 },
 {
  "title": "Two Sum II",
  "level": "Medium",
  "url": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
  "original": 41,
  "group": "Two Pointers"
 },
 {
  "title": "3Sum",
  "level": "Medium",
  "url": "https://leetcode.com/problems/3sum/",
  "original": 42,
  "group": "Two Pointers"
 },
 {
  "title": "Container With Most Water",
  "level": "Medium",
  "url": "https://leetcode.com/problems/container-with-most-water/",
  "original": 45,
  "group": "Two Pointers"
 },
 {
  "title": "Trapping Rain Water",
  "level": "Hard",
  "url": "https://leetcode.com/problems/trapping-rain-water/",
  "original": 47,
  "group": "Two Pointers"
 },
 {
  "title": "Best Time to Buy and Sell Stock",
  "level": "Easy",
  "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
  "original": 4,
  "group": "Sliding Window"
 },
 {
  "title": "Longest Substring Without Repeating Characters",
  "level": "Medium",
  "url": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
  "original": 53,
  "group": "Sliding Window"
 },
 {
  "title": "Longest Repeating Character Replacement",
  "level": "Medium",
  "url": "https://leetcode.com/problems/longest-repeating-character-replacement/",
  "original": 57,
  "group": "Sliding Window"
 },
 {
  "title": "Permutation in String",
  "level": "Medium",
  "url": "https://leetcode.com/problems/permutation-in-string/",
  "original": 54,
  "group": "Sliding Window"
 },
 {
  "title": "Minimum Window Substring",
  "level": "Hard",
  "url": "https://leetcode.com/problems/minimum-window-substring/",
  "original": 59,
  "group": "Sliding Window"
 },
 {
  "title": "Sliding Window Maximum",
  "level": "Hard",
  "url": "https://leetcode.com/problems/sliding-window-maximum/",
  "original": 60,
  "group": "Sliding Window"
 },
 {
  "title": "Binary Search",
  "level": "Easy",
  "url": "https://leetcode.com/problems/binary-search/",
  "original": 85,
  "group": "Binary Search"
 },
 {
  "title": "Search a 2D Matrix",
  "level": "Medium",
  "url": "https://leetcode.com/problems/search-a-2d-matrix/",
  "original": 92,
  "group": "Binary Search"
 },
 {
  "title": "Koko Eating Bananas",
  "level": "Medium",
  "url": "https://leetcode.com/problems/koko-eating-bananas/",
  "original": 93,
  "group": "Binary Search"
 },
 {
  "title": "Find Minimum in Rotated Sorted Array",
  "level": "Medium",
  "url": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
  "original": 90,
  "group": "Binary Search"
 },
 {
  "title": "Search in Rotated Sorted Array",
  "level": "Medium",
  "url": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
  "original": 89,
  "group": "Binary Search"
 },
 {
  "title": "Time Based Key-Value Store",
  "level": "Medium",
  "url": "https://leetcode.com/problems/time-based-key-value-store/",
  "original": 0,
  "desc": "Retrieve a key’s latest value at or before a requested time.",
  "hint": "Keep ordered timestamps per key and search for the rightmost timestamp no greater than the query.",
  "group": "Binary Search"
 },
 {
  "title": "Median of Two Sorted Arrays",
  "level": "Hard",
  "url": "https://leetcode.com/problems/median-of-two-sorted-arrays/",
  "original": 95,
  "group": "Binary Search"
 },
 {
  "title": "Reverse Linked List",
  "level": "Easy",
  "url": "https://leetcode.com/problems/reverse-linked-list/",
  "original": 97,
  "group": "Linked List"
 },
 {
  "title": "Merge Two Sorted Lists",
  "level": "Easy",
  "url": "https://leetcode.com/problems/merge-two-sorted-lists/",
  "original": 76,
  "group": "Linked List"
 },
 {
  "title": "Linked List Cycle",
  "level": "Easy",
  "url": "https://leetcode.com/problems/linked-list-cycle/",
  "original": 99,
  "group": "Linked List"
 },
 {
  "title": "Reorder List",
  "level": "Medium",
  "url": "https://leetcode.com/problems/reorder-list/",
  "original": 104,
  "group": "Linked List"
 },
 {
  "title": "Remove Nth Node From End of List",
  "level": "Medium",
  "url": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
  "original": 102,
  "group": "Linked List"
 },
 {
  "title": "Copy List with Random Pointer",
  "level": "Medium",
  "url": "https://leetcode.com/problems/copy-list-with-random-pointer/",
  "original": 105,
  "group": "Linked List"
 },
 {
  "title": "Add Two Numbers",
  "level": "Medium",
  "url": "https://leetcode.com/problems/add-two-numbers/",
  "original": 101,
  "group": "Linked List"
 },
 {
  "title": "Find the Duplicate Number",
  "level": "Medium",
  "url": "https://leetcode.com/problems/find-the-duplicate-number/",
  "original": 10,
  "group": "Linked List"
 },
 {
  "title": "LRU Cache",
  "level": "Medium",
  "url": "https://leetcode.com/problems/lru-cache/",
  "original": 0,
  "desc": "Support reads and writes with eviction of the least recently used entry.",
  "hint": "Map keys to nodes in a doubly linked list. Moving a node on a read is essential.",
  "group": "Linked List"
 },
 {
  "title": "Merge k Sorted Lists",
  "level": "Hard",
  "url": "https://leetcode.com/problems/merge-k-sorted-lists/",
  "original": 107,
  "group": "Linked List"
 },
 {
  "title": "Reverse Nodes in k-Group",
  "level": "Hard",
  "url": "https://leetcode.com/problems/reverse-nodes-in-k-group/",
  "original": 108,
  "group": "Linked List"
 },
 {
  "title": "Valid Parentheses",
  "level": "Easy",
  "url": "https://leetcode.com/problems/valid-parentheses/",
  "original": 109,
  "group": "Stack"
 },
 {
  "title": "Min Stack",
  "level": "Medium",
  "url": "https://leetcode.com/problems/min-stack/",
  "original": 113,
  "group": "Stack"
 },
 {
  "title": "Evaluate Reverse Polish Notation",
  "level": "Medium",
  "url": "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
  "original": 114,
  "group": "Stack"
 },
 {
  "title": "Daily Temperatures",
  "level": "Medium",
  "url": "https://leetcode.com/problems/daily-temperatures/",
  "original": 115,
  "group": "Stack"
 },
 {
  "title": "Car Fleet",
  "level": "Medium",
  "url": "https://leetcode.com/problems/car-fleet/",
  "original": 0,
  "desc": "Count the groups of cars that reach a target without passing.",
  "hint": "Sort by position from the target backward. Only a strictly larger arrival time creates another fleet.",
  "group": "Stack"
 },
 {
  "title": "Largest Rectangle in Histogram",
  "level": "Hard",
  "url": "https://leetcode.com/problems/largest-rectangle-in-histogram/",
  "original": 119,
  "group": "Stack"
 },
 {
  "title": "Invert Binary Tree",
  "level": "Easy",
  "url": "https://leetcode.com/problems/invert-binary-tree/",
  "original": 134,
  "group": "Trees"
 },
 {
  "title": "Maximum Depth of Binary Tree",
  "level": "Easy",
  "url": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
  "original": 133,
  "group": "Trees"
 },
 {
  "title": "Diameter of Binary Tree",
  "level": "Easy",
  "url": "https://leetcode.com/problems/diameter-of-binary-tree/",
  "original": 136,
  "group": "Trees"
 },
 {
  "title": "Balanced Binary Tree",
  "level": "Easy",
  "url": "https://leetcode.com/problems/balanced-binary-tree/",
  "original": 0,
  "desc": "Check whether every node has left and right subtree heights differing by at most one.",
  "hint": "Return a height or an imbalance sentinel in one postorder traversal.",
  "group": "Trees"
 },
 {
  "title": "Same Tree",
  "level": "Easy",
  "url": "https://leetcode.com/problems/same-tree/",
  "original": 135,
  "group": "Trees"
 },
 {
  "title": "Subtree of Another Tree",
  "level": "Easy",
  "url": "https://leetcode.com/problems/subtree-of-another-tree/",
  "original": 0,
  "desc": "Check whether a smaller tree appears exactly inside a larger one.",
  "hint": "Separate searching for a candidate root from checking exact structure and values.",
  "group": "Trees"
 },
 {
  "title": "Lowest Common Ancestor of a BST",
  "level": "Medium",
  "url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
  "original": 0,
  "desc": "Find the lowest shared ancestor of two nodes in a binary search tree.",
  "hint": "If both values are on the same side, descend there. The split point may equal one of the nodes.",
  "group": "Trees"
 },
 {
  "title": "Binary Tree Level Order Traversal",
  "level": "Medium",
  "url": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
  "original": 137,
  "group": "Trees"
 },
 {
  "title": "Binary Tree Right Side View",
  "level": "Medium",
  "url": "https://leetcode.com/problems/binary-tree-right-side-view/",
  "original": 142,
  "group": "Trees"
 },
 {
  "title": "Count Good Nodes in Binary Tree",
  "level": "Medium",
  "url": "https://leetcode.com/problems/count-good-nodes-in-binary-tree/",
  "original": 0,
  "desc": "Count nodes whose value is at least every earlier value on their root path.",
  "hint": "Pass a path maximum down each branch. Do not let a sibling change it.",
  "group": "Trees"
 },
 {
  "title": "Validate Binary Search Tree",
  "level": "Medium",
  "url": "https://leetcode.com/problems/validate-binary-search-tree/",
  "original": 138,
  "group": "Trees"
 },
 {
  "title": "Kth Smallest Element in a BST",
  "level": "Medium",
  "url": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
  "original": 139,
  "group": "Trees"
 },
 {
  "title": "Construct Binary Tree from Preorder and Inorder Traversal",
  "level": "Medium",
  "url": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
  "original": 141,
  "group": "Trees"
 },
 {
  "title": "Binary Tree Maximum Path Sum",
  "level": "Hard",
  "url": "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
  "original": 143,
  "group": "Trees"
 },
 {
  "title": "Serialize and Deserialize Binary Tree",
  "level": "Hard",
  "url": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
  "original": 144,
  "group": "Trees"
 },
 {
  "title": "Implement Trie",
  "level": "Medium",
  "url": "https://leetcode.com/problems/implement-trie-prefix-tree/",
  "original": 245,
  "group": "Tries"
 },
 {
  "title": "Design Add and Search Words Data Structure",
  "level": "Medium",
  "url": "https://leetcode.com/problems/design-add-and-search-words-data-structure/",
  "original": 246,
  "group": "Tries"
 },
 {
  "title": "Word Search II",
  "level": "Hard",
  "url": "https://leetcode.com/problems/word-search-ii/",
  "original": 251,
  "group": "Tries"
 },
 {
  "title": "Subsets",
  "level": "Medium",
  "url": "https://leetcode.com/problems/subsets/",
  "original": 161,
  "group": "Backtracking"
 },
 {
  "title": "Combination Sum",
  "level": "Medium",
  "url": "https://leetcode.com/problems/combination-sum/",
  "original": 163,
  "group": "Backtracking"
 },
 {
  "title": "Combination Sum II",
  "level": "Medium",
  "url": "https://leetcode.com/problems/combination-sum-ii/",
  "original": 164,
  "group": "Backtracking"
 },
 {
  "title": "Permutations",
  "level": "Medium",
  "url": "https://leetcode.com/problems/permutations/",
  "original": 162,
  "group": "Backtracking"
 },
 {
  "title": "Subsets II",
  "level": "Medium",
  "url": "https://leetcode.com/problems/subsets-ii/",
  "original": 0,
  "desc": "Generate unique subsets when input values can repeat.",
  "hint": "Sort first and skip duplicate candidates only at the same recursion depth.",
  "group": "Backtracking"
 },
 {
  "title": "Generate Parentheses",
  "level": "Medium",
  "url": "https://leetcode.com/problems/generate-parentheses/",
  "original": 165,
  "group": "Backtracking"
 },
 {
  "title": "Word Search",
  "level": "Medium",
  "url": "https://leetcode.com/problems/word-search/",
  "original": 166,
  "group": "Backtracking"
 },
 {
  "title": "Palindrome Partitioning",
  "level": "Medium",
  "url": "https://leetcode.com/problems/palindrome-partitioning/",
  "original": 0,
  "desc": "List every way to split a string into palindromic pieces.",
  "hint": "Try a palindromic prefix and recurse on the remaining suffix. Undo each choice.",
  "group": "Backtracking"
 },
 {
  "title": "Letter Combinations of a Phone Number",
  "level": "Medium",
  "url": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
  "original": 0,
  "desc": "Generate the letter strings represented by a sequence of phone keypad digits.",
  "hint": "Choose one letter per digit and advance the digit index. Check empty input separately.",
  "group": "Backtracking"
 },
 {
  "title": "N-Queens",
  "level": "Hard",
  "url": "https://leetcode.com/problems/n-queens/",
  "original": 167,
  "group": "Backtracking"
 },
 {
  "title": "Kth Largest Element in a Stream",
  "level": "Easy",
  "url": "https://leetcode.com/problems/kth-largest-element-in-a-stream/",
  "original": 146,
  "group": "Heap / Priority Queue"
 },
 {
  "title": "Last Stone Weight",
  "level": "Easy",
  "url": "https://leetcode.com/problems/last-stone-weight/",
  "original": 145,
  "group": "Heap / Priority Queue"
 },
 {
  "title": "K Closest Points to Origin",
  "level": "Medium",
  "url": "https://leetcode.com/problems/k-closest-points-to-origin/",
  "original": 151,
  "group": "Heap / Priority Queue"
 },
 {
  "title": "Kth Largest Element in an Array",
  "level": "Medium",
  "url": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
  "original": 149,
  "group": "Heap / Priority Queue"
 },
 {
  "title": "Task Scheduler",
  "level": "Medium",
  "url": "https://leetcode.com/problems/task-scheduler/",
  "original": 153,
  "group": "Heap / Priority Queue"
 },
 {
  "title": "Design Twitter",
  "level": "Medium",
  "url": "https://leetcode.com/problems/design-twitter/",
  "original": 0,
  "desc": "Design a feed of the most recent posts from a user and the accounts they follow.",
  "hint": "Merge the most recent end of each ordered timeline. Stop after ten posts.",
  "group": "Heap / Priority Queue"
 },
 {
  "title": "Find Median from Data Stream",
  "level": "Hard",
  "url": "https://leetcode.com/problems/find-median-from-data-stream/",
  "original": 155,
  "group": "Heap / Priority Queue"
 },
 {
  "title": "Number of Islands",
  "level": "Medium",
  "url": "https://leetcode.com/problems/number-of-islands/",
  "original": 173,
  "group": "Graphs"
 },
 {
  "title": "Max Area of Island",
  "level": "Medium",
  "url": "https://leetcode.com/problems/max-area-of-island/",
  "original": 0,
  "desc": "Find the largest four-connected island in a binary grid.",
  "hint": "Count cells during each flood fill and retain the largest count. Mark before adding a neighbor.",
  "group": "Graphs"
 },
 {
  "title": "Clone Graph",
  "level": "Medium",
  "url": "https://leetcode.com/problems/clone-graph/",
  "original": 174,
  "group": "Graphs"
 },
 {
  "title": "Walls and Gates",
  "level": "Medium",
  "url": "https://neetcode.io/problems/islands-and-treasure/question",
  "original": 0,
  "desc": "Fill each reachable land cell with its distance to the nearest treasure.",
  "hint": "Start one breadth-first search with all treasure cells already in the queue.",
  "group": "Graphs"
 },
 {
  "title": "Rotting Oranges",
  "level": "Medium",
  "url": "https://leetcode.com/problems/rotting-oranges/",
  "original": 175,
  "group": "Graphs"
 },
 {
  "title": "Pacific Atlantic Water Flow",
  "level": "Medium",
  "url": "https://leetcode.com/problems/pacific-atlantic-water-flow/",
  "original": 0,
  "desc": "Find cells from which water can flow to both oceans.",
  "hint": "Start at each ocean and walk uphill or level in reverse. Intersect the two visited sets.",
  "group": "Graphs"
 },
 {
  "title": "Surrounded Regions",
  "level": "Medium",
  "url": "https://leetcode.com/problems/surrounded-regions/",
  "original": 0,
  "desc": "Capture enclosed regions while keeping regions that touch the border.",
  "hint": "Protect all open cells reachable from any boundary before flipping the remaining cells.",
  "group": "Graphs"
 },
 {
  "title": "Course Schedule",
  "level": "Medium",
  "url": "https://leetcode.com/problems/course-schedule/",
  "original": 176,
  "group": "Graphs"
 },
 {
  "title": "Course Schedule II",
  "level": "Medium",
  "url": "https://leetcode.com/problems/course-schedule-ii/",
  "original": 177,
  "group": "Graphs"
 },
 {
  "title": "Graph Valid Tree",
  "level": "Medium",
  "url": "https://neetcode.io/problems/valid-tree/question",
  "original": 0,
  "desc": "Decide whether undirected edges form one tree over all vertices.",
  "hint": "Combine connectivity with exactly n minus one edges, or reject cycles during union.",
  "group": "Graphs"
 },
 {
  "title": "Number of Connected Components in an Undirected Graph",
  "level": "Medium",
  "url": "https://neetcode.io/problems/count-connected-components/question",
  "original": 0,
  "desc": "Count connected groups in an undirected graph including isolated vertices.",
  "hint": "Start with one group per vertex. Decrement only when two distinct roots merge.",
  "group": "Graphs"
 },
 {
  "title": "Redundant Connection",
  "level": "Medium",
  "url": "https://leetcode.com/problems/redundant-connection/",
  "original": 186,
  "group": "Graphs"
 },
 {
  "title": "Word Ladder",
  "level": "Hard",
  "url": "https://leetcode.com/problems/word-ladder/",
  "original": 179,
  "group": "Graphs"
 },
 {
  "title": "Network Delay Time",
  "level": "Medium",
  "url": "https://leetcode.com/problems/network-delay-time/",
  "original": 188,
  "group": "Advanced Graphs"
 },
 {
  "title": "Reconstruct Itinerary",
  "level": "Hard",
  "url": "https://leetcode.com/problems/reconstruct-itinerary/",
  "original": 0,
  "desc": "Use each ticket once to construct the smallest valid itinerary in lexical order.",
  "hint": "Consume ordered outgoing edges and append each airport when no ticket remains. Reverse the finished path.",
  "group": "Advanced Graphs"
 },
 {
  "title": "Min Cost to Connect All Points",
  "level": "Medium",
  "url": "https://leetcode.com/problems/min-cost-to-connect-all-points/",
  "original": 190,
  "group": "Advanced Graphs"
 },
 {
  "title": "Swim in Rising Water",
  "level": "Hard",
  "url": "https://leetcode.com/problems/swim-in-rising-water/",
  "original": 191,
  "group": "Advanced Graphs"
 },
 {
  "title": "Alien Dictionary",
  "level": "Hard",
  "url": "https://neetcode.io/problems/foreign-dictionary/question",
  "original": 0,
  "desc": "Infer a valid alphabet order from a sorted dictionary of unfamiliar words.",
  "hint": "Use only the first mismatch of neighboring words. Reject reversed prefixes and cycles.",
  "group": "Advanced Graphs"
 },
 {
  "title": "Cheapest Flights Within K Stops",
  "level": "Medium",
  "url": "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
  "original": 189,
  "group": "Advanced Graphs"
 },
 {
  "title": "Climbing Stairs",
  "level": "Easy",
  "url": "https://leetcode.com/problems/climbing-stairs/",
  "original": 205,
  "group": "1-D Dynamic Programming"
 },
 {
  "title": "Min Cost Climbing Stairs",
  "level": "Easy",
  "url": "https://leetcode.com/problems/min-cost-climbing-stairs/",
  "original": 206,
  "group": "1-D Dynamic Programming"
 },
 {
  "title": "House Robber",
  "level": "Medium",
  "url": "https://leetcode.com/problems/house-robber/",
  "original": 209,
  "group": "1-D Dynamic Programming"
 },
 {
  "title": "House Robber II",
  "level": "Medium",
  "url": "https://leetcode.com/problems/house-robber-ii/",
  "original": 210,
  "group": "1-D Dynamic Programming"
 },
 {
  "title": "Longest Palindromic Substring",
  "level": "Medium",
  "url": "https://leetcode.com/problems/longest-palindromic-substring/",
  "original": 0,
  "desc": "Return a longest contiguous palindrome.",
  "hint": "Expand around each character and each gap to capture odd and even lengths.",
  "group": "1-D Dynamic Programming"
 },
 {
  "title": "Palindromic Substrings",
  "level": "Medium",
  "url": "https://leetcode.com/problems/palindromic-substrings/",
  "original": 0,
  "desc": "Count all palindromic substring occurrences, including equal text at different positions.",
  "hint": "Each successful expansion around a center represents one occurrence.",
  "group": "1-D Dynamic Programming"
 },
 {
  "title": "Decode Ways",
  "level": "Medium",
  "url": "https://leetcode.com/problems/decode-ways/",
  "original": 214,
  "group": "1-D Dynamic Programming"
 },
 {
  "title": "Coin Change",
  "level": "Medium",
  "url": "https://leetcode.com/problems/coin-change/",
  "original": 211,
  "group": "1-D Dynamic Programming"
 },
 {
  "title": "Maximum Product Subarray",
  "level": "Medium",
  "url": "https://leetcode.com/problems/maximum-product-subarray/",
  "original": 0,
  "desc": "Find the largest product of a nonempty contiguous segment.",
  "hint": "Retain both minimum and maximum ending products. A negative multiplier exchanges their roles.",
  "group": "1-D Dynamic Programming"
 },
 {
  "title": "Word Break",
  "level": "Medium",
  "url": "https://leetcode.com/problems/word-break/",
  "original": 213,
  "group": "1-D Dynamic Programming"
 },
 {
  "title": "Longest Increasing Subsequence",
  "level": "Medium",
  "url": "https://leetcode.com/problems/longest-increasing-subsequence/",
  "original": 212,
  "group": "1-D Dynamic Programming"
 },
 {
  "title": "Partition Equal Subset Sum",
  "level": "Medium",
  "url": "https://leetcode.com/problems/partition-equal-subset-sum/",
  "original": 226,
  "group": "1-D Dynamic Programming"
 },
 {
  "title": "Unique Paths",
  "level": "Medium",
  "url": "https://leetcode.com/problems/unique-paths/",
  "original": 221,
  "group": "2-D Dynamic Programming"
 },
 {
  "title": "Longest Common Subsequence",
  "level": "Medium",
  "url": "https://leetcode.com/problems/longest-common-subsequence/",
  "original": 224,
  "group": "2-D Dynamic Programming"
 },
 {
  "title": "Best Time to Buy and Sell Stock with Cooldown",
  "level": "Medium",
  "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/",
  "original": 0,
  "desc": "Maximize stock profit with a mandatory idle day after a sale.",
  "hint": "Track holding, just sold and resting as separate states. Use prior-day values for each transition.",
  "group": "2-D Dynamic Programming"
 },
 {
  "title": "Coin Change II",
  "level": "Medium",
  "url": "https://leetcode.com/problems/coin-change-ii/",
  "original": 0,
  "desc": "Count combinations of unlimited coins that make a target amount.",
  "hint": "Start with one way to form zero. Process coins outside the ascending amount loop.",
  "group": "2-D Dynamic Programming"
 },
 {
  "title": "Target Sum",
  "level": "Medium",
  "url": "https://leetcode.com/problems/target-sum/",
  "original": 0,
  "desc": "Count sign assignments that reach a given target.",
  "hint": "Map each reachable sum to its count and branch to both signs. Preserve both choices for zero.",
  "group": "2-D Dynamic Programming"
 },
 {
  "title": "Interleaving String",
  "level": "Medium",
  "url": "https://leetcode.com/problems/interleaving-string/",
  "original": 0,
  "desc": "Can two strings interleave to make a third while preserving each input’s order?",
  "hint": "After consuming i and j characters, the next target index is i plus j.",
  "group": "2-D Dynamic Programming"
 },
 {
  "title": "Longest Increasing Path in a Matrix",
  "level": "Hard",
  "url": "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/",
  "original": 132,
  "group": "2-D Dynamic Programming"
 },
 {
  "title": "Distinct Subsequences",
  "level": "Hard",
  "url": "https://leetcode.com/problems/distinct-subsequences/",
  "original": 227,
  "group": "2-D Dynamic Programming"
 },
 {
  "title": "Edit Distance",
  "level": "Medium",
  "url": "https://leetcode.com/problems/edit-distance/",
  "original": 225,
  "group": "2-D Dynamic Programming"
 },
 {
  "title": "Burst Balloons",
  "level": "Hard",
  "url": "https://leetcode.com/problems/burst-balloons/",
  "original": 228,
  "group": "2-D Dynamic Programming"
 },
 {
  "title": "Regular Expression Matching",
  "level": "Hard",
  "url": "https://leetcode.com/problems/regular-expression-matching/",
  "original": 0,
  "desc": "Match a whole string against a pattern with dot and star operators.",
  "hint": "Memoize text and pattern indices. A starred token can be skipped or consume a matching character.",
  "group": "2-D Dynamic Programming"
 },
 {
  "title": "Maximum Subarray",
  "level": "Medium",
  "url": "https://leetcode.com/problems/maximum-subarray/",
  "original": 6,
  "group": "Greedy"
 },
 {
  "title": "Jump Game",
  "level": "Medium",
  "url": "https://leetcode.com/problems/jump-game/",
  "original": 197,
  "group": "Greedy"
 },
 {
  "title": "Jump Game II",
  "level": "Medium",
  "url": "https://leetcode.com/problems/jump-game-ii/",
  "original": 9,
  "group": "Greedy"
 },
 {
  "title": "Gas Station",
  "level": "Medium",
  "url": "https://leetcode.com/problems/gas-station/",
  "original": 198,
  "group": "Greedy"
 },
 {
  "title": "Hand of Straights",
  "level": "Medium",
  "url": "https://leetcode.com/problems/hand-of-straights/",
  "original": 202,
  "group": "Greedy"
 },
 {
  "title": "Merge Triplets to Form Target Triplet",
  "level": "Medium",
  "url": "https://leetcode.com/problems/merge-triplets-to-form-target-triplet/",
  "original": 0,
  "desc": "Can componentwise maxima of selected triples form the target?",
  "hint": "Discard any triple that exceeds any target component. Check whether each target coordinate remains attainable.",
  "group": "Greedy"
 },
 {
  "title": "Partition Labels",
  "level": "Medium",
  "url": "https://leetcode.com/problems/partition-labels/",
  "original": 199,
  "group": "Greedy"
 },
 {
  "title": "Valid Parenthesis String",
  "level": "Medium",
  "url": "https://leetcode.com/problems/valid-parenthesis-string/",
  "original": 0,
  "desc": "Check a parentheses string in which stars can open, close or disappear.",
  "hint": "Track a range of possible open counts. Reject a negative upper bound and clamp the lower bound to zero.",
  "group": "Greedy"
 },
 {
  "title": "Insert Interval",
  "level": "Medium",
  "url": "https://leetcode.com/problems/insert-interval/",
  "original": 80,
  "group": "Intervals"
 },
 {
  "title": "Merge Intervals",
  "level": "Medium",
  "url": "https://leetcode.com/problems/merge-intervals/",
  "original": 79,
  "group": "Intervals"
 },
 {
  "title": "Non-Overlapping Intervals",
  "level": "Medium",
  "url": "https://leetcode.com/problems/non-overlapping-intervals/",
  "original": 81,
  "group": "Intervals"
 },
 {
  "title": "Meeting Rooms",
  "level": "Easy",
  "url": "https://neetcode.io/problems/meeting-schedule/question",
  "original": 0,
  "desc": "Check whether a single person can attend every scheduled meeting.",
  "hint": "Sort by start time. End-to-start contact is allowed.",
  "group": "Intervals"
 },
 {
  "title": "Meeting Rooms II",
  "level": "Medium",
  "url": "https://neetcode.io/problems/meeting-schedule-ii/question",
  "original": 0,
  "desc": "Find the fewest simultaneous rooms required by all meetings.",
  "hint": "Keep ending times in a min-heap. Release every finished meeting before adding the next one.",
  "group": "Intervals"
 },
 {
  "title": "Minimum Interval to Include Each Query",
  "level": "Hard",
  "url": "https://leetcode.com/problems/minimum-interval-to-include-each-query/",
  "original": 0,
  "desc": "For each point, find the shortest input interval containing it.",
  "hint": "Sort queries and intervals. Add eligible intervals to a length heap and remove expired tops.",
  "group": "Intervals"
 },
 {
  "title": "Single Number",
  "level": "Easy",
  "url": "https://leetcode.com/problems/single-number/",
  "original": 229,
  "group": "Bit Manipulation"
 },
 {
  "title": "Number of 1 Bits",
  "level": "Easy",
  "url": "https://leetcode.com/problems/number-of-1-bits/",
  "original": 230,
  "group": "Bit Manipulation"
 },
 {
  "title": "Counting Bits",
  "level": "Easy",
  "url": "https://leetcode.com/problems/counting-bits/",
  "original": 208,
  "group": "Bit Manipulation"
 },
 {
  "title": "Reverse Bits",
  "level": "Easy",
  "url": "https://leetcode.com/problems/reverse-bits/",
  "original": 231,
  "group": "Bit Manipulation"
 },
 {
  "title": "Missing Number",
  "level": "Easy",
  "url": "https://leetcode.com/problems/missing-number/",
  "original": 0,
  "desc": "Find the absent integer from zero through n in a distinct list of n values.",
  "hint": "XOR the complete range with the input. Include the endpoint n.",
  "group": "Bit Manipulation"
 },
 {
  "title": "Sum of Two Integers",
  "level": "Medium",
  "url": "https://leetcode.com/problems/sum-of-two-integers/",
  "original": 235,
  "group": "Bit Manipulation"
 },
 {
  "title": "Reverse Integer",
  "level": "Medium",
  "url": "https://leetcode.com/problems/reverse-integer/",
  "original": 0,
  "desc": "Reverse a signed decimal integer within the required 32-bit range.",
  "hint": "Check the allowed magnitude before each multiply-and-add. Negative and positive limits differ by one.",
  "group": "Bit Manipulation"
 },
 {
  "title": "Rotate Image",
  "level": "Medium",
  "url": "https://leetcode.com/problems/rotate-image/",
  "original": 127,
  "group": "Math & Geometry"
 },
 {
  "title": "Spiral Matrix",
  "level": "Medium",
  "url": "https://leetcode.com/problems/spiral-matrix/",
  "original": 125,
  "group": "Math & Geometry"
 },
 {
  "title": "Set Matrix Zeroes",
  "level": "Medium",
  "url": "https://leetcode.com/problems/set-matrix-zeroes/",
  "original": 128,
  "group": "Math & Geometry"
 },
 {
  "title": "Happy Number",
  "level": "Easy",
  "url": "https://leetcode.com/problems/happy-number/",
  "original": 0,
  "desc": "Determine whether repeatedly summing squared decimal digits reaches one.",
  "hint": "Stop at one or detect a repeated state with a set or two speeds.",
  "group": "Math & Geometry"
 },
 {
  "title": "Plus One",
  "level": "Easy",
  "url": "https://leetcode.com/problems/plus-one/",
  "original": 0,
  "desc": "Increment an array of decimal digits.",
  "hint": "Carry from right to left and handle the case where every digit was nine.",
  "group": "Math & Geometry"
 },
 {
  "title": "Pow(x, n)",
  "level": "Medium",
  "url": "https://leetcode.com/problems/powx-n/",
  "original": 236,
  "group": "Math & Geometry"
 },
 {
  "title": "Multiply Strings",
  "level": "Medium",
  "url": "https://leetcode.com/problems/multiply-strings/",
  "original": 22,
  "group": "Math & Geometry"
 },
 {
  "title": "Detect Squares",
  "level": "Medium",
  "url": "https://leetcode.com/problems/detect-squares/",
  "original": 0,
  "desc": "Count axis-aligned squares completed by a query point, respecting duplicate coordinates.",
  "hint": "Choose a diagonal point with equal nonzero absolute offsets. Multiply the multiplicities of the other corners.",
  "group": "Math & Geometry"
 }
];
