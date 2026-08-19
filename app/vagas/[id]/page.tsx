export default async function PaginaDaVaga({ params }) {
  const { id } = await params;   // ← o pedaço que veio na URL

  return <h1>Vaga {id}</h1>;
}