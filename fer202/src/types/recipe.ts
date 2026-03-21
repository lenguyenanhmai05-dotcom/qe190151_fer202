export interface Recipe {
  id: string;
  created_at: string;
  name: string;
  cooking_time: string;
  dietary_tag?: string;
  image_url?: string;
  user_id?: string;
}
