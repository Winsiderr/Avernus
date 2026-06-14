from fastapi import APIRouter

router = APIRouter(prefix='/redir', tags=["security"])

@router.get("/da")
def health():
    return {"status": "ok"}