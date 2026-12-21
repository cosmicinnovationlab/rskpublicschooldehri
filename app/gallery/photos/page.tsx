import { Metadata } from 'next';
import PhotoGalleryClient from './PhotoGalleryClient';

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: "Browse photos from school events, science exhibitions, sports, and campus life at RSK Public School, Dehri on Sone.",
  alternates: { canonical: '/gallery/photos' },
};

export default function PhotoGalleryPage() {
  return <PhotoGalleryClient />;
}






