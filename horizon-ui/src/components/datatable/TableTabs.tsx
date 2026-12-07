import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";

export default function TableTabs({
  tabs,
  setCurrentTab,
}: {
  tabs: { name: string; value: string }[];
  setCurrentTab: (value: string) => void;
}) {
  return (
    <Tabs
      defaultValue="my_collections"
      className="overflow-x-auto min-w-0 flex-1"
      onValueChange={setCurrentTab}
    >
      <TabsList variant="default" className="bg-primary">
        {tabs.map((tab) => {
          return (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.name}
            </TabsTrigger>
          );
        })}
      </TabsList>
    </Tabs>
  );
}
