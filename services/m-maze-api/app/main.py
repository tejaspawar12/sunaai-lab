from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="M-Maze API", version="1.0.0")

class ChatMessage(BaseModel):
    message: str

class ChatResponse(BaseModel):
    reply: str
    service: str

@app.get("/healthz")
async def health_check():
    return {"ok": True, "service": "m-maze"}

@app.post("/v1/chat", response_model=ChatResponse)
async def chat(message: ChatMessage):
    return ChatResponse(
        reply=f"Echo: {message.message}",
        service="m-maze"
    )
