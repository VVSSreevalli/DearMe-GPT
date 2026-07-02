from google import genai
from dotenv import load_dotenv
from prompt import SYSTEM_PROMPT
import os

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


def generate_reflection(date, title, mood, diary):

    response = client.models.generate_content(

        model="gemini-2.5-flash",

        config={
            "system_instruction": SYSTEM_PROMPT
        },

        contents=f"""

Date:
{date}

Title:
{title}

Mood:
{mood}

Diary Entry:
{diary}

"""

    )

    return response.text