from datetime import datetime, timezone
import collections

def calculate_time_weight(job_date_str: str) -> float:
    """
    Returns time-weighted scoring: 
      ≤3 days → 1.0
      ≤7 days → 0.8
      ≤30 days → 0.5
      older → 0.2
    """
    try:
        # job_date_str usually in ISO8601 string like "2026-03-16T12:00:00Z"
        # Removing Z and parsing
        job_date = datetime.fromisoformat(job_date_str.replace("Z", "+00:00"))
        now = datetime.now(timezone.utc)
        delta_days = (now - job_date).days
        
        if delta_days <= 3:
            return 1.0
        elif delta_days <= 7:
            return 0.8
        elif delta_days <= 30:
            return 0.5
        else:
            return 0.2
    except Exception as e:
        print(f"Error parsing date {job_date_str}: {e}")
        return 0.5 # Default

def analyze_gap(syllabus_skills: list[str], jobs_data: list, all_extracted_job_skills: dict[str, list[str]]) -> dict:
    """
    Analyzes the curriculum vs industry gap.
    syllabus_skills: Extracted from syllabus.
    jobs_data: The list of dicts with job metadata including `date`.
    all_extracted_job_skills: A mapping from job url to its list of skills extracted.
    """
    # Normalize syllabus skills (lowercase for matching, keep original for display)
    syllabus_map = {s.lower(): s for s in syllabus_skills}
    
    # Calculate demand scores for each skill found in jobs
    skill_demand = collections.defaultdict(float)
    skill_mentions = collections.defaultdict(int)
    
    for job in jobs_data:
        weight = calculate_time_weight(job.get("date", ""))
        job_skills = all_extracted_job_skills.get(job.get("url"), [])
        
        # Avoid counting same skill twice in one job
        unique_skills_in_job = set([s.lower() for s in job_skills])
        for skill_lower in unique_skills_in_job:
            skill_demand[skill_lower] += weight
            skill_mentions[skill_lower] += 1
            
    # Normalize back to display strings (using the most common casing or capitalise)
    display_skills = {}
    for job_url, skills in all_extracted_job_skills.items():
        for skill in skills:
            display_skills[skill.lower()] = skill

    industry_skills_weighted = []
    
    for skill_lower, score in skill_demand.items():
        # Classify Demand Level
        if score >= 5.0:
            demand_level = "High"
        elif score >= 2.0:
            demand_level = "Medium"
        else:
            demand_level = "Low"
            
        industry_skills_weighted.append({
            "skill": display_skills.get(skill_lower, skill_lower.title()),
            "score": round(score, 2),
            "mentions": skill_mentions[skill_lower],
            "demand": demand_level
        })
        
    # Sort by score desc
    industry_skills_weighted.sort(key=lambda x: x["score"], reverse=True)
    
    # Gap Analysis
    covered_skills = []
    missing_skills = []
    
    total_important_skills = 0
    covered_important_skills = 0
    
    for item in industry_skills_weighted:
        skill_lower = item["skill"].lower()
        if skill_lower in syllabus_map:
            covered_skills.append(item)
            if item["demand"] in ["High", "Medium"]:
                total_important_skills += 1
                covered_important_skills += 1
        else:
            missing_skills.append(item)
            if item["demand"] in ["High", "Medium"]:
                total_important_skills += 1

    taught_but_not_needed = []
    for s_lower, display_val in syllabus_map.items():
        if s_lower not in skill_demand:
            taught_but_not_needed.append(display_val)
            
    # Calculate Readiness Score (0-100)
    # Based on High/Medium demand skills
    readiness_score = 0
    if total_important_skills > 0:
        readiness_score = int((covered_important_skills / total_important_skills) * 100)
    else:
        readiness_score = 100 # If no high/medium demand skills are found
        
    # Generate Insights
    top_missing = missing_skills[:3]
    insights = []
    for missing in top_missing:
        pct = int((missing["mentions"] / max(1, len(jobs_data))) * 100)
        insights.append(f"{missing['skill']} appears in {pct}% of recent jobs but is not taught.")
        
    ai_suggestions = []
    for missing in top_missing:
        ai_suggestions.append(f"Add '{missing['skill']}' to the relevant upcoming course to bridge the industry gap.")
        
    return {
        "readiness_score": readiness_score,
        "covered_skills": covered_skills,
        "missing_skills": missing_skills,
        "taught_but_not_needed": taught_but_not_needed,
        "insights": insights,
        "ai_suggestions": ai_suggestions,
        "trending_skills": industry_skills_weighted[:5]
    }
