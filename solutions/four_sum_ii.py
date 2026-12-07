from collections import Counter


def four_sum_count(nums1, nums2, nums3, nums4):
    # map every a + b -> how many ways
    sums = Counter(a + b for a in nums1 for b in nums2)
    # partner of c + d is -(c + d)
    return sum(sums[-(c + d)] for c in nums3 for d in nums4)
