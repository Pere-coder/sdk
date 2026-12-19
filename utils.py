def calculate_average(numbers):
    """Return the average of numbers, or None if numbers is empty."""
    if not numbers:
        return None
    return sum(numbers) / len(numbers)


def get_user_name(user):
    """Return the user's name in uppercase, or None if it's missing."""
    if not user:
        return None
    name = user.get("name")
    if not isinstance(name, str):
        return None
    return name.upper()
