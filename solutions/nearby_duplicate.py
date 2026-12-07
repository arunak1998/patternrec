def contains_nearby_duplicate(nums, k):
    last = {}  # number -> last index
    for i, num in enumerate(nums):
        if num in last and i - last[num] <= k:
            return True
        last[num] = i
    return False
