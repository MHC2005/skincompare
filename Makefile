.PHONY: dev
dev:
	cd backend && flask --app app run --host 0.0.0.0 --port 8000 & 	cd frontend && pnpm i && pnpm dev
