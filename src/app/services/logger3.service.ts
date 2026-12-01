import { Service } from "@angular/core";

@Service()
export class Logger3Service {
  logs: unknown[] = [];
  log(message: unknown): void {
    console.log('From Logger 3');
    console.log({ message });
    this.logs.push(message);
  }
}
