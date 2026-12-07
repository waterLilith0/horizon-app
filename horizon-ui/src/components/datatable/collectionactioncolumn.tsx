import { createColumnHelper } from "@tanstack/react-table";
import type { DataTableFeatures } from "@/components/datatable/table-features";
import { Collection, ListScope } from "@/api/generated/public/schemas";
import OwnedActions from "@/components/datatable/OwnedAction";
import OtherAction from "@/components/datatable/OtherAction";

const columnHelper = createColumnHelper<DataTableFeatures, Collection>();

export const collectionActionColumns = (owned: ListScope) =>
  columnHelper.columns([
    columnHelper.display({
      id: "actions",
      cell: () => {
        return (
          <div className="shrink">
            {owned === ListScope.enum.Owned ? (
              <OwnedActions />
            ) : (
              <OtherAction />
            )}
          </div>
        );
      },
    }),
  ]);
