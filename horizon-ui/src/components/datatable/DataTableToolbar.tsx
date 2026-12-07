import { PROMPT_TYPES } from "@/pages/Dashboard";
import type { ReactTable, RowData } from "@tanstack/react-table";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import type { DataTableFeatures } from "./table-features";

export default function DataTableToolbar<TData extends RowData>({
  table,
  activeTab,
}: {
  table: ReactTable<DataTableFeatures, TData>;
  activeTab: string;
}) {
  return (
    <div className="flex flex-row w-full h-8 align-middle justify-center">
      <div className="flex flex-row w-full items-center">
        <Input
          placeholder="Search"
          value={
            (table
              .getColumn(activeTab === "prompt" ? "promptText" : "name")
              ?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table
              .getColumn(activeTab === "prompt" ? "promptText" : "name")
              ?.setFilterValue(event.target.value)
          }
          className="w-60 shrink-0"
        />

        {activeTab === "prompt" && (
          <Select
            value={(table.getColumn("type")?.getFilterValue() as string) ?? ""}
            onValueChange={(value) => {
              table.getColumn("type")?.setFilterValue(value);
            }}
          >
            <SelectTrigger className="h-8 w-17.5">
              <SelectValue placeholder={"type"} />
            </SelectTrigger>
            <SelectContent side="top">
              <SelectItem value="">All Types</SelectItem>
              {...PROMPT_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        {table.getIsSomeRowsSelected() && (
          <div className="ml-auto h-8">
            {/* TODO: Implement export, publish, and delete functionality for selected rows */}
            <Button
              size="lg"
              variant="secondary"
              render={<button>Export</button>}
            />
            <Button
              size="lg"
              variant="secondary"
              render={<button>Publish</button>}
            />
            <Button
              size="lg"
              variant="destructive"
              render={<button>Delete</button>}
            />
          </div>
        )}
      </div>
    </div>
  );
}
