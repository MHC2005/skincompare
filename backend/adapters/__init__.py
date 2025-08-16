from .mock_market import MockMarket

def build_enabled_adapters(enabled: list[str]):
    # You can map real adapters here later
    mapping = {
        "mock_a": lambda: MockMarket("Skinport (mock)", 1.00),
        "mock_b": lambda: MockMarket("Buff163 (mock)", 0.97),
        "mock_c": lambda: MockMarket("Bitskins (mock)", 1.03),
    }
    adapters = []
    for key in enabled:
        factory = mapping.get(key)
        if factory:
            adapters.append(factory())
    return adapters
