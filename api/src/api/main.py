import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def status():
    return {"status": "online"}

def main() -> None:
    print("Starting Edupass Backend...")
    uvicorn.run("api.main:app", host="0.0.0.0", port=8000, reload=True)
