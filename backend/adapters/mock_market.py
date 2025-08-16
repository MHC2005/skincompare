from __future__ import annotations
from typing import List
from .base import MarketAdapter, SearchQuery
from datetime import datetime, timezone
import random

class MockMarket(MarketAdapter):
    def __init__(self, name: str, price_bias: float = 1.0):
        self.name = name
        self._bias = price_bias

    def search(self, query: SearchQuery) -> List[dict]:
        q = (query.get("q") or "").lower()
        base_items = [
            {"id": "ak_redline_fn", "name": "AK-47 | Redline", "exterior": "Factory New", "stattrak": False, "image": "https://dummyimage.com/256x128/000/fff&text=AK-47+Redline"},
            {"id": "awp_asiimov_mw", "name": "AWP | Asiimov", "exterior": "Minimal Wear", "stattrak": True, "image": "https://dummyimage.com/256x128/111/fff&text=AWP+Asiimov"},
            {"id": "m4a4_howl_fn", "name": "M4A4 | Howl", "exterior": "Factory New", "stattrak": False, "image": "https://dummyimage.com/256x128/333/fff&text=M4A4+Howl"},
        ]
        filtered = [i for i in base_items if q in i["name"].lower()] if q else base_items
        now = datetime.now(timezone.utc).isoformat()
        offers = []
        for item in filtered:
            price_base = {
                "ak_redline_fn": 18.0,
                "awp_asiimov_mw": 95.0,
                "m4a4_howl_fn": 1500.0,
            }.get(item["id"], 20.0)
            price = round(price_base * self._bias * random.uniform(0.95, 1.05), 2)
            offers.append({
                **item,
                "offer": {
                    "market": self.name,
                    "price": price,
                    "currency": "USD",
                    "fees_included": True,
                    "in_stock": True,
                    "url": f"https://example.com/{self.name}/{item['id']}",
                    "updated_at": now
                }
            })
        return offers
