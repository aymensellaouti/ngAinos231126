import { Service } from "@angular/core";

@Service()
export class Logger2Service {
  logs: unknown[] = [];
  log(message: unknown): void {
    console.log('From Logger 2');
    console.log({ message });
    this.logs.push(message);
  }
}
