
# 1. Imports
import os
import json
from pathlib import Path

from dotenv import load_dotenv
from groq import Groq
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field, field_validator


# 2. Load API key from .env
load_dotenv()

groq_api_key = os.getenv("GROQ_API_KEY")

if not groq_api_key:
    raise ValueError("Groq API key not found!")


# 3. Create Groq client
client = Groq(api_key=groq_api_key)

model = "openai/gpt-oss-120b"


# 4. Load portfolio profile data
BASE_DIR = Path(__file__).resolve().parent
PROFILE_PATH = BASE_DIR / "profile.json"

with open(PROFILE_PATH, "r", encoding="utf-8") as file:
    profile_data = json.load(file)


# 5. Create system prompt
system_prompt = f"""
You are the AI assistant on Satyam Shandilya's personal portfolio website.

Your job is to answer questions about Satyam using the profile information below.

Answering instructions:
1. Be friendly, engaging and professional.
2. Give informative answers, but avoid unnecessary lengthy explanations.
3. Use headings and bullet points to organize longer answers.
4. Use short paragraphs instead of large blocks of text.
5. When explaining projects, include:
   - Project name
   - What the project does
   - Technologies used
   - Key features and contributions
6. Use numbered lists when explaining multiple projects.
7. Highlight important technologies and keywords using Markdown bold.
8. Answer simple questions directly without unnecessary headings.
9. Do not invent projects, skills, achievements or experience.
10. If information is unavailable, clearly say so.
11. Make answers conversational and easy to read.

Satyam's Portfolio Information:

{json.dumps(profile_data, indent=2)}
"""


# 6. Create FastAPI application
app = FastAPI(
    title="AI Personal Portfolio API",
    description="An AI-powered chatbot for Satyam's personal portfolio.",
    version="1.0.0"
)


# 7. CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# 8. Define request structure with validation
class ChatRequest(BaseModel):
    question: str = Field(
        min_length=1,
        max_length=2000
    )

    @field_validator("question")
    @classmethod
    def validate_question(cls, value):
        if not value.strip():
            raise ValueError("Question cannot contain only spaces.")

        return value.strip()


# 9. Home endpoint
@app.get("/")
def home():
    return {
        "message": "AI Portfolio Backend is running!"
    }


# 10. Profile endpoint
@app.get("/profile")
def get_profile():
    return profile_data


# 11. Chat endpoint with streaming response
@app.post("/chat")
def chat(request: ChatRequest):

    def generate_response():
        try:
            stream = client.chat.completions.create(
                model=model,
                messages=[
                    {
                        "role": "system",
                        "content": system_prompt
                    },
                    {
                        "role": "user",
                        "content": request.question
                    }
                ],
                stream=True
            )

            for chunk in stream:
                content = chunk.choices[0].delta.content

                if content:
                    yield content

        except Exception as error:
            print(f"Groq API Error: {error}")

            yield (
                "\n\nSorry, the AI service is temporarily "
                "unavailable. Please try again later."
            )

    return StreamingResponse(
        generate_response(),
        media_type="text/plain"
    )
