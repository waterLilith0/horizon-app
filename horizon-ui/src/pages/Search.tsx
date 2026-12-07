import { DataTable } from "@/components/datatable/DataTable";
import { useSearchParams } from "react-router";

export default function Search() {
  const [searchParams] = useSearchParams();
  const searchText = searchParams.get("q") ?? "";
  // const loading = true;

  return (
    <>
      <p>Your search for "{searchText}" returned /number/ results.</p>

      <DataTable columns={[]} data={[]} />
    </>
  );
}
