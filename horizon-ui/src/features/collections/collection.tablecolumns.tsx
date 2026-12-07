import type { Collection } from "@/api/generated/public/schemas";
import type { DataTableFeatures } from "@/components/datatable/table-features";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RiArrowDownLine, RiArrowUpLine } from "@remixicon/react";
import {
  createColumnHelper,
  filterFn_equalsString,
} from "@tanstack/react-table";

const columnHelper = createColumnHelper<DataTableFeatures, Collection>();

export const collectionColumns = (shared: boolean) =>
  columnHelper.columns([
    columnHelper.display({
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={
            table.getIsSomePageRowsSelected() &&
            !table.getIsAllPageRowsSelected()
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
    columnHelper.accessor("name", {
      header: ({ column }) => {
        return (
          <>
            {column.getIsSorted() === false ? (
              <Button
                variant="ghost"
                onClick={() => column.toggleSorting()}
                render={<button>Collections</button>}
              />
            ) : (
              <Button
                variant="ghost"
                onClick={() => column.toggleSorting()}
                render={
                  <button>
                    Collections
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
    columnHelper.accessor("userName", {
      filterFn: shared ? filterFn_equalsString : undefined,
      header: () =>
        shared ? (
          <div className="w-8 shrink">Owner</div>
        ) : (
          <div className="w-20" />
        ),
      cell: ({ row }) => (
        <div className="w-20 shrink">
          {shared ? row.original.userName : null}
        </div>
      ),
    }),
  ]);
