from functools import lru_cache
from typing import Dict

# Very simple static FX table; replace with real provider later.
RATES = {
    "USD": 1.0,
    "EUR": 0.92,
    "UYU": 43.0,
    "BRL": 5.5,
}

@lru_cache(maxsize=1)
def get_rates() -> Dict[str, float]:
    return RATES.copy()

def convert(amount: float, src: str, dst: str) -> float:
    rates = get_rates()
    if src not in rates or dst not in rates:
        return amount
    usd = amount / rates[src]
    return round(usd * rates[dst], 2)
