export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ message: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = await req.json();
    const { trustedData, untrustedData } = body;

    // Verify the frame message if needed
    // const { isValid, message } = await utils.verifyFrameMessage(trustedData.messageBytes);

    // For now, just return a success response
    const response = {
      type: 'frame',
      frame_url: `${process.env.VITE_APP_URL || 'https://defi-scanner.vercel.app'}/api/frame`,
      post_url: `${process.env.VITE_APP_URL || 'https://defi-scanner.vercel.app'}/api/webhook`,
    };

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Webhook error:', error);
    return new Response(JSON.stringify({ message: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export const config = {
  runtime: 'edge',
};