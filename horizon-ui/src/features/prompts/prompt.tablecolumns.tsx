import type { Prompt } from "@/api/generated/public/schemas";
import type { DataTableFeatures } from "@/components/datatable/table-features";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RiArrowDownLine, RiArrowUpLine } from "@remixicon/react";
import {
  createColumnHelper,
  filterFn_equalsString,
} from "@tanstack/react-table";

const columnHelper = createColumnHelper<DataTableFeatures, Prompt>();

export const promptColumns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  }),
  columnHelper.accessor("promptText", {
    header: ({ column }) => {
      return (
        <>
          {column.getIsSorted() === false ? (
            <Button
              variant="ghost"
              onClick={() => column.toggleSorting()}
              render={<button>Prompts</button>}
            />
          ) : (
            <Button
              variant="ghost"
              onClick={() => column.toggleSorting()}
              render={
                <button>
                  Prompts
                  {column.getIsSorted() === "asc" ? (
                    <RiArrowUpLine />
                  ) : (
                    <RiArrowDownLine />
                  )}
                </button>
              }
            />
          )}
        </>
      );
    },
    cell: ({ renderValue }) => {
      return (
        <>
          <div className="w-full">{renderValue()}</div>
        </>
      );
    },
  }),
  columnHelper.accessor("type", {
    filterFn: filterFn_equalsString,
    header: () => <div className="w-8 shrink">Type</div>,
    cell: ({ renderValue }) => (
      <div className="w-5 shrink">{renderValue()}</div>
    ),
  }),
]);
