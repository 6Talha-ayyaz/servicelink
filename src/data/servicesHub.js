import { SOFTWARE_SERVICES } from './enquiryOptions';

const softwareEnquiryUrl = `/enquiry.html?service=${encodeURIComponent(SOFTWARE_SERVICES)}`;

/**
 * Card copy follows the brand book §6 tone of voice: short, confident
 * sentences, professional and understated, no exaggerated claims, clarity
 * over complexity. Titles are Title Case; descriptions are sentence case (§5).
 */
export const SERVICES_HUB = [
  {
    linkTo: '/academic-assistance.html',
    icon: '/images/academic.svg',
    photo: '/images/books.webp',
    title: 'Academic Services',
    description: 'Support with assignments, coursework and projects for college and university students.',
  },
  {
    linkTo: '/vehicle-sourcing.html',
    icon: '/images/vehicle.svg',
    photo: '/images/car.webp',
    title: 'Vehicle Sourcing Services',
    description: 'Luxury, performance, imported and local vehicles, sourced to your specification in Islamabad.',
  },
  {
    linkTo: '/watches-jewellery.html',
    icon: '/images/watch2.svg',
    photo: '/images/watch.webp',
    title: 'Watches & Jewellery Services',
    description: 'Premium watches and jewellery, sourced and verified for authenticity.',
  },
  {
    linkTo: '/property-services.html',
    icon: '/images/property.svg',
    photo: '/images/property.webp',
    title: 'Property Services',
    description: 'Buy, sell, rent or manage residential and commercial property through verified professionals.',
  },
  {
    linkTo: '/technical-services.html',
    icon: '/images/technical.svg',
    photo: '/images/plumber.webp',
    title: 'Technical Services',
    description: 'Air conditioning, plumbing, electrical and related technical work by verified tradespeople.',
  },
  {
    linkTo: '/private-jet.html',
    icon: '/images/jet-plane.svg',
    photo: '/images/jet.webp',
    title: 'Private Jet Services',
    description: 'Private jet and helicopter charter, arranged with discretion.',
  },
  {
    linkTo: '/lawyer-services.html',
    icon: '/images/lawyer.svg',
    photo: '/images/lawyer.webp',
    title: 'Lawyer Services',
    description: 'Legal consultation, corporate law and personal representation.',
  },
  {
    linkTo: '/rental-services.html',
    icon: '/images/rent.svg',
    photo: '/images/rental.webp',
    title: 'Rental Services',
    description: 'Short and long-term rental of luxury vehicles, equipment and venues.',
  },
  {
    linkTo: '/furniture-services.html',
    icon: '/images/furniture.svg',
    photo: '/images/furniture.webp',
    title: 'Furniture Services',
    description: 'Custom, modern and luxury furniture for residential and commercial spaces.',
  },
  {
    linkTo: softwareEnquiryUrl,
    enquiryTo: softwareEnquiryUrl,
    icon: '/images/project.svg',
    photo: '/images/software-services.webp',
    title: SOFTWARE_SERVICES,
    description: 'Tell us what software you need and we’ll help you find the right support.',
  },
];
