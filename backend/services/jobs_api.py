import httpx
from config import settings
from datetime import datetime
import asyncio

async def fetch_adzuna_jobs(query: str, limit: int = 10) -> list:
    if not settings.ADZUNA_APP_ID or not settings.ADZUNA_APP_KEY:
        return []
        
    url = f"https://api.adzuna.com/v1/api/jobs/us/search/1"
    params = {
        "app_id": settings.ADZUNA_APP_ID,
        "app_key": settings.ADZUNA_APP_KEY,
        "results_per_page": limit,
        "what": query,
        "content-type": "application/json"
    }
    
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(url, params=params, timeout=10.0)
            if response.status_code == 200:
                data = response.json()
                results = []
                for job in data.get("results", []):
                    # Adzuna created date format: 2026-03-16T12:00:00Z
                    created_at = job.get("created", datetime.utcnow().isoformat())
                    results.append({
                        "source": "Adzuna",
                        "title": job.get("title", ""),
                        "company": job.get("company", {}).get("display_name", "Unknown"),
                        "description": job.get("description", ""),
                        "location": job.get("location", {}).get("display_name", "Unknown"),
                        "date": created_at,
                        "url": job.get("redirect_url", "")
                    })
                return results
        except Exception as e:
            print(f"Error fetching from Adzuna: {e}")
            return []
    return []

async def fetch_jooble_jobs(query: str, limit: int = 10) -> list:
    if not settings.JOOBLE_API_KEY:
        return []
        
    url = f"https://jooble.org/api/{settings.JOOBLE_API_KEY}"
    body = {
        "keywords": query,
        "location": "United States",
        "resultonpage": limit
    }
    
    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(url, json=body, timeout=10.0)
            if response.status_code == 200:
                data = response.json()
                results = []
                for job in data.get("jobs", []):
                    # Jooble date is updated
                    created_at = job.get("updated", datetime.utcnow().isoformat())
                    results.append({
                        "source": "Jooble",
                        "title": job.get("title", ""),
                        "company": job.get("company", "Unknown"),
                        "description": job.get("snippet", ""),
                        "location": job.get("location", "Unknown"),
                        "date": created_at,
                        "url": job.get("link", "")
                    })
                return results
        except Exception as e:
            print(f"Error fetching from Jooble: {e}")
            return []
    return []

async def fetch_and_normalize_jobs(query: str, limit_per_source: int = 15) -> list:
    """
    Fetches jobs from multiple sources and returns a unified list.
    """
    adzuna_task = fetch_adzuna_jobs(query, limit=limit_per_source)
    jooble_task = fetch_jooble_jobs(query, limit=limit_per_source)
    
    results = await asyncio.gather(adzuna_task, jooble_task)
    
    # Flatten the results
    unified_jobs = results[0] + results[1]
    
    # We can also add dummy fallback data if total count is 0 to ensure the app works for hackathon demo
    if not unified_jobs:
        print("Using fallback dummy data since APIs didn't return jobs (possibly invalid keys).")
        unified_jobs = get_fallback_jobs(query)
        
    return unified_jobs

def get_fallback_jobs(query: str) -> list:
    # Hackathon safe: Mock dataset to show resilience
    today = datetime.utcnow().isoformat()
    return [
        {
            "source": "Fallback",
            "title": f"Junior {query} Engineer",
            "company": "Tech Innovators Inc",
            "description": "Looking for someone skilled in Python, Machine Learning, TensorFlow, and OOP concepts. Must know Docker and CI/CD.",
            "location": "Remote",
            "date": today,
            "url": "https://example.com/job1"
        },
        {
            "source": "Fallback",
            "title": f"Senior {query} Developer",
            "company": "Datawise Solutions",
            "description": "Required: Deep learning, PyTorch, MLOps, AWS, Kubernetes, and strong System Design skills.",
            "location": "New York, NY",
            "date": today,
            "url": "https://example.com/job2"
        }
    ]
