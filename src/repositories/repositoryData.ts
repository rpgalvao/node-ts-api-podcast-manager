import fs from 'fs';
import path from 'path';
import { PodcastModel } from '../models/podcastsModel';

const filePath = path.join(__dirname, '../repositories/podcasts.json');

export const podcastRepositoryData = async (podcastName?: string): Promise<PodcastModel[]> => {
    const languageFormat = "utf-8";
    const rawData = fs.readFileSync(filePath, languageFormat);
    let data = JSON.parse(rawData);

    if (podcastName) {
        data = data.filter((item: PodcastModel) => item.podcastName === podcastName);
    }

    return data;
}