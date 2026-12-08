import {expect} from '@playwright/test';
export const stringFormat = (str, ...args)=> {
  return str.replace(/{(\d+)}/g, (match, index) => String(args[index] ?? ""));
};