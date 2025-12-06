import { PodcastModelTransfer } from "../models/podcastModelTransfer";
import { podcastRepositoryData } from "../repositories/repositoryData";
import { StatusCode } from "../utils/status-code";

export const filterListEpisodes = async (podcast: string | undefined): Promise<PodcastModelTransfer> => {
    let responseData: PodcastModelTransfer = {
        statusCode: 0,
        body: []
    }

    const queryString: string = podcast?.split('?p=')[1] || '';
    const dataFiltered = await podcastRepositoryData(queryString);

    return responseData = {
        statusCode: dataFiltered.length !== 0 ? StatusCode.OK : StatusCode.NoContent,
        body: dataFiltered
    }
}