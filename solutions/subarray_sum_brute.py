def subarray_sum_brute(nums, k):
    count = 0
    for i in range(len(nums)):
        total = 0
        # second loop: searching for an end that works
        for j in range(i, len(nums)):
            total += nums[j]
            if total == k:
                count += 1
    return count
