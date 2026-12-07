def two_sum_brute(nums, target):
    for i in range(len(nums)):
        # second loop: searching for a partner
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []
