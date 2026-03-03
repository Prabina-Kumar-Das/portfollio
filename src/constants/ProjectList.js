
import chatApp from "../assets/projects/ChatApp.png"
import amazon from "../assets/projects/Amazon.png"
import spacex from "../assets/projects/SpaceX.png"

export const ProjectList = [
    {
        id: 1,
        name: "Chat Application",
        description:
            "This project is a simple Chat Application where a logged-in user can manage their account. It contains a sidebar menu like My Profile, Edit Profile, Create Post, My Posts, Settings, and a logout option. In the main area, the user can see their profile image, basic information, and buttons like View Profile Details and Delete Account. It is mainly focused on creating a clean UI and basic user account management.",
        img: chatApp,
        //max 6 tech stack
        tech: ["React.js", "Tailwind CSS","Demo Server", "Material UI"],
        // source: "https://github.com/aashish-dhiman/byte-brain-hub",
        // demo: "https://byte-brain-hub.vercel.app/",
    },
    {
        id: 2,
        name: "E-Commerce: Amazon Clone",
        description:
            "This project is a basic Amazon-style product listing page where multiple products are displayed in a grid format. Each product card shows an image, product name, price, rating stars, and an Add to Cart button. It also includes a top navbar with a search bar and cart icon. The main goal of this project is to practice building a real-world e-commerce UI and handling product data properly.",
        img: amazon,
        //max 6 tech stack
        tech: [
            "HTML",
            "CSS",
            "JS"
        ],
        // source: "https://github.com/aashish-dhiman/E-Commerce",
        // demo: "https://flickart-aashish.vercel.app/",
    },
    {
        id: 3,
        name: "Clone: Space X",
        description:
            "This project is a clean and modern SpaceX landing page clone with a strong hero section and a professional navbar. It has a top menu with links like Vehicles, Launches, Starlink, Company, and a big background image showing a planet. The page also contains a large heading and a short description with an Explore button. The main purpose of this project is to practice building a premium-looking landing page with proper layout and spacing.",
        img: spacex,
        //max 6 tech stack
        tech: ["React.js", "Tailwind CSS"],
        // source: "https://github.com/aashish-dhiman/Notion-Clone",
        // demo: "https://hire-quotient-notion-clone-aashish.vercel.app/",
    },
    // {
    //     id: 4,
    //     name: "Discord UI",
    //     description:
    //         "Discord UI Clone is a web application meticulously crafted with React and Tailwind CSS to mirror the essence and functionality of the original Discord UI. It encompasses a faithful reproduction of Discord's home page, Nitro page, and Safety page. The application boasts full responsiveness and furthermore, every link seamlessly connects to the official Discord site.",
    //     img: discord,
    //     //max 6 tech stack
    //     tech: ["React.js", "Tailwind CSS", "Material UI"],
    //     source: "https://github.com/aashish-dhiman/discord-clone",
    //     demo: "https://discord-aashish.vercel.app/",
    // },
    // {
    //     id: 5,
    //     name: "Whisper Wave",
    //     description:
    //         "The Whisper Wave built with Node.js, Express.js, and Passport.js, provides a user-friendly platform for secure registration, secret sharing, and anonymous content viewing. It incorporates Google OAuth 2.0 for seamless login. With a focus on ease of use, it showcases modern web development in a straightforward manner, offering a safe and engaging online experience.",
    //     img: authorisation,
    //     //max 6 tech stack
    //     tech: ["Node.js", "Express.js", "EJS", "MongoDB", "Passport.js"],
    //     source: "https://github.com/aashish-dhiman/Authorisation",
    //     demo: null,
    // },
    // {
    //     id: 6,
    //     name: "Keeper - Keep Your Notes",
    //     description:
    //         "Inspired by Google Keep, Keeper is a note-taking website developed with React and adorned with Tailwind CSS and Material UI. It offers a user-friendly experience, allowing you to effortlessly create and manage notes. The responsive design ensures a seamless experience across all devices, making note-taking a breeze.",
    //     img: keeper,
    //     //max 6 tech stack
    //     tech: ["React.js", "Tailwind CSS", "Material UI"],
    //     source: "https://github.com/aashish-dhiman/Keeper-keep-your-notes",
    //     demo: "https://keeper-aashish.netlify.app/",
    // },
];
