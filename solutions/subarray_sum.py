def subarray_sum(nums, k):
    count = 0
    running = 0
    seen = {0: 1}  # running total -> count
    for num in nums:
        running += num
        need = running - k  # partner
        count += seen.get(need, 0)
        seen[running] = seen.get(running, 0) + 1
    return count
