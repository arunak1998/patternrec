def num_subarrays_with_sum(nums, goal):
    count = 0
    running = 0
    seen = {0: 1}  # running total -> count
    for num in nums:
        running += num
        count += seen.get(running - goal, 0)
        seen[running] = seen.get(running, 0) + 1
    return count
