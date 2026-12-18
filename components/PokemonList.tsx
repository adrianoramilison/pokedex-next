"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "@/app/page.module.css";


export type Pokemon = {
    name: string;
    url: string;
};

export default function PokemonList({ pokemons }: { pokemons: Pokemon[] }) {
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState<Pokemon | null>(null);

    const filtered = pokemons.filter((pokemon) =>
        pokemon.name.includes(search.toLowerCase().trim())
    );

    return (
        <>
            <input
                type="search"
                placeholder="Search a Pokémon..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className={styles.search}
            />

            {selected && <p>Selected: {selected.name}</p>}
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
                                onClick={() => setSelected(pokemon)}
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