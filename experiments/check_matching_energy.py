"""Enumerate all labelled 4-by-4 zero-one matrices. Standard library only."""
from itertools import product

def check(rows):
    # Dynamic programming over used columns, allowing arbitrary skipped rows.
    possible = {0}
    for row in rows:
        possible |= {used | (1 << j) for used in possible for j in range(4)
                     if (row & ~used) >> j & 1}
    m = max(x.bit_count() for x in possible)
    # Private columns characterize an identity submatrix on the chosen rows.
    cap = deficit = 0
    for mask in range(16):
        ix = [i for i in range(4) if mask >> i & 1]
        cols = 0
        for i in ix:
            cols |= rows[i]
        deficit = max(deficit, len(ix) - cols.bit_count())
        for i in ix:
            private = rows[i]
            for j in ix:
                if i != j:
                    private &= ~rows[j]
            if not private:
                break
        else:
            cap = max(cap, len(ix))
    e = sum(x.bit_count() for x in rows)
    assert m == 4 - deficit
    assert m*m + cap*m <= 2*cap*e
    return int(m > 0 and m*m + cap*m == 2*cap*e)

if __name__ == "__main__":
    tight = sum(check(rows) for rows in product(range(16), repeat=4))
    print("checked 65536 matrices, nonempty equality cases:", tight)
