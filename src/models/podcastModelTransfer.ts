import { PodcastModel } from "./podcastsModel";

export interface PodcastModelTransfer {
    statusCode: number;
    body: PodcastModel[];
}