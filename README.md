# utils

Small helper functions in `utils.py`.

## Functions

### `calculate_average(numbers)`

Returns the average (arithmetic mean) of a sequence of numbers.

**Parameters**

- `numbers` (`Sequence[float]`): the numbers to average, such as a list or tuple.

**Returns**

- `float`: the sum of `numbers` divided by how many there are.
- `None`: if `numbers` is empty.

**Example**

```python
from utils import calculate_average

calculate_average([1, 2, 3, 4])  # 2.5
calculate_average([])            # None
```

### `get_user_name(user)`

Returns a user's name in uppercase.

**Parameters**

- `user` (`Mapping[str, Any] | None`): a dict-like object that may have a `"name"` key.

**Returns**

- `str`: the value of `user["name"]` in uppercase.
- `None`: if `user` is `None` or empty, has no `"name"` key, or `"name"` is not a string.

**Example**

```python
from utils import get_user_name

get_user_name({"name": "Ada"})  # "ADA"
get_user_name({"name": 42})     # None
get_user_name({})               # None
get_user_name(None)             # None
```

## Requirements

Python 3.7 or later. The module uses `from __future__ import annotations`, which lets the `X | None` type hints work on versions before 3.10.
