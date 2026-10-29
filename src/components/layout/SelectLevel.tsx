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
  value: string | null;
  placeholder: string;
};

const SelectLevel = ({
  listItems,
  title,
  onValueChange,
  value,
  placeholder,
}: SelectProps) => {
  return (
    <Select items={listItems} value={value} onValueChange={onValueChange}>
      <SelectTrigger className="w-full max-w-45">
        <SelectValue placeholder={placeholder} />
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
