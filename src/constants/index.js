import {
    instagram,
    youtube,
    linkedIn,
    artstation,

    javascript,
    unity,
    html,
    css,
    reactjs,
    photoshop,
    premiere,
    cinema4d,
    max,
    git,
    drm,
    esc,
    art,
    model,
    threejs,
    blender,

    rellain1,
    rellain2,
    rellain3,
    obscure1,
    obscure2,
    obscure3,
    virtualstage1,
    virtualstage2,
    virtualstage3,
    virtualstage4,
    tarnished1,
    tarnished2,
    tarnished3,
    parasite1,
    parasite2,
    merchant1,
    merchant2,
    merchant3,

    render_gameboy,
    render_burger,
    render_guitar,
    render_grog,
    render_keyboard,
    render_orange,
    render_playstation,
    render_jack,
    render_xwing,
    render_abstract,
    render_controller,
    render_gundam,

  } from "../assets";
  
  export const navLinks = [
    {
      id: "about",
      title: "About",
    },
    {
      id: "projects",
      title: "Projects",
    },
    {
      id: "work",
      title: "Work",
    },
  ];
  
  const services = [
    {
      title: "LinkedIn",
      icon: linkedIn,
      link: "https://www.linkedin.com/in/swen-rooijakkers-4641b91aa/",
    },
    {
      title: "Instagram",
      icon: instagram,
      link: "https://www.instagram.com/sweb_boi/",
    },
    {
      title: "YouTube",
      icon: youtube,
      link: "https://www.youtube.com/@delvlees/videos",
    },
    {
      title: "Artstation",
      icon: artstation,
      link: "https://www.artstation.com/theneonfox",
    },
  ];
  
  const technologies = [
    {
      name: "blender",
      icon: blender,
    },

    {
      name: "unity",
      icon: unity,
    },
    {
      name: "cinema4d",
      icon: cinema4d,
    },
    {
      name: "3dsmax",
      icon: max,
    },
    {
      name: "photoshop",
      icon: photoshop,
    },
    {
      name: "premiere",
      icon: premiere,
    },
    {
      name: "HTML 5",
      icon: html,
    },
    {
      name: "CSS 3",
      icon: css,
    },
    {
      name: "JavaScript",
      icon: javascript,
    },
    {
      name: "Three JS",
      icon: threejs,
    },
    {
      name: "React JS",
      icon: reactjs,
    },
    {
      name: "git",
      icon: git,
    },
  ];
  
  const experiences = [
    {
      title: "Creative Content Designer",
      company_name: "2 Escape",
      icon: esc,
      iconBg: "#0d1b2a",
      date: "Oktober 2025 - Current",
      points: [
        "Designing and maintaining luxury branding for high-end clients",
        "Creating creative formats for digital advertisement in Figma and Adobe package",
        "Researching and designing intuitive UX and UI for landingpages for our clients",
        "Conducting competitor analysis to improve and optimize marketing campaigns",
      ],
    },
    {
      title: "AR Developer",
      company_name: "Dutch Rose Media",
      icon: drm,
      iconBg: "#E6DEDD",
      date: "September 2022 - September 2023",
      points: [
        "Developing and maintaining AR applications using Unity and other related technologies.",
        "Creating 3D designs and working on Volumetric videos using Blender",
        "Implementing UI and responsiveness into existing applications made by Dutch Rose Media",
        "Participating in code reviews and providing constructive feedback to other developers.",
      ],
    },
    {
      title: "Freelance Artist",
      company_name: "Swebshirts",
      icon: art,
      iconBg: "#000000",
      date: "Jan 2013 - Present",
      points: [
        "Creating clothing designs using my own self made artstyle",
        "Collaborating with musicians creating fitting artwork for their upcoming releases, these are created using Blender and Photoshop.",
        "Creating posters and other requested artwork for a wide range of clients like game developing, commercials, music artists, or individual requests",
      ],
    },
    {
      title: "Freelance 3D modeller",
      company_name: "Freelance",
      icon: model,
      iconBg: "#383E56",
      date: "Apr 2013 - Present",
      points: [
        "Creating a widespread of animations fitting for a range of applications",
        "Creating gameready assets for applications like Unity, Unreal Engine and Java",
        "Shading and unwrapping models accordingly to the industry standards and providing texturework made in Photoshop",
      ],
    },
  ];
  
  const testimonials = [
    {
      testimonial:
        "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
      name: "Sara Lee",
      designation: "CFO",
      company: "Acme Co",
      image: "https://randomuser.me/api/portraits/women/4.jpg",
    },
    {
      testimonial:
        "I've never met a web developer who truly cares about their clients' success like Rick does.",
      name: "Chris Brown",
      designation: "COO",
      company: "DEF Corp",
      image: "https://randomuser.me/api/portraits/men/5.jpg",
    },
    {
      testimonial:
        "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
      name: "Lisa Wang",
      designation: "CTO",
      company: "456 Enterprises",
      image: "https://randomuser.me/api/portraits/women/6.jpg",
    },
  ];

  const artwork = [
    {
      name: "keyboard",
      image: render_keyboard,
    },
    {
      name: "orange",
      image: render_orange,
    },
    {
      name: "playstation",
      image: render_playstation,
    },
    {
      name: "jack",
      image: render_jack,
    },
    {
      name: "burger",
      image: render_burger,
    },
    {
      name: "hollow",
      image: render_guitar,
    },
    {
      name: "grog",
      image: render_grog,
    },
    {
      name: "cube",
      image: render_gameboy,
    },
    {
      name: "xwing",
      image: render_xwing,
    },
    {
      name: "abstractshape",
      image: render_abstract,
    },
    {
      name: "city",
      image: render_controller,
    },
    {
      name: "gundam",
      image: render_gundam,
    },
  ]
  
  const projects = [
    {
      name: "EP Cover Rellain",
      description:
        "An up and coming drum and bass techno artist 'Rellain' was provided with a custom made EP cover, the mech on the cover was custom made in Blender and finilized in Photoshop.",
      tags: [
        {
          name: "blender",
          color: "orange-text-gradient",
        },
        {
          name: "photoshop",
          color: "blue-text-gradient",
        },
      ],
      images: [rellain1, rellain2, rellain3],
    },
    {
      name: "EP Cover Obscure Reality",
      description:
        "3 Custom art pieces made for the metal core band Obscure Reality. These pieces were handdrawn in my own artstyle that I have developed over the past 5 years",
      tags: [
        {
          name: "photoshop",
          color: "blue-text-gradient",
        },
      ],
      images: [obscure1, obscure2, obscure3,],
    },
    {
      name: "Merchant Simulator",
      description:
        "A solo indie game project created in Unity using Aseprite and Blender. This game lets you take on the role of a medieval merchant crafting mysterious items to sell to locals",
      tags: [
        {
          name: "unity",
          color: "pink-text-gradient",
        },
        {
          name: "aseprite",
          color: "green-text-gradient",
        },
        {
          name: "blender",
          color: "orange-text-gradient",
        },
      ],
      images: [merchant1, merchant2, merchant3],
    },
    {
      name: "Virtual Stage Manager",
      description:
        "An application for concerthall 'De Effenaar' in Eindhoven. Made for them to select and plan different virtual concerts in the yet to be developed virtual environment of VR.",
      tags: [
        {
          name: "javascript",
          color: "pink-text-gradient",
        },
        {
          name: "threejs",
          color: "green-text-gradient",
        },
        {
          name: "html",
          color: "orange-text-gradient",
        },
      ],
      images: [virtualstage3, virtualstage2, virtualstage1, virtualstage4,],
    },
    {
      name: "Tarnished",
      description:
        "A VR escaperoom experience, you are locked up in an abandoned prison cell in a post-apocaliptic setting, but it seems like you're not alone... Can you espace in time before the monster strikes?",
      tags: [
        {
          name: "unity",
          color: "pink-text-gradient",
        },
        {
          name: "3dsmax",
          color: "green-text-gradient",
        },
        {
          name: "photoshop",
          color: "blue-text-gradient",
        },
      ],
      images: [tarnished1, tarnished2, tarnished3,],
    },
    {
      name: "Parasite P373",
      description:
        "A gamejam project made in collaboration with different programmers and gamedesigners, playing as an escaped experiment, find your way to the exit without being caught.",
      tags: [
        {
          name: "unity",
          color: "pink-text-gradient",
        },
        {
          name: "aseprite",
          color: "green-text-gradient",
        },
        {
          name: "photoshop",
          color: "blue-text-gradient",
        },
      ],
      images: [parasite1, parasite2,],
    },
  ];
  
  export { services, technologies, artwork, experiences, testimonials, projects };