declare module 'remark' {
  import { Processor } from 'unified';
  export interface Remark {
    (): Processor;
  }
  export const remark: Remark;
}
