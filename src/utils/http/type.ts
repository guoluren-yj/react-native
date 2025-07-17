import { CustomHost, CustomService } from './constants';

export type FetchOpts = Recordable & {
  customHost?: keyof typeof CustomHost;
  customService?: keyof typeof CustomService;
};
