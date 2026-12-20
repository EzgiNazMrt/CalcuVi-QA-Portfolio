"""Standalone practice exercise, not CalcuVi production code."""

# AI-assisted demonstration function supplied with the original exercise.
def calculate_discount(price, discount):
    return price - (price * discount / 100)


# Owner-submitted practice test; formatting normalized only.
def test_calculate_discount():
    result = calculate_discount(1000, 20)
    assert result == 800
    result = calculate_discount(500, 0)
    assert result == 500
    result = calculate_discount(200, 100)
    assert result == 0
    result = calculate_discount(0, 15)
    assert result == 0
