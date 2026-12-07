from collections import Counter


def find_pairs(nums, k):
    freq = Counter(nums)  # number -> count
    if k == 0:
        # partner is the same number
        return sum(1 for c in freq.values() if c > 1)
    # partner = num + k (counted once per unique num)
    return sum(1 for num in freq if num + k in freq)
