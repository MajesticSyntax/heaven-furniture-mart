import { Testimonial } from '../types';
import jamshedAvatar from '../assets/images/regenerated_image_1788190589180.jpg';
import vfQatarAvatar from '../assets/images/avatar_vf_qatar_photo_1788191225778.jpg';
import tariqAvatar from '../assets/images/avatar_tariq_65_1788191342686.jpg';
import shirinAvatar from '../assets/images/avatar_shirin_akter_1788191501284.jpg';

export const testimonialsData: Testimonial[] = [
  {
    id: '1',
    name: 'Vf Qatar',
    avatar: vfQatarAvatar,
    avatarType: 'photo',
    review: "Visited them, good quality products they have. Everything has customization option. Got they're catalog and everything 😊 Hospitality was good. ...",
  },
  {
    id: '2',
    name: 'Jamshed UI',
    avatar: jamshedAvatar,
    avatarType: 'photo',
    review: 'Product was at competitive price. Satisfied with the service.',
  },
  {
    id: '3',
    name: 'Shirin Akter',
    avatar: shirinAvatar,
    avatarType: 'photo',
    review: 'I bought a living room set from Heaven Furniture, and honestly, the whole experience was amazing. The staff was incredibly helpful without being pushy, and everything arrived right on time without a single scratch.',
  },
  {
    id: '4',
    name: 'Imran Hossain',
    roleOrLocation: 'Rangpur',
    avatar: 'avatar-male-2',
    avatarType: 'illustration',
    review: 'Heaven Furniture provided flawless delivery and modern aesthetics. Highly recommended for interior decoration.',
  },
  {
    id: '5',
    name: 'Tariq Al-Mansoor',
    roleOrLocation: 'Dhaka',
    avatar: tariqAvatar,
    avatarType: 'photo',
    review: 'Excellent craftsmanship and reliable customer care. Custom dimensions were executed down to the millimeter.',
  },
];
