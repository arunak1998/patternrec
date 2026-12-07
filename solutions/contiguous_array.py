def find_max_length(nums):
    best = 0
    running = 0
    first = {0: -1}  # running total -> first index
    for i, num in enumerate(nums):
        running += 1 if num == 1 else -1
        if running in first:
            # same total twice = equal 0s and 1s between
            best = max(best, i - first[running])
        else:
            first[running] = i
    return best
