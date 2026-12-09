/** E-Summit 2027 overall coordinators share the contact roster.
 * Department roster updated from the E-Summit 27 orientation presentation. */
import { asset, COORDINATORS } from "./constants";

export type Member = {
  name: string;
  position: string;
  image: string; // local public asset or full HTTPS URL
  linkedin: string;
  email: string;
  phoneDisplay?: string;
  phoneTel?: string;
};

/**
 * Cloudinary thumbnail helper: asks Cloudinary for a small, face-centred 4:5 image
 * (automatic format and high quality). Non-Cloudinary URLs are returned unchanged.
 */
export function cldThumb(url: string, w = 400): string {
  if (!url || !url.includes("/image/upload/")) return url;
  return url.replace("/image/upload/", `/image/upload/w_${w},q_90,f_auto,c_fill,g_face,ar_4:5/`);
}

export const coreTeamMembers: Member[] = COORDINATORS.map(({ name, image, linkedin, email, phoneDisplay, phoneTel }) => ({
  name,
  image,
  linkedin,
  email,
  phoneDisplay,
  phoneTel,
  position: "Overall Coordinator",
}));

// Department heads from the orientation presentation. Unknown contacts intentionally blank.
export const headMembers: Member[] = [
  {
    "name": "Lakshay Kumar",
    "position": "Literary Head",
    "image": "edition27/team/lakshay-kumar.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Saurabh Sharma",
    "position": "Content and Anchoring Head",
    "image": "edition27/team/saurabh-sharma.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Alaukik Mishra",
    "position": "Graphic Design Head",
    "image": "edition27/team/alaukik-mishra.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Hansika Soni",
    "position": "Graphic Design Head",
    "image": "edition27/team/hansika-soni.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Abhishek Aggarwal",
    "position": "Logistics Head",
    "image": "edition27/team/abhishek-aggarwal.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Shivang Kumar",
    "position": "Logistics Head",
    "image": "edition27/team/shivang-kumar.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Aayush Arora",
    "position": "Event Management Head",
    "image": "edition27/team/aayush-arora.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Ekagra Nawal",
    "position": "Event Management Head",
    "image": "edition27/team/ekagra-nawal.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Palak Gulati",
    "position": "Event Management Head",
    "image": "edition27/team/palak-gulati.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Sunitha Nayak",
    "position": "Event Management Head",
    "image": "edition27/team/sunitha-nayak.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Seshant Syal",
    "position": "Publicity Head",
    "image": "edition27/team/seshant-syal.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Pratik Gund",
    "position": "Publicity Head",
    "image": "edition27/team/pratik-gund.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Jatin Kushwaha",
    "position": "Publicity Head",
    "image": "edition27/team/jatin-kushwaha.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Deo Dev",
    "position": "Hospitality Head",
    "image": "edition27/team/deo-dev.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Ritik Malik",
    "position": "Hospitality Head",
    "image": "edition27/team/ritik-malik.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Hemant Yadav",
    "position": "Hospitality Head",
    "image": "edition27/team/hemant-yadav.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Vineet Kumar",
    "position": "Sponsorship Head",
    "image": "edition27/team/vineet-kumar.webp",
    "linkedin": "",
    "email": "",
    "phoneDisplay": "+91 9999605069",
    "phoneTel": "+919999605069"
  },
  {
    "name": "Lakshya Sachdeva",
    "position": "Sponsorship Head",
    "image": "edition27/team/lakshya-sachdeva.webp",
    "linkedin": "",
    "email": "",
    "phoneDisplay": "+91 9871980946",
    "phoneTel": "+919871980946"
  },
  {
    "name": "Rajat Kuldeep",
    "position": "Sponsorship Head",
    "image": "edition27/team/rajat-kuldeep.webp",
    "linkedin": "",
    "email": "",
    "phoneDisplay": "+91 8078655278",
    "phoneTel": "+918078655278"
  },
  {
    "name": "Anil Maloth",
    "position": "Workshop & Hackathon Head",
    "image": "edition27/team/anil-maloth.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Gaurav",
    "position": "Workshop & Hackathon Head",
    "image": "edition27/team/gaurav.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Sujal Gawande",
    "position": "Media & Coverage Head",
    "image": "edition27/team/sujal-gawande.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Anuja Gupta",
    "position": "Media & Coverage Head",
    "image": "edition27/team/anuja-gupta.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Nimesh",
    "position": "Pronite Head",
    "image": "edition27/team/nimesh.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Vinay",
    "position": "Pronite Head",
    "image": "edition27/team/vinay.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Kanika Nagar",
    "position": "Pronite Head",
    "image": "edition27/team/kanika-nagar.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Rajat Kuldeep",
    "position": "Pronite Head",
    "image": "edition27/team/rajat-kuldeep.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Shaurya",
    "position": "Startup Expo & Investors Arena Head",
    "image": "edition27/team/shaurya.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Anushka",
    "position": "Startup Expo & Investors Arena Head",
    "image": "edition27/team/anushka-startup-expo.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Prakhar",
    "position": "Startup Expo & Investors Arena Head",
    "image": "edition27/team/prakhar.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Jasmeet Singh Chopra",
    "position": "Startup Expo & Investors Arena Head",
    "image": "edition27/team/jasmeet-singh-chopra.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Kanav",
    "position": "Intern & Job Fair Head",
    "image": "edition27/team/kanav.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Keisha",
    "position": "Intern & Job Fair Head",
    "image": "edition27/team/keisha.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Ansh",
    "position": "Intern & Job Fair Head",
    "image": "edition27/team/ansh.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Anushka",
    "position": "Intern & Job Fair Head",
    "image": "edition27/team/anushka-intern-job-fair.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Keshav",
    "position": "Web Development Head",
    "image": "edition27/team/keshav.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Dilawar",
    "position": "Security Head",
    "image": "edition27/team/dilawar.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Mohit",
    "position": "Security Head",
    "image": "edition27/team/mohit.webp",
    "linkedin": "",
    "email": ""
  },
  {
    "name": "Lakhan",
    "position": "Security Head",
    "image": "edition27/team/lakhan.webp",
    "linkedin": "",
    "email": ""
  }
].map(member => ({ ...member, image: asset(member.image) }));

// Coordinators + New Heads
export const coordinatorMembers: Member[] = [
];
