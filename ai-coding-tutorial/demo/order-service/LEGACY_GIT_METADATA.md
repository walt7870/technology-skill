# Legacy repository metadata

The order-service demo was flattened into the parent technology workspace repository on 2026-08-07.

- Former branch: `main`
- Former HEAD: `48582bb3bcdedceaf94dc81e98d21836f03fe333`
- Former tag at HEAD: `final`
- Former worktree state: clean
- Former remotes: none

Milestone commits before flattening:

| Tag | Commit | Purpose |
|---|---|---|
| `baseline` | `e081137` | Establish order service baseline |
| `failing-tests` | `4328c1f` | Specify order cancellation behavior |
| `initial-implementation` | `9e4a379` | Implement order cancellation flow |
| `review-correction` | `0d3a019` | Move cancellation invariant into order |
| `final` | `48582bb` | Record task contract and verification evidence |

The original `.git` directory was moved outside the parent repository as a recoverable local backup; it is intentionally not part of the portable clone.
