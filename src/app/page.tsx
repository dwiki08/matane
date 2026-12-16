import { cacheLife } from "next/cache";
import { Console } from "@/components/console/Console";
import { getCatalogSnapshot } from "@/lib/cctv/catalog";

async function loadCatalog() {
  "use cache";
  cacheLife({ revalidate: 300 });
  return getCatalogSnapshot();
}

export default async function Home() {
  const { cameras, operators, corridors } = await loadCatalog();
  return <Console cameras={cameras} operators={operators} corridors={corridors} />;
}
