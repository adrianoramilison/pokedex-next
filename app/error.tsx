"use client";

export default function ErrorPage({ retry }: { retry: () => void }) {
    return (
        <main>
            <h2>Could not load the Pokémon.</h2>
            <button onClick={() => retry()}>Try again</button>
        </main>
    );
}