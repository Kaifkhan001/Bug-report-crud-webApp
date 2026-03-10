import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Field, FieldLabel } from "./ui/field"


const Dropdown = ({ label, options, placeholder } : { label: string; options: string[]; placeholder: string;}) => {
  return (
     <Field>
                  <FieldLabel htmlFor="checkout-7j9-exp-year-f59">
                    {label}
                  </FieldLabel>
                  <Select defaultValue="">
                    <SelectTrigger id="checkout-7j9-exp-year-f59">
                      <SelectValue placeholder={placeholder} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {options.map((option, idx) => (
                        <SelectItem key={idx} value={option}>{option}</SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
  )
}

export default Dropdown
