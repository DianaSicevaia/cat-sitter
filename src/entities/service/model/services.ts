export const BASE_PRICE = 300;

export const BASE_PACKAGE = [
    "clean_litter",
    "feed_twice",
    "change_water",
    "daily_video",
    "playtime",
];

export interface ExtraService {
    id: string;
    name: string;
    price: number;
}

export const EXTRA_SERVICES: ExtraService[] = [
    { id: "extra_pet", name: "extra_pet", price: 100 },
    { id: "camera", name: "camera", price: 80 },
    { id: "auto_litter", name: "auto_litter", price: 70 },
    { id: "auto_feeder", name: "auto_feeder", price: 60 },
    { id: "water_fountain", name: "water_fountain", price: 50 },
    { id: "treats", name: "treats", price: 40 },
    { id: "dry_food", name: "dry_food", price: 30 },
    { id: "wet_food", name: "wet_food", price: 40 },
    { id: "tofu_litter", name: "tofu_litter", price: 35 },
    { id: "grooming", name: "grooming", price: 90 },
    { id: "behaviorist", name: "behaviorist", price: 150 },
    { id: "walking", name: "walking", price: 120 },
];
