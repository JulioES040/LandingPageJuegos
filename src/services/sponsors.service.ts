import { sponsorsData } from "@/data";
import { Sponsor } from "@/types";
import { simulateLatency } from "@/utils/helpers";

export async function getSponsors(): Promise<Sponsor[]> {
    await simulateLatency("sponsors");
    return [...sponsorsData];
}

export async function getBrandSponsors(): Promise<Sponsor[]> {
    await simulateLatency("sponsors");
    return sponsorsData.filter((s) => s.type === "brand");
}

export async function getPromotedGameSponsors(): Promise<Sponsor[]> {
    await simulateLatency("sponsors");
    return sponsorsData.filter((s) => s.type === "game");
}
