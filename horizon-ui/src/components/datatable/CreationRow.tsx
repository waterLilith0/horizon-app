import { Form } from "react-router";
import { TableCell, TableRow } from "../ui/table";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Button } from "../ui/button";
import { RiSaveLine } from "@remixicon/react";
import { PROMPT_TYPES } from "@/pages/Dashboard";
import { useState } from "react";

export default function CreationRow({ isPrompt }: { isPrompt: boolean }) {
  const [itemText, setItemText] = useState("");
  const [itemType, setItemType] = useState("");
  // TODO: Implement creation logic for new items
  return (
    <TableRow className="bg-accent-foreground">
      <TableCell />
      <TableCell className="w-fit">
        <Form
          onSubmit={(event) => {
            event.preventDefault();
            console.log(itemText);
            setItemText("");
          }}
        >
          <Input
            className="w-fit"
            placeholder="Enter new item text here"
            onChange={(event) => setItemText(event.target.value)}
            value={itemText}
          />
        </Form>
      </TableCell>
      {isPrompt ? (
        <TableCell>
          <Select
            value={itemType}
            onValueChange={(value) => {
              if (typeof value === "string") setItemType(value);
            }}
          >
            <SelectTrigger className="h-8 w-17.5">
              <SelectValue placeholder={"type"} />
            </SelectTrigger>
            <SelectContent side="top">
              {...PROMPT_TYPES.map((promptType) => (
                <SelectItem key={promptType} value={`${promptType}`}>
                  {promptType}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </TableCell>
      ) : (
        <TableCell />
      )}
      <TableCell>
        <Button
          variant="outline"
          render={
            <button>
              <RiSaveLine />
            </button>
          }
        />
      </TableCell>
    </TableRow>
  );
}
