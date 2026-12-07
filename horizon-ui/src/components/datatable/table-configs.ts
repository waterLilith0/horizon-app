import { ListScope } from "@/api/generated/public/schemas";

export const localDataTable = [
  {
    name: "My Collections",
    value: "my_collections",
    entity: "collection",
    scope: ListScope.enum.Owned,
  },
  {
    name: "My Prompts",
    value: "my_prompts",
    entity: "prompt",
    scope: ListScope.enum.Owned,
  },
  {
    name: "Shared Collections",
    value: "shared_collections",
    entity: "collection",
    scope: ListScope.enum.Owned,
  },
  {
    name: "Shared Prompts",
    value: "shared_prompts",
    entity: "prompt",
    scope: ListScope.enum.Owned,
  },
];

export const othersDataTable = [
  {
    name: "Collections",
    value: "collections",
    entity: "collection",
    scope: ListScope.enum.Others,
  },
  {
    name: "Prompts",
    value: "prompts",
    entity: "prompt",
    scope: ListScope.enum.Others,
  },
];

export const singleDataTable = {
  entity: "prompt",
  scope: ListScope.enum.Owned,
};
