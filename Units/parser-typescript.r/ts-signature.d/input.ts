export function standalone<T>(input: T, mode: "a" | "b" = "a"): T | undefined {
  return input;
}
export async function fetchUser(id: string, opts?: { verbose?: boolean }): Promise<string | null> {
  return null;
}
export abstract class Base<T> {
  protected abstract find(id: string): Promise<T>;
}
export class Service extends Base<string> {
  constructor(private readonly db: Database, public retries: number = 3) {}
  static create(): Service {
    return new Service(db);
  }
  get count(): number {
    return this.retries;
  }
  find(id: string): Promise<string> {
    return null;
  }
  helper<TInput extends object>(x: TInput, y: number[]): TInput[] {
    return [];
  }
}
export interface User {
  greet(): string;
  greet(name: string): string;
}
export function overloaded(a: string): void;
export function overloaded(a: number): void;
export function overloaded(a: unknown): void {}
export function multiline(
  a: number,
  b?: string
): Promise<void> {
  return null;
}
