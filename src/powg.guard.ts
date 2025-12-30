import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { PowGService } from "./powg.service";

@Injectable()
export class PowGGuard implements CanActivate {
  constructor(private powGService: PowGService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const nonce = request.headers["x-powg-nonce"];
    const challenge = request.headers["x-powg-challenge"];

    if (!challenge || !nonce) {
      return false;
    }

    return this.powGService.verify(challenge, nonce);
  }
}
