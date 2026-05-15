import { ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface } from "class-validator";
import { parsePhoneNumberFromString } from "libphonenumber-js";

@ValidatorConstraint({ name: "phoneNumber", async: false })
export class PhoneNumberValidator implements ValidatorConstraintInterface {
  validate(phoneNumber?: string, _args?: ValidationArguments) {
    if (!phoneNumber) {
      return false;
    }

    try {
      const parsedPhoneNumber = parsePhoneNumberFromString(phoneNumber);

      return parsedPhoneNumber?.isValid() ?? false;
    } catch (_ex: unknown) {
      return false;
    }
  }

  defaultMessage(_args: ValidationArguments) {
    return "phone number must be a valid phone number";
  }
}
