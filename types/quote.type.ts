export interface QuoteT {
    id: number,
    quote: string,
    movie: string,
    movieId?:number,
    active?:boolean;
    year: number,
    character: string,
    category: string,
    audioClip?:string;
  }

  