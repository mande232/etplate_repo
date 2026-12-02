import { publicApi } from "./http";

export type PlatformSettings = {
  multiRestaurantEnabled: boolean;
  defaultRestaurantSlug: string;
};

export const loadPublicConfig = () => publicApi<PlatformSettings>("/public/config");
