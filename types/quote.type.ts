export interface QuoteT {
    id: number,
    quote: string,
    movie: string,
    year: number,
    character: string,
    category: string,
    image?:string;
    audioClip?:string;
  }