export interface Testimonial {
  id: string;
  name: string;
  roleOrLocation?: string;
  avatar: string;
  avatarType: 'photo' | 'illustration';
  review: string;
  highlighted?: boolean;
}
