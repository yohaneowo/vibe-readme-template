"""Parse, compare, bump and format MAJOR.MINOR.PATCH version strings.

Pre-release and build suffixes are not supported.
"""

from __future__ import annotations

import re
from typing import NamedTuple

__all__ = ["Version", "parse", "compare", "bump"]

_PATTERN = re.compile(r"v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)")


class Version(NamedTuple):
    major: int
    minor: int
    patch: int

    def __str__(self) -> str:
        return f"{self.major}.{self.minor}.{self.patch}"


def parse(text: str) -> Version:
    """Parse "1.2.3" or "v1.2.3". Raise ValueError for anything else."""
    match = _PATTERN.fullmatch(text.strip())
    if match is None:
        raise ValueError(f"not a MAJOR.MINOR.PATCH version: {text!r}")
    return Version(*(int(part) for part in match.groups()))


def compare(a: str, b: str) -> int:
    """Return -1, 0 or 1 as version a is lower than, equal to or higher than version b."""
    left, right = parse(a), parse(b)
    return (left > right) - (left < right)


def bump(text: str, part: str) -> str:
    """Increase "major", "minor" or "patch" and reset the parts after it to zero."""
    v = parse(text)
    if part == "major":
        return str(Version(v.major + 1, 0, 0))
    if part == "minor":
        return str(Version(v.major, v.minor + 1, 0))
    if part == "patch":
        return str(Version(v.major, v.minor, v.patch + 1))
    raise ValueError(f"part must be major, minor or patch: {part!r}")
