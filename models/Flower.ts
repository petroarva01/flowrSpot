export interface Flower {
  id: number;
  name: string;
  latin_name: string;
  sightings: number;
  profile_picture: string;
  favorite: boolean;
}

export interface FlowerPagination {
  pagination: {
    current_page: number;
    prev_page: number | null;
    next_page: number | null;
    total_pages: number;
  };
}
