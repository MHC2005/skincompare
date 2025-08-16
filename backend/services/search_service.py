from typing import List, Dict, Any
from ..adapters import build_enabled_adapters
from ..models import Skin, Offer
from ..services.currency_service import convert

def search_all(markets_enabled: list[str], query: Dict[str, Any], currency: str) -> List[Skin]:
    adapters = build_enabled_adapters(markets_enabled)
    items_map: Dict[str, Skin] = {}

    for adapter in adapters:
        try:
            rows = adapter.search(query)  # each row: item fields + 'offer'
            for row in rows:
                sid = row["id"]
                if sid not in items_map:
                    items_map[sid] = Skin(
                        id=sid,
                        name=row["name"],
                        exterior=row.get("exterior"),
                        stattrak=row.get("stattrak", False),
                        image=row.get("image"),
                        offers=[]
                    )
                off = row["offer"]
                price_conv = convert(off["price"], off["currency"], currency)
                items_map[sid].offers.append(Offer(
                    market=off["market"],
                    price=off["price"],
                    currency=off["currency"],
                    price_converted=price_conv,
                    fees_included=off.get("fees_included", True),
                    in_stock=off.get("in_stock", True),
                    url=off["url"],
                    updated_at=off["updated_at"]
                ))
        except Exception:
            # In MVP, swallow adapter errors and continue
            continue

    # Sort offers in each skin by converted price
    for skin in items_map.values():
        skin.offers.sort(key=lambda o: o.price_converted)

    # Sort results by best converted price
    results = sorted(items_map.values(), key=lambda s: (s.offers[0].price_converted if s.offers else 1e12))
    return results
