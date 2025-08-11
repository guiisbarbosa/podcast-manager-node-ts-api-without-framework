import type { PodcastModel } from "./podast-model";

export interface PodcastTransferModel {
  statusCode: number;
  body: PodcastModel[];
}
