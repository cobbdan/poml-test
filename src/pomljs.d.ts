declare module 'pomljs' {
  export function read(input: string | any): Promise<any>;
  export function write(data: any): string;
  export function writeWithSourceMap(data: any): any;
  export function poml(...args: any[]): any;
  export function commandLine(...args: any[]): any;
  export const richContentFromSourceMap: any;
  export const clearTrace: any;
  export const dumpTrace: any;
  export const parseJsonWithBuffers: any;
  export const setTrace: any;
}
