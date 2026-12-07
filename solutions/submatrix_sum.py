def num_submatrix_sum_target(matrix, target):
    rows, cols = len(matrix), len(matrix[0])
    count = 0
    for top in range(rows):
        col_sums = [0] * cols
        for bottom in range(top, rows):
            for c in range(cols):
                col_sums[c] += matrix[bottom][c]
            # now it is 1D: Subarray Sum Equals K
            running = 0
            seen = {0: 1}
            for s in col_sums:
                running += s
                count += seen.get(running - target, 0)
                seen[running] = seen.get(running, 0) + 1
    return count
