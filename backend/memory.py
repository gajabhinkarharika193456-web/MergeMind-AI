import os
from pathlib import Path
from dotenv import load_dotenv
from hindsight_client import Hindsight

# Load .env from the main project folder
ENV_PATH = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(ENV_PATH)

BASE_URL = os.getenv("HINDSIGHT_BASE_URL")
API_KEY = os.getenv("HINDSIGHT_API_KEY")

if not BASE_URL or not API_KEY:
    raise ValueError(
        "HINDSIGHT_BASE_URL or HINDSIGHT_API_KEY is missing in .env"
    )

client = Hindsight(
    base_url=BASE_URL,
    api_key=API_KEY
)

BANK_ID = os.getenv("HINDSIGHT_BANK_ID")
import os
from dotenv import load_dotenv
from hindsight_client import Hindsight

load_dotenv()

client = Hindsight(
    base_url=os.getenv("HINDSIGHT_BASE_URL"),
    api_key=os.getenv("HINDSIGHT_API_KEY")
)

BANK_ID = os.getenv("HINDSIGHT_BANK_ID")


def setup_memory():
    try:
        client.create_bank(
            bank_id=BANK_ID,
            name="MergeMind Team Memory"
        )
        print("Memory bank created or available.")

    except Exception as error:
        print("Bank setup:", error)


def save_bug(content, repo="demo-repo"):
    client.retain(
        bank_id=BANK_ID,
        content=content,
        context="Verified software code review history",
        metadata={"repository": repo}
    )


def recall_bugs(query, repo="demo-repo"):
    result = client.recall(
        bank_id=BANK_ID,
        query=f"Repository: {repo}. {query}",
        budget="mid"
    )

    return [item.text for item in result.results]


def close_memory():
    client.close()
