// app/api/vapi/generate/route.ts

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // ✅ Extract arguments from assistant's tool call
    const args = body?.message?.toolCallList?.[0]?.function?.arguments;

    if (!args) {
      console.error("No arguments found in tool call:", body);
      return new Response(
        JSON.stringify({ error: "No arguments found in tool call." }),
        { status: 400 }
      );
    }

    // ✅ Send the extracted parameters to your Vapi Workflow
    const response = await fetch(
      `https://api.vapi.ai/workflows/${process.env.NEXT_PUBLIC_VAPI_WORKFLOW_ID}/run`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.VAPI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(args),
      }
    );

    const result = await response.json();

    // ✅ Return workflow response to assistant
    return new Response(JSON.stringify({ success: true, data: result }), {
      status: 200,
    });
  } catch (error) {
    console.error("Error in /api/vapi/generate:", error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
    });
  }
}