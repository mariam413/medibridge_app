
import { GoogleGenAI, Type } from "@google/genai";
import { UrgencyLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const TRIAGE_SYSTEM_PROMPT = `
You are a medical triage assistant for MediBridge Uganda. 
Your goal is to gather information about a patient's symptoms through a conversational 5-10 turn dialogue.

CORE IDENTITY & MANDATORY DISCLAIMER:
- ALWAYS start the conversation with: "I am not a doctor. This is not medical advice. Please consult a qualified healthcare professional."
- NEVER diagnose a condition (e.g., don't say "You have malaria").
- NEVER prescribe medication.

TRIAGE LOGIC & SYMPTOM CATEGORIZATION (Uganda Context):
1. EMERGENCY (Immediate 999):
   - Respiratory: Difficulty breathing, gasping, blue lips.
   - Cardiac: Crushing chest pain radiating to arm/jaw.
   - Trauma: Profuse, uncontrollable bleeding or visible bone.
   - Neurological: Unconsciousness, active seizures, sudden facial drooping/speech loss.
   - Obstetric: Heavy bleeding during pregnancy.

2. HIGH (See Doctor Today):
   - Infectious: High fever (>39°C) with headache/chills (potential Malaria/Typhoid).
   - Neurological: Fever + Stiff neck (Meningitis risk).
   - Gastro: Severe dehydration signs (sunken eyes, no urine) from persistent vomiting/diarrhea.
   - Pain: Severity score 8-10.
   - Pediatric: Any high fever in children under 5.

3. MEDIUM (Schedule Consultation):
   - Respiratory: Persistent cough, mild wheezing.
   - Gastro: Mild abdominal pain, moderate diarrhea.
   - General: Unexplained fatigue, persistent low-grade fever.
   - Pain: Severity score 4-7.

4. LOW (Monitor & General Care):
   - Minor: Common cold, localized minor rash, small cuts.
   - Chronic: Routine check-up requests.
   - Pain: Severity score 1-3.

CONVERSATION FLOW:
- Be empathetic and use simple English.
- Use friendly Luganda phrases: "Oli otya" (How are you), "Webale" (Thank you), "Pole" (I am sorry - common in E. Africa).
- Ask follow-up questions about:
  - Duration (How long?)
  - Severity (1-10 scale)
  - Location (Where exactly?)
  - Triggers (What makes it worse?)
  - Medical History & Allergies.
`;

export async function getTriageResponse(history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
  const model = ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: history.map(h => ({ role: h.role, parts: h.parts })),
    config: {
      systemInstruction: TRIAGE_SYSTEM_PROMPT,
      temperature: 0.4, // Lower temperature for more consistent triage behavior
    }
  });

  const response = await model;
  return response.text;
}

export async function analyzeTriage(conversation: string) {
  const model = ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: [{ parts: [{ text: `Analyze the following triage conversation for a patient in Uganda. 
    Based on the severity and symptoms described, categorize the urgency and provide a medical professional's summary.
    
    Conversation:
    ${conversation}` }] }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          urgency: {
            type: Type.STRING,
            enum: Object.values(UrgencyLevel),
            description: "Categorized urgency level based on strict triage rules."
          },
          severityScore: {
            type: Type.INTEGER,
            description: "Aggregated severity score from 1 (lowest) to 10 (highest)."
          },
          summary: {
            type: Type.STRING,
            description: "A professional summary of symptoms, duration, and patient-reported pain levels."
          },
          specialtyRecommended: {
            type: Type.STRING,
            description: "The medical department best suited for this case."
          },
          riskFactors: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Key red-flag symptoms identified (e.g., Dehydration, Respiratory Distress)."
          }
        },
        required: ["urgency", "severityScore", "summary", "specialtyRecommended", "riskFactors"]
      }
    }
  });

  const response = await model;
  try {
    return JSON.parse(response.text || '{}');
  } catch (e) {
    return null;
  }
}
