def num_identical_pairs(nums):
    count = 0
    seen = {}  # number -> how many so far
    for num in nums:
        # partner = the same number
        count += seen.get(num, 0)
        seen[num] = seen.get(num, 0) + 1
    return count
