from fastapi import APIRouter, Depends, HTTPException, status
from schema import DietInput
from auth_utils import get_current_user
import os
from google import genai
from google.genai import types
from database import get_db
from sqlalchemy.orm import Session
from models import DietPlan

router = APIRouter(prefix="/diet", tags=["diet"])


gemini_api_key = os.getenv("GEMINI_API_KEY")
if not gemini_api_key:
    raise RuntimeError("GEMINI_API_KEY not set")

client = genai.Client(api_key=gemini_api_key)


@router.post("/plan")
async def get_diet_plan(user_input: DietInput, current_user=Depends(get_current_user),db: Session = Depends(get_db)):
    """
    Protected route: generates personalized diet plan using Gemini 
    """
    prompt = f"""
    You are a professional indian dietitian.
    Generate a detailed diet plan for a {user_input.age}-year-old {user_input.gender} 
    with height {user_input.height} cm and weight {user_input.weight} kg. 
    Diet preference: {user_input.dietPref}. Goal: {user_input.goal}.
    Return the response strictly in JSON with the following structure:
    {{
      "breakfast": "...",
      "lunch": "...",
      "dinner": "...",
      "snacks": "..."
    }}
    Do not include explanations, introductions, or text outside the JSON.
    """

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt,
            config=types.GenerateContentConfig(temperature=0.0)
        )
        diet_plan_text = response.candidates[0].content.parts[0].text
  

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error generating diet plan: {str(e)}"
        )
    
    db_plan = DietPlan(user_id=current_user.id,plan_text = diet_plan_text)
    db.add(db_plan)
    db.commit()
    db.refresh(db_plan)

    return {"diet_plan": diet_plan_text}  
