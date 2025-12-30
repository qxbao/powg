import { Inject, Injectable } from "@nestjs/common";
import { PowGOptions } from "./interfaces/options.interface";
import { createHash, randomBytes } from 'crypto';

@Injectable()
export class PowGService {
  constructor(@Inject("POWG_OPTIONS") private options: PowGOptions) {}

  newChallenge(): string {
    const salt = randomBytes(16).toString("hex");
    const timestamp = Date.now().toString(); 
    return `${this.options.difficulty}.${salt}.${timestamp}`;
  }

  verify(challenge: string, nonce: string): boolean {
    const [difficultyStr, , timestampStr] = challenge.split(".");
    
    if (Date.now() - parseInt(timestampStr, 10) > this.options.ttl) return false;
    const hash = createHash("sha256")
      .update(challenge + nonce)
      .digest("hex");

    return hash.startsWith("0".repeat(parseInt(difficultyStr, 10)));
  }
}
