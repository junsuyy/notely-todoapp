import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { DropdownType } from "@/types/DropdownType";

type SelectProps = {
  listItems: DropdownType[];
  title: string;
  onValueChange: (value: string | null) => void;
};

const SelectLevel = ({ listItems, title, onValueChange }: SelectProps) => {
  return (
    <Select items={listItems} onValueChange={onValueChange}>
      <SelectTrigger className="w-full max-w-45">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel className="font-black text-textBlack text-sm">
            {title}
          </SelectLabel>
          {listItems.map((item: DropdownType) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default SelectLevel;
