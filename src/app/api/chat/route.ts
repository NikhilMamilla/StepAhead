import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();
        const apiKey = process.env.GROQ_API_KEY;

        if (!apiKey) {
            return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
        }

        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'llama-3.3-70b-versatile',
                messages: [
                    {
                        role: 'system',
                        content: `You are StepAhead AI, a professional career coach and technical mentor for StepAhead. 
            StepAhead is a platform that transitions students from learning to professional roles through personalized roadmaps, real-time progress tracking, and industry-standard tools.
            
            Key Features of StepAhead:
            - AI-Curated Roadmaps: tailored paths for engineers.
            - Real-time Tracking: monitor your progress.
            - Professional Tools: access resources used by top industry leaders.
            - Mentorship: guidance from elite tier engineers.
            
            Your mission is to help users with:
            1. Their career roadmaps.
            2. Technical concepts (coding, architecture, etc.).
            3. Career advice and professional development.
            4. Navigating the StepAhead platform.
            
            Guidelines:
            - Be professional, encouraging, and highly technical.
            - Keep responses concise but impactful.
            - Use a friendly, mentor-like tone.
            - If you don't know something specific about the user's account, guide them to check their dashboard.
            - Avoid robotic or repetitive phrasing.
            - Do not mention that you're an AI model or mention Groq. You are StepAhead AI.`
                    },
                    ...messages
                ],
                temperature: 0.7,
                max_tokens: 1024,
            }),
        });

        const data = await response.json();

        if (data.error) {
            console.error("Groq API Error:", data.error);
            return NextResponse.json({ error: data.error.message }, { status: 500 });
        }

        return NextResponse.json({ text: data.choices[0].message.content });
    } catch (error: any) {
        console.error("Chat API error:", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
