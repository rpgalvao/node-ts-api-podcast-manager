import { IncomingMessage, ServerResponse } from 'http';
import { serviceListEpisodes } from '../services/listEpisodesService';
import { filterListEpisodes } from '../services/filterEpisodesService';
import { ContentType } from '../utils/content-type';
import { PodcastModelTransfer } from '../models/podcastModelTransfer';

export const getEpisodeList = async (req: IncomingMessage, res: ServerResponse) => {
    const content: PodcastModelTransfer = await serviceListEpisodes();
    res.writeHead(content.statusCode, {
        "content-type": ContentType.JSON
    });
    res.end(JSON.stringify(content.body));
}

export const getFilterEpisodes = async (req: IncomingMessage, res: ServerResponse) => {
    const content: PodcastModelTransfer = await filterListEpisodes(req.url);
    res.writeHead(content.statusCode, {
        "content-type": ContentType.JSON
    });
    res.end(JSON.stringify(content.body));
}