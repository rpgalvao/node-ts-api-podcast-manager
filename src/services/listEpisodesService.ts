import { PodcastModelTransfer } from "../models/podcastModelTransfer";
import { podcastRepositoryData } from "../repositories/repositoryData";
import { StatusCode } from "../utils/status-code";

export const serviceListEpisodes = async (): Promise<PodcastModelTransfer> => {
    let responseData: PodcastModelTransfer = {
        statusCode: 0,
        body: []
    }
    const data = await podcastRepositoryData()

    return responseData = {
        statusCode: data.length !== 0 ? StatusCode.OK : StatusCode.NoContent,
        body: data
    };
}