
from memory import setup_memory, save_bug, recall_bugs

setup_memory()

save_bug(
    "BUG-001: Database connection was not closed "
    "after a query. The verified fix was to use "
    "a context manager and ensure cleanup."
)

results = recall_bugs(
    "How was the previous database connection leak fixed?"
)

print("\nPrevious team knowledge:")

for item in results:
    print("-", item)
