


export interface Track {
  order: number;
  title: string;
}

export interface Album {
  title: string;
  artist: string;
  category: string;
  tracks: Track[];
}

