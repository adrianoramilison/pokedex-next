"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "@/app/page.module.css";

export type Pokemon = {
    name: string;
    url: string;
};

type PokemonDetails = {
    id: number;
    name: string;
    height: number;
    weight: number;
    types: { type: { name: string } }[];
};

export default function PokemonList({ pokemons }: { pokemons: Pokemon[] }) {
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState<Pokemon | null>(null);
    const [details, setDetails] = useState<PokemonDetails | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSelect(pokemon: Pokemon) {
        setSelected(pokemon);
        setDetails(null);
        setError(null);
        setLoading(true);

        try {
            const response = await fetch(
                `https://pokeapi.co/api/v2/pokemon/${pokemon.name}`
            );
            if (!response.ok) {
                throw new Error("Could not load the details.");
            }
            const data: PokemonDetails = await response.json();
            setDetails(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }

    const filtered = pokemons.filter((pokemon) =>
        pokemon.name.includes(search.toLowerCase().trim())
    );

    return (
        <>
            <input
                type="search"
                placeholder="Search a Pokemon..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className={styles.search}
            />

            {loading && <p>Loading details for {selected?.name}...</p>}
            {error && <p>{error}</p>}
            {details && (
                <div>
                    <p>
                        {details.name.charAt(0).toUpperCase() + details.name.slice(1)}: {details.height / 10} m, {details.weight / 10} kg
                    </p>
                    <p>Type: {details.types.map((t) => t.type.name).join(", ")}</p>
                </div>
            )}

            {filtered.length === 0 && <p>No Pokémon found.</p>}

            <ul className={styles.grid}>
                {filtered.map((pokemon) => {
                    const id = pokemon.url.split("/").filter(Boolean).pop();
                    const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

                    return (
                        <li key={pokemon.name}>
                            <button
                                type="button"
                                className={styles.card}
                                onClick={() => handleSelect(pokemon)}
                            >
                                <Image src={spriteUrl} alt={pokemon.name} width={80} height={80} />
                                <p>{id}. {pokemon.name}</p>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </>
    );
}