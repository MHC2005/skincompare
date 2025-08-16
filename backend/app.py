from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
from .config import settings
from .models import SearchResponse, Paging
from .services.currency_service import get_rates
from .services.search_service import search_all

load_dotenv()

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": settings.CORS_ORIGINS}})

@app.get("/api/markets")
def markets():
    return jsonify({"markets": settings.MARKETS_ENABLED})

@app.get("/api/currencies")
def currencies():
    rates = get_rates()
    return jsonify({"currencies": list(rates.keys()), "rates": rates})

@app.get("/api/search")
def search():
    q = request.args.get("q", "")
    exterior = request.args.get("exterior")
    stattrak = request.args.get("stattrak", "false").lower() == "true"
    page = int(request.args.get("page", 1))
    per_page = int(request.args.get("per_page", 20))
    currency = request.args.get("currency", settings.DEFAULT_CURRENCY)
    markets = request.args.get("markets")
    if markets:
        markets_enabled = [m.strip() for m in markets.split(",")]
    else:
        markets_enabled = settings.MARKETS_ENABLED

    query = {"q": q, "exterior": exterior, "stattrak": stattrak, "page": page, "per_page": per_page}
    results = search_all(markets_enabled, query, currency)
    total = len(results)
    start = (page - 1) * per_page
    end = start + per_page

    resp = SearchResponse(
        results=results[start:end],
        paging=Paging(page=page, per_page=per_page, total=total)
    )
    return jsonify(resp.dict())

@app.get("/api/skin/<sid>")
def skin_detail(sid: str):
    # For MVP, reuse search to return single item
    results = search_all(settings.MARKETS_ENABLED, {"q": ""}, settings.DEFAULT_CURRENCY)
    for s in results:
        if s.id == sid:
            return jsonify(s.dict())
    return jsonify({"error": {"code": "not_found", "message": "Skin no encontrada"}}), 404

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
