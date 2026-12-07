def subarrays_div_by_k(nums, k):
    count = 0
    running = 0
    seen = {0: 1}  # remainder -> count
    for num in nums:
        running = (running + num) % k
        # partner = the same remainder
        count += seen.get(running, 0)
        seen[running] = seen.get(running, 0) + 1
    return count
