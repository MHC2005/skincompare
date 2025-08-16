from typing import List, Optional
from pydantic import BaseModel, Field

class Offer(BaseModel):
    market: str
    price: float
    currency: str
    price_converted: float
    fees_included: bool = True
    in_stock: bool = True
    url: str
    updated_at: str

class Skin(BaseModel):
    id: str
    name: str
    exterior: Optional[str] = None
    stattrak: bool = False
    souvenir: bool = False
    image: Optional[str] = None
    offers: List[Offer] = Field(default_factory=list)

class Paging(BaseModel):
    page: int
    per_page: int
    total: int

class SearchResponse(BaseModel):
    results: List[Skin]
    paging: Paging
