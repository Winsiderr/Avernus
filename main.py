import backend.redirection as r
import uvicorn
from fastapi import FastAPI
from backend.redirection import router as redir

app = FastAPI()
app.include_router(redir)


if __name__ == "__main__":
    uvicorn.run("main:app")