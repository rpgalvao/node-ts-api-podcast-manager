import * as http from 'http';
import { getEpisodeList, getFilterEpisodes } from './controllers/podcastsController';
import { Routes } from './routes/routes';
import { HttpMethod } from './utils/http-methods';

export const app = async (request: http.IncomingMessage, response: http.ServerResponse) => {
    // Query string
    const baseUrl = request.url?.split('?')[0];

    // List episodes
    if (request.method === HttpMethod.GET && baseUrl === Routes.LIST) {
        await getEpisodeList(request, response);
    }

    // Filter episodes
    if (request.method === HttpMethod.GET && baseUrl === Routes.EPISODES) {
        await getFilterEpisodes(request, response);
    }
}