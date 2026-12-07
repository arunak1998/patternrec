def check_subarray_sum(nums, k):
    running = 0
    first = {0: -1}  # remainder -> first index
    for i, num in enumerate(nums):
        running = (running + num) % k
        if running in first:
            if i - first[running] >= 2:
                return True
        else:
            first[running] = i
    return False
