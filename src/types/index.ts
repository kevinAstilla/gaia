export interface Concept {
    name: string;
    term: string;
    defintion: string;
    examples: string[] | null;
    notes: string[] | null;
    tags: string[] | null;
    deckId: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Deck {
    id: string;
    name: string;
    description: string | null;
    contepts: Concept[];
    createdAt: Date;
    updatedAt: Date;
}

