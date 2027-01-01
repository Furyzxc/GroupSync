import type { AddEventRequestBody } from '../api/api.ts'

export const emptyStringsToNull = (obj: AddEventRequestBody): AddEventRequestBody => {
  const newObj = {};
  (Object.keys(obj) as Array<keyof typeof obj>).forEach((key: keyof typeof obj) => {
    // @ts-ignore
    if (obj[key] === "") {
      // @ts-ignore
      newObj[key] = null;
    } else {
      // @ts-ignore
      newObj[key] = obj[key];
    }
  })

  return newObj as AddEventRequestBody;
}
