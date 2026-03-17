from groq import Groq
from config import settings
import json

def get_groq_client():
    if not settings.GROQ_API_KEY:
        return None
    return Groq(api_key=settings.GROQ_API_KEY)

def extract_skills_from_text(text: str) -> list[str]:
    """
    Extracts a list of technical and soft skills from a text using Groq LLM.
    Returns a normalized list of skill keywords.
    """
    client = get_groq_client()
    if not client:
        # Fallback mechanism if no Groq Key
        return fallback_skill_extractor(text)
        
    prompt = f"""
    You are an expert technical recruiter and curriculum analyzer.
    Extract all distinct technical skills, tools, and methodologies from the following text.
    Standardize the names (e.g., Output 'Machine Learning' instead of 'ML', 'Object-Oriented Programming' instead of 'OOP').
    Return ONLY a valid JSON list of strings representing the skills. No markdown, no explanations.
    
    Text: {text[:4000]} # Limit to 4k chars for prompt efficiency
    """
    try:
        completion = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "user", "content": prompt}
            ],
            temperature=0.0,
            max_tokens=500
        )
        response_text = completion.choices[0].message.content
        skills = json.loads(response_text)
        if isinstance(skills, list):
            return [str(skill).strip() for skill in skills]
        return []
    except Exception as e:
        print(f"Error extracting skills with Groq: {e}")
        return fallback_skill_extractor(text)

def fallback_skill_extractor(text: str) -> list[str]:
    """Extremely basic fallback if Groq API fails or is not configured."""
    fallback_skills = [
        "Python", "Java", "C++", "JavaScript", "React", "Node.js", 
        "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch",
        "Docker", "Kubernetes", "AWS", "SQL", "NoSQL", "Git", "System Design",
        "Object-Oriented Programming", "Data Structures", "Algorithms"
    ]
    found = []
    text_lower = text.lower()
    for skill in fallback_skills:
        if skill.lower() in text_lower:
            found.append(skill)
    return found
