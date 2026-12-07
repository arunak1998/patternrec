def max_operations(nums, k):
    ops = 0
    waiting = {}  # number -> unpaired count
    for num in nums:
        need = k - num  # the partner
        if waiting.get(need, 0) > 0:
            waiting[need] -= 1
            ops += 1
        else:
            waiting[num] = waiting.get(num, 0) + 1
    return ops
