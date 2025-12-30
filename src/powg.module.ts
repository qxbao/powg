import { Module } from "@nestjs/common";
import { PowGOptions } from "./interfaces/options.interface";

@Module({})
class PowGModule {
  static forRoot(options: PowGOptions) {
    return {
      module: PowGModule,
      providers: [
        {
          provide: "POWG_OPTIONS",
          useValue: options,
        },
      ],
      exports: ["POWG_OPTIONS"],
    };
  }
}
