from typing import Protocol, List, Optional, TypedDict

class SearchQuery(TypedDict, total=False):
    q: str
    exterior: Optional[str]
    stattrak: Optional[bool]
    page: int
    per_page: int

class MarketAdapter(Protocol):
    name: str
    def search(self, query: SearchQuery) -> List[dict]: ...
