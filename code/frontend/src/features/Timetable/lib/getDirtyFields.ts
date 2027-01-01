export function getDirtyFields(formValues: any, dirtyFields: any,): any {
  if (typeof dirtyFields !== 'object' || dirtyFields === null || !formValues) {
    return {};
  }

  return Object.keys(dirtyFields).reduce((accumulator: any, key) => {
    const isDirty = dirtyFields[key];
    const value = formValues[key];
    // If it's an array, apply the logic recursively to each item
    if (Array.isArray(isDirty)) {
      const _dirtyFields = isDirty.map((item, index) => getDirtyFields(item, value[index]));
      if (_dirtyFields.length > 0) {
        accumulator[key] = _dirtyFields;
      }
    }
    else if (key == "date" && isDirty.toString() !== value.toString()) {
      accumulator[key] = value
    }
    // If it's a dirty field, get the value from formValues
    else if (isDirty != value) {
      accumulator[key] = value;
    }

    return accumulator;
  }, {});
}
