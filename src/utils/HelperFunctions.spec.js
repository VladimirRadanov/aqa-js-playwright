export class HelperFunctions {
  static async enterField(field, value) {
    const trimmedValue = value.trim();

    await field.clear();
    if (trimmedValue) {
      await field.fill(trimmedValue);
    }
    await field.blur();
  }

  static async checkEmptyField(field) {
    await field.focus();
    await field.blur();
  }
  
}