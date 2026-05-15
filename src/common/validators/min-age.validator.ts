import { ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";
import { differenceInYears, parseISO, isValid } from "date-fns";

@ValidatorConstraint({ name: "minAge", async: false })
export class MinAgeValidator implements ValidatorConstraintInterface {
  validate(value?: string, args?: ValidationArguments): boolean {
    if (!value) return false;

    const minAge = args?.constraints?.[0] as number;
    const birthDate = parseISO(value);
    if (!isValid(birthDate)) return false;

    const age = differenceInYears(new Date(), birthDate);
    return age >= minAge;
  }

  defaultMessage(args: ValidationArguments): string {
    const minAge = args.constraints[0];
    return `purchaser must be at least ${minAge} years old`;
  }
}
