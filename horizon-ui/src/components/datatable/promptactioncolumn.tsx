import { createColumnHelper } from "@tanstack/react-table";
import type { DataTableFeatures } from "@/components/datatable/table-features";
import { ListScope, Prompt } from "@/api/generated/public/schemas";
import OwnedActions from "@/components/datatable/OwnedAction";
import OtherAction from "@/components/datatable/OtherAction";

const columnHelper = createColumnHelper<DataTableFeatures, Prompt>();

export const promptActionColumns = (owned: ListScope) =>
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
