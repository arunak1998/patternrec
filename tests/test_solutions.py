"""Every snippet shown on the site lives in solutions/ and is tested here."""
import random
from collections import deque

import pytest

from solutions.binary_subarrays import num_subarrays_with_sum
from solutions.contiguous_array import find_max_length
from solutions.continuous_subarray_sum import check_subarray_sum
from solutions.div_by_k import subarrays_div_by_k
from solutions.four_sum_ii import four_sum_count
from solutions.good_pairs import num_identical_pairs
from solutions.k_diff_pairs import find_pairs
from solutions.k_difference import count_k_difference
from solutions.k_sum_pairs import max_operations
from solutions.nearby_duplicate import contains_nearby_duplicate
from solutions.nice_subarrays import number_of_subarrays
from solutions.path_sum_iii import path_sum
from solutions.subarray_sum import subarray_sum
from solutions.subarray_sum_brute import subarray_sum_brute
from solutions.submatrix_sum import num_submatrix_sum_target
from solutions.two_sum import two_sum
from solutions.two_sum_brute import two_sum_brute

REEL_NUMS = [2, 4, 5, 6, 7]
REEL_TARGET = 11


class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def build_tree(values):
    """Build a tree from LeetCode's level-order list (None = missing)."""
    if not values:
        return None
    root = TreeNode(values[0])
    queue = deque([root])
    i = 1
    while queue and i < len(values):
        node = queue.popleft()
        for side in ("left", "right"):
            if i < len(values) and values[i] is not None:
                child = TreeNode(values[i])
                setattr(node, side, child)
                queue.append(child)
            i += 1
    return root


# ---------- The reel example ----------

def test_reel_two_sum_finds_5_and_6():
    i, j = two_sum(REEL_NUMS, REEL_TARGET)
    assert (i, j) == (2, 3)
    assert (REEL_NUMS[i], REEL_NUMS[j]) == (5, 6)


def test_reel_two_sum_brute_finds_a_valid_pair():
    # The reel array has two valid pairs: (4, 7) and (5, 6).
    # Brute force scans by the left element, so it meets (4, 7) first;
    # the HashMap version stops at the first right element with a partner: (5, 6).
    i, j = two_sum_brute(REEL_NUMS, REEL_TARGET)
    assert (i, j) == (1, 4)
    assert REEL_NUMS[i] + REEL_NUMS[j] == REEL_TARGET


def test_reel_subarray_count_is_2():
    assert subarray_sum(REEL_NUMS, REEL_TARGET) == 2
    assert subarray_sum_brute(REEL_NUMS, REEL_TARGET) == 2


# ---------- Pattern 1: complement lookup ----------

@pytest.mark.parametrize("fn", [two_sum, two_sum_brute])
@pytest.mark.parametrize(
    "nums, target, expected",
    [([2, 7, 11, 15], 9, [0, 1]), ([3, 2, 4], 6, [1, 2]), ([3, 3], 6, [0, 1])],
)
def test_two_sum(fn, nums, target, expected):
    assert fn(nums, target) == expected


@pytest.mark.parametrize(
    "nums, expected",
    [([1, 2, 3, 1, 1, 3], 4), ([1, 1, 1, 1], 6), ([1, 2, 3], 0)],
)
def test_good_pairs(nums, expected):
    assert num_identical_pairs(nums) == expected


@pytest.mark.parametrize(
    "nums, k, expected",
    [([1, 2, 2, 1], 1, 4), ([1, 3], 3, 0), ([3, 2, 1, 5, 4], 2, 3)],
)
def test_k_difference(nums, k, expected):
    assert count_k_difference(nums, k) == expected


@pytest.mark.parametrize(
    "nums, k, expected",
    [([1, 2, 3, 1], 3, True), ([1, 0, 1, 1], 1, True), ([1, 2, 3, 1, 2, 3], 2, False)],
)
def test_nearby_duplicate(nums, k, expected):
    assert contains_nearby_duplicate(nums, k) is expected


@pytest.mark.parametrize(
    "nums, k, expected",
    [([1, 2, 3, 4], 5, 2), ([3, 1, 3, 4, 3], 6, 1), ([2, 2, 2, 2], 4, 2)],
)
def test_k_sum_pairs(nums, k, expected):
    assert max_operations(nums, k) == expected


@pytest.mark.parametrize(
    "nums, k, expected",
    [([3, 1, 4, 1, 5], 2, 2), ([1, 2, 3, 4, 5], 1, 4), ([1, 3, 1, 5, 4], 0, 1)],
)
def test_k_diff_pairs(nums, k, expected):
    assert find_pairs(nums, k) == expected


@pytest.mark.parametrize(
    "lists, expected",
    [
        (([1, 2], [-2, -1], [-1, 2], [0, 2]), 2),
        (([0], [0], [0], [0]), 1),
        (([1], [1], [1], [1]), 0),
    ],
)
def test_four_sum_ii(lists, expected):
    assert four_sum_count(*lists) == expected


# ---------- Pattern 2: prefix sum + hashmap ----------

@pytest.mark.parametrize("fn", [subarray_sum, subarray_sum_brute])
@pytest.mark.parametrize(
    "nums, k, expected",
    [([1, 1, 1], 2, 2), ([1, 2, 3], 3, 2), ([1, -1, 1], 1, 3), ([0, 0, 0], 0, 6)],
)
def test_subarray_sum(fn, nums, k, expected):
    assert fn(nums, k) == expected


def test_subarray_sum_matches_brute_force_with_negatives():
    rng = random.Random(7)
    for _ in range(300):
        nums = [rng.randint(-5, 5) for _ in range(rng.randint(1, 12))]
        k = rng.randint(-6, 6)
        assert subarray_sum(nums, k) == subarray_sum_brute(nums, k)


@pytest.mark.parametrize(
    "nums, goal, expected",
    [([1, 0, 1, 0, 1], 2, 4), ([0, 0, 0, 0, 0], 0, 15), ([1, 1, 1], 4, 0)],
)
def test_binary_subarrays(nums, goal, expected):
    assert num_subarrays_with_sum(nums, goal) == expected


@pytest.mark.parametrize(
    "nums, k, expected",
    [([1, 1, 2, 1, 1], 3, 2), ([2, 4, 6], 1, 0), ([2, 2, 2, 1, 2, 2, 1, 2, 2, 2], 2, 16)],
)
def test_nice_subarrays(nums, k, expected):
    assert number_of_subarrays(nums, k) == expected


@pytest.mark.parametrize(
    "nums, expected",
    [([0, 1], 2), ([0, 1, 0], 2), ([0, 1, 1, 1, 1, 1, 0, 0, 0], 6)],
)
def test_contiguous_array(nums, expected):
    assert find_max_length(nums) == expected


@pytest.mark.parametrize(
    "nums, k, expected",
    [([4, 5, 0, -2, -3, 1], 5, 7), ([5], 9, 0), ([-1, 2, 9], 2, 2)],
)
def test_div_by_k(nums, k, expected):
    assert subarrays_div_by_k(nums, k) == expected


@pytest.mark.parametrize(
    "nums, k, expected",
    [([23, 2, 4, 6, 7], 6, True), ([23, 2, 6, 4, 7], 6, True), ([23, 2, 6, 4, 7], 13, False)],
)
def test_continuous_subarray_sum(nums, k, expected):
    assert check_subarray_sum(nums, k) is expected


@pytest.mark.parametrize(
    "values, target, expected",
    [
        ([10, 5, -3, 3, 2, None, 11, 3, -2, None, 1], 8, 3),
        ([5, 4, 8, 11, None, 13, 4, 7, 2, None, None, 5, 1], 22, 3),
        ([], 0, 0),
    ],
)
def test_path_sum_iii(values, target, expected):
    assert path_sum(build_tree(values), target) == expected


@pytest.mark.parametrize(
    "matrix, target, expected",
    [
        ([[0, 1, 0], [1, 1, 1], [0, 1, 0]], 0, 4),
        ([[1, -1], [-1, 1]], 0, 5),
        ([[904]], 0, 0),
    ],
)
def test_submatrix_sum(matrix, target, expected):
    assert num_submatrix_sum_target(matrix, target) == expected
