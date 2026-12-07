def number_of_subarrays(nums, k):
    count = 0
    odds = 0
    seen = {0: 1}  # odd count so far -> count
    for num in nums:
        odds += num % 2  # odd = 1, even = 0
        count += seen.get(odds - k, 0)
        seen[odds] = seen.get(odds, 0) + 1
    return count
