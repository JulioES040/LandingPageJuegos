import { useState, useEffect } from "react";
import { Sponsor } from "@/types";
import {
    getSponsors,
    getBrandSponsors,
    getPromotedGameSponsors,
} from "@/services";

export function useSponsors() {
    const [sponsors, setSponsors] = useState<Sponsor[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchSponsors = async () => {
            try {
                const data = await getSponsors();
                setSponsors(data);
            } catch {
                setError("Error al cargar sponsors");
            } finally {
                setIsLoading(false);
            }
        };

        fetchSponsors();
    }, []);

    return { sponsors, isLoading, error };
}

export function useBrandSponsors() {
    const [sponsors, setSponsors] = useState<Sponsor[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchSponsors = async () => {
            try {
                const data = await getBrandSponsors();
                setSponsors(data);
            } catch {
                setError("Error al cargar marcas patrocinadoras");
            } finally {
                setIsLoading(false);
            }
        };

        fetchSponsors();
    }, []);

    return { sponsors, isLoading, error };
}

export function usePromotedGameSponsors() {
    const [sponsors, setSponsors] = useState<Sponsor[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchSponsors = async () => {
            try {
                const data = await getPromotedGameSponsors();
                setSponsors(data);
            } catch {
                setError("Error al cargar juegos promocionados");
            } finally {
                setIsLoading(false);
            }
        };

        fetchSponsors();
    }, []);

    return { sponsors, isLoading, error };
}
