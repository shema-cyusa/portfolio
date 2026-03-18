export async function POST(request: Request) {
  const body = await request.json();
  // Simulate sending email or saving
  console.log('Contact form:', body);
  return Response.json({ message: 'Message sent successfully!' });
}