def count_k_difference(nums, k):
    count = 0
    seen = {}  # number -> how many so far
    for num in nums:
        # two partners: num - k and num + k
        count += seen.get(num - k, 0)
        count += seen.get(num + k, 0)
        seen[num] = seen.get(num, 0) + 1
    return count
