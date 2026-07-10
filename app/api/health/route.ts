// Lightweight health endpoint, advertised as the `status` relation in the API Catalog
// (/.well-known/api-catalog) so agents can check service availability.
export const dynamic = 'force-static'

export function GET() {
  return Response.json(
    { status: 'ok', service: 'everbright-frontend' },
    {
      headers: {
        'cache-control': 'public, max-age=60, s-maxage=60',
      },
    }
  )
}
