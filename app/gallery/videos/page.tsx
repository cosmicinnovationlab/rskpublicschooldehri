import { Metadata } from 'next';
import VideoGalleryClient, { VideoCategory } from './VideoGalleryClient';

export const metadata: Metadata = {
  title: 'Video Gallery',
  description:
    'Watch videos of school events, leadership messages, sports activities, and student performances at RSK Public School, Dehri on Sone.',
  alternates: { canonical: '/gallery/videos' },
};

const initialVideoCategories: VideoCategory[] = [
  {
    name: 'Leadership Messages',
    videos: [
      {
        title: 'Director Sir - School Briefing',
        src: '/schoolvideos/rsk public school dehri director sir briefing about school.mp4',
        description: 'Our Director shares the vision and mission of RSK Public School',
      },
      {
        title: 'Principal Sir - School Management',
        src: '/schoolvideos/rsk public school dehri principal sir briefing about school and mangement.mp4',
        description: 'Principal discusses academic excellence and school management',
      },
    ],
    color: 'blue',
    icon: '👨‍💼',
  },
  {
    name: 'Student Activities & Performances',
    videos: [
      {
        title: 'Republic Day Group Performance',
        src: '/schoolvideos/rsk public school dehri republic day performance of group stunt formation activity.mp4',
        description: 'Amazing group stunt formations during Republic Day celebrations',
      },
      {
        title: 'Kids Dancing - 26th January',
        src: '/schoolvideos/rsk public school dehri kids dancing 26th january.mp4',
        description: 'Energetic dance performances by our young students',
      },
      {
        title: 'Confident Speech - Republic Day',
        src: '/schoolvideos/rsk public school dehri girl open confident speech on republic day..mp4',
        description: 'Student delivering inspiring speech on Republic Day',
      },
      {
        title: 'Karate Student - Body Mind Connection',
        src: '/schoolvideos/rsk public school dehri karate student saying boy.mp4',
        description: 'Boy student sharing about discipline and "Hum khelte hain, seekhte hain, jeette hain"',
      },
      {
        title: 'Karate Girl - Confidence & Strength',
        src: '/schoolvideos/rsk public school dehri karate student saying girl.mp4',
        description: 'Girl student expressing confidence gained through martial arts training',
      },
      {
        title: 'Karate Girl 2 - Leadership & Balance',
        src: '/schoolvideos/rsk public school dehri karate student saying girl 2.mp4',
        description: 'Student speaking about leadership and mind-body balance through karate',
      },
    ],
    color: 'red',
    icon: '🎭',
  },
  {
    name: 'Science & Innovation',
    videos: [
      {
        title: 'ISRO Project Demonstration',
        src: '/schoolvideos/rsk public school dehri exhibition day student feedback and project demostration isro .mp4',
        description: 'Students showcasing innovative ISRO space science project',
      },
      {
        title: 'School Model Project Demo',
        src: '/schoolvideos/rsk public school dehri exhibition day student feedback and project demostration srk school model.mp4',
        description: 'Creative school model demonstration by talented students',
      },
    ],
    color: 'purple',
    icon: '🔬',
  },
  {
    name: 'Teacher Testimonials',
    videos: [
      {
        title: 'Female Teacher Feedback',
        src: '/schoolvideos/rsk public school dehri female teacher feedback and management feedback.mp4',
        description: 'Teacher shares experience about RSK management support',
      },
      {
        title: 'Kushal Sir - Science Teacher',
        src: '/schoolvideos/rsk public school dehri Kushal Sir science teacher feedback and management feedback.mp4',
        description: 'Science teacher discusses innovative teaching methods',
      },
      {
        title: 'Sports Teacher - Fitness Demo',
        src: '/schoolvideos/rsk public school dehri Sports teacher demostrating fitness with karate with kids in backgound.mp4',
        description: 'Sports teacher demonstrating fitness and karate with students',
      },
    ],
    color: 'green',
    icon: '👩‍🏫',
  },
  {
    name: 'Parent Testimonials',
    videos: [
      {
        title: 'Female Parent with Kids',
        src: '/schoolvideos/rsk public school dehri parent feedback female with kids.mp4',
        description: 'Parent sharing positive experience about their child at RSK',
      },
      {
        title: 'Very Satisfied Male Parent',
        src: '/schoolvideos/rsk public school dehri parent feedback male with kids very satisfied.mp4',
        description: "Father expresses satisfaction with child's progress at RSK",
      },
      {
        title: 'Parents on School & Management',
        src: '/schoolvideos/rsk public school dehri parent feedback 2 female with kids about school and managment.mp4',
        description: 'Parents discuss school quality and management effectiveness',
      },
    ],
    color: 'amber',
    icon: '👨‍👩‍👧‍👦',
  },
];

export default function VideoGalleryPage() {
  return <VideoGalleryClient initialCategories={initialVideoCategories} />;
}
