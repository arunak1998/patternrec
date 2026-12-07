def path_sum(root, target_sum):
    seen = {0: 1}  # running total on this path -> count

    def dfs(node, running):
        if not node:
            return 0
        running += node.val
        count = seen.get(running - target_sum, 0)
        seen[running] = seen.get(running, 0) + 1
        count += dfs(node.left, running)
        count += dfs(node.right, running)
        seen[running] -= 1  # backtrack: leave this path
        return count

    return dfs(root, 0)
