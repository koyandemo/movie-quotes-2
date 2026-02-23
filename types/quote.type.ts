export interface QuoteT {
    id: number,
    slug?:number,
    quote: string,
    movie: string,
    movieId?:number,
    active?:boolean;
    year: number,
    character: string,
    category: string,
    audioClip?:string;
    duration?:number;
  }

  