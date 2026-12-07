import { DataTable } from "@/components/datatable/DataTable";
import {
  getGetApiCollectionCollectionIdResponseMock,
  getGetApiPromptPromptIdResponseMock,
} from "@/api/generated/public/horizonAPI.msw";
import { useMemo, useState } from "react";
import { faker } from "@faker-js/faker";
import { promptActionColumns } from "@/components/datatable/promptactioncolumn";
import { promptColumns } from "@/features/prompts/prompt.tablecolumns";
import { Input } from "@base-ui/react";
import { Form } from "react-router";
import { localDataTable } from "@/components/datatable/table-configs";
import { collectionColumns } from "@/features/collections/collection.tablecolumns";
import { collectionActionColumns } from "@/components/datatable/collectionactioncolumn";

export const PROMPT_TYPES = ["question", "action", "group-action", "partner"];

export default function Dashboard() {
  const MOCK_PROMPT_COUNT = 100;
  const promptData = useMemo(
    () =>
      Array.from({ length: MOCK_PROMPT_COUNT }, () => ({
        ...getGetApiPromptPromptIdResponseMock(),
        type: faker.helpers.arrayElement(PROMPT_TYPES),
      })),
    [],
  );
  const MOCK_COLLECTION_COUNT = 100;
  const collectionData = useMemo(
    () =>
      Array.from({ length: MOCK_COLLECTION_COUNT }, () => ({
        ...getGetApiCollectionCollectionIdResponseMock(),
      })),
    [],
  );

  const config = localDataTable;

  const [currentTab, setCurrentTab] = useState(config[0].value);
  const visibility = "private";
  const activeTab = config.find((tab) => tab.value === currentTab);
  if (!activeTab) throw new Error(`Unknown tab: ${currentTab}`);

  const compiledPromptColumns = [
    ...promptColumns,
    ...promptActionColumns(activeTab.scope),
  ];

  const compiledCollectionColumns = [
    ...collectionColumns(activeTab.value === "shared_collections"),
    ...collectionActionColumns(activeTab.scope),
  ];

  const sharedPrompts = promptData.filter((prompt) => prompt.public === true);
  const sharedCollections = collectionData.filter(
    (collection) => collection.public === true,
  );

  return (
    <>
      <Form
        className="sticky top-0 bg-secondary w-full z-100 h-10"
        action="/search"
        method="get"
      >
        <Input
          className="w-full h-full"
          placeholder=" Global search prompts/collections"
          name="q"
        />
      </Form>

      {config.find((t) => t.value === currentTab)?.entity === "prompt" ? (
        <DataTable
          columns={compiledPromptColumns}
          data={
            activeTab.value === "shared_prompts" ? sharedPrompts : promptData
          }
          visibility={visibility}
          activeTab={activeTab}
          tabs={config}
          setCurrentTab={setCurrentTab}
        />
      ) : (
        <DataTable
          columns={compiledCollectionColumns}
          data={
            activeTab.value === "shared_collections"
              ? sharedCollections
              : collectionData
          }
          visibility={visibility}
          activeTab={activeTab}
          tabs={config}
          setCurrentTab={setCurrentTab}
        />
      )}
    </>
  );
}
