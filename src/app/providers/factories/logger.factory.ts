import { LoggerService } from "../../services/logger.service"

export const LoggerFactory = () => {
  console.log('LoggerFactory');

  return new LoggerService();
}
