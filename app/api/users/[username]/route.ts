export async function GET(
  _: Request,
  { params }: RouteContext<"/api/users/[username]">,
) {
  return Response.json({ username: (await params).username });
}
