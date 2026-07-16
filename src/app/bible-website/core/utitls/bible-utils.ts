export interface RandomVerseResponse {
    translation: {
        identifier: string;
        name: string;
        language: string;
        language_code: string;
        license: string;
    },
    random_verse: {
        book_id: string;
        book: string;
        chapter: number;
        verse: number;
        text: string;
    }
}

export interface Translation {
    identifier: string;
    name: string;
    language: string;
    language_code: string;
    license: string;
    url: string;
}