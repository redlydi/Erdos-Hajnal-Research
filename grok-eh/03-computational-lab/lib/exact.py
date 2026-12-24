"""Exact arithmetic helpers. All reported rationals stay in Fraction."""
from __future__ import annotations

from fractions import Fraction
from typing import Any, Iterable, Mapping


def F(x: Any) -> Fraction:
    if isinstance(x, Fraction):
        return x
    if isinstance(x, int):
        return Fraction(x)
    if isinstance(x, str):
        return Fraction(x)
    raise TypeError(f"refusing inexact conversion of {type(x)!r}: {x!r}")


def frac_str(x: Fraction | int) -> str:
    q = F(x) if not isinstance(x, Fraction) else x
    if q.denominator == 1:
        return str(q.numerator)
    return f"{q.numerator}/{q.denominator}"


def jsonable(obj: Any) -> Any:
    if isinstance(obj, Fraction):
        return frac_str(obj)
    if isinstance(obj, dict):
        return {str(k): jsonable(v) for k, v in obj.items()}
    if isinstance(obj, (list, tuple)):
        return [jsonable(v) for v in obj]
    if isinstance(obj, set):
        return [jsonable(v) for v in sorted(obj, key=lambda z: str(z))]
    return obj


def as_fraction_list(xs: Iterable[Any]) -> list[Fraction]:
    return [F(x) for x in xs]


def normalize(weights: Mapping[Any, Fraction] | Iterable[Fraction]) -> list[Fraction]:
    if isinstance(weights, Mapping):
        vals = [F(v) for v in weights.values()]
    else:
        vals = [F(v) for v in weights]
    s = sum(vals, Fraction(0))
    if s <= 0:
        raise ValueError("cannot normalize nonpositive mass")
    return [v / s for v in vals]


def dot(a: Iterable[Fraction], b: Iterable[Fraction]) -> Fraction:
    return sum((F(x) * F(y) for x, y in zip(a, b)), Fraction(0))
