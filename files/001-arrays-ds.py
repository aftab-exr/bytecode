"""001 · Arrays DS | Easy | HackerRank
https://www.hackerrank.com/challenges/arrays-ds/problem

DSA JOURNAL — worked example
Date: ______     Minutes: ______     Status: Reference example
Pattern: Two pointers, opposite ends

Goal
    Return the input values in reverse order.

First idea
    A slice a[::-1] is simple and leaves the input unchanged.
    Can I avoid allocating another list if I can modify the input?

Approach
    Swap the two ends and move both pointers inward. Every element
    outside the current window is already in its final position.
    Stop when the pointers meet or cross.

Dry run
    Input                [1, 4, 3, 2]
    Swap indices 0, 3    [2, 4, 3, 1]
    Swap indices 1, 2    [2, 3, 4, 1]
    Left is 2 and right is 1. Stop.

Cost
    Slicing: O(n) time and O(n) extra space for the copy.
    In place: floor(n / 2) swaps, O(n) time and O(1) extra space.

Common pitfalls
    The final index is len(a) - 1. Move BOTH pointers after each swap.
    The in-place version changes the caller's list.

Reflection
    My mistake: ____________________
    What I can now explain: ____________________
    Review after solving: [ ] 1d  [ ] 3d  [ ] 7d  [ ] 14d  [ ] 30d
"""


def reverse_copy(a):
    """Return a new reversed list without changing a."""
    return a[::-1]


def reverseArray(a):
    """Reverse a in place and return it using HackerRank's function name."""
    left, right = 0, len(a) - 1
    while left < right:
        a[left], a[right] = a[right], a[left]
        left += 1
        right -= 1
    return a


if __name__ == "__main__":
    cases = [
        ([1, 4, 3, 2], [2, 3, 4, 1]),
        ([], []),
        ([7], [7]),
        ([1, 2, 3], [3, 2, 1]),
        ([1, 1, 2], [2, 1, 1]),
        ([-3, 0, 5], [5, 0, -3]),
    ]
    for values, expected in cases:
        original = values.copy()
        copied = reverse_copy(values)
        if copied != expected or values != original or copied is values:
            raise AssertionError(f"Copy failed for {original}")
        result = reverseArray(values)
        if result != expected or result is not values:
            raise AssertionError(f"In-place reversal failed for {original}")
    print(f"Passed {len(cases)} cases for both approaches.")
