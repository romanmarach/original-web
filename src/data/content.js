export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/resume", label: "Resume" },
  { to: "/books", label: "Books" },
  { to: "/contact", label: "Contact" },
];

export const resumePdfUrl = "/resume/AI_SWE_RomanVMarach_Resume.pdf";
export const graduationDate = "August 2026";

const limbVrPeriod = "June 2026 - August 2026";

export const tags = [
  "C#",
  "Unity / VR",
  "Backend Systems",
  "AI / LLM Tools",
];

/* Single source of truth for every project on the site. Each page takes a
   different slice at a different altitude: / teases two, /projects shows all
   with filters, /resume lists the `onResume` ones compactly. Never copy an
   entry into a page - that is how one project ended up with two names. */
export const projects = [
  {
    title: "LimbVR",
    period: limbVrPeriod,
    summary:
      "Unity-based VR rehabilitation simulator for upper-limb prosthetic training. I developed C# application logic for state management, input processing, and session data flow, along with logging, validation, and automated testing tools that helped surface inconsistent sensor readings during object-grasping and placement tasks.",
    stack: ["C#", "Unity", "VR", "Automated Testing"],
    image: "/media/limbvrIcon-card.jpg",
    imageFit: "cover",
    onResume: true,
  },
  {
    title: "AI Document Scanner",
    period: "February 2026 - June 2026",
    summary:
      "End-to-end document intelligence pipeline that accepts PDF, PNG, JPG, and DOCX files, extracts text with OCR across both scanned and digital documents, and applies LLM-based classification to return structured JSON.",
    stack: ["Python", "Flask", "PaddleOCR", "OpenAI API"],
    image: "/media/ocrIcon-card.jpg",
    imageFit: "cover",
    onResume: true,
  },
  {
    title: "Loan Decoder",
    period: "September 2025 - December 2025",
    summary:
      "Document-processing pipeline that extracts, organizes, and validates text from PDFs and images, then sends it to Gemini for structured financial analysis - tuition costs, scholarships, loans, warnings, and recommended actions.",
    stack: ["Python", "Gemini API", "OCR", "React"],
    image: "/media/loanDecoderIcon-card.jpg",
    imageFit: "cover",
    liveUrl: "https://loandecipher.netlify.app/",
    onResume: true,
  },
  {
    title: "Cliffjumper App",
    period: "",
    summary:
      "Android cliff-jumping discovery app with interactive maps, saved favorite spots, weather API integration, and safety metrics based on jump height and environmental conditions.",
    stack: ["JavaScript", "Android", "Maps API"],
    image: "/media/cliffIcon-card.jpg",
    imageFit: "cover",
  },
];

/* Mirrors the skills block on the resume PDF. */
export const skillGroups = [
  {
    title: "Languages",
    copy: "C# for backend and interactive systems, with Python and web technologies for AI-powered and full-stack products.",
    items: ["C#", "Python", "JavaScript/TypeScript", "C++", "Java", "SQL", "Bash"],
  },
  {
    title: "Build and ship",
    copy: "Backend systems, APIs, and the data stores behind them.",
    items: [
      "Flask",
      "Node.js",
      "React",
      "REST APIs",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Docker",
      "Linux",
    ],
  },
  {
    title: "AI and machine learning",
    copy: "Document intelligence, model integration, and evaluation.",
    items: [
      "LLMs",
      "RAG",
      "Prompt Engineering",
      "OCR",
      "Computer Vision",
      "OpenAI API",
      "TensorFlow",
    ],
  },
];

/* Single source of truth for roles - /resume and /about both read this */
export const experience = [
  {
    role: "Software Engineer",
    org: "Repligen Corp",
    location: "Bridgewater, NJ",
    period: "October 2026 - Present",
    details:
      "Develop software for laboratory and bioprocessing instruments in C#/.NET, Python, and JavaScript. Test instrument hardware and troubleshoot how it interacts with the software.",
    extra:
      "Use REST APIs and PostgreSQL for instrument communication and data processing, and build unit and integration tests. Validate AI-assisted development work through code review and functional testing.",
  },
  {
    role: "Backend Developer",
    org: "NJIT",
    location: "Newark, NJ",
    period: limbVrPeriod,
    details:
      "Developed C# backend logic for the LimbVR simulator, including state management, event handling, input processing, and data flow.",
    extra:
      "Built logging and validation tools to identify inconsistent sensor readings and support automated testing.",
  },
  {
    role: "Software Developer Intern",
    org: "Wakefern Food Corp",
    location: "Edison, NJ",
    period: "June 2022 - August 2022",
    details:
      "Built an internal JavaScript and Node.js tool that let store technicians securely send files and diagnostic information to headquarters.",
    extra:
      "Implemented frontend interfaces, backend file-transfer logic, database integration, and secure data handling across the full application stack.",
  },
  {
    role: "Help Desk Specialist",
    org: "Wakefern Food Corp",
    location: "Edison, NJ",
    period: "February 2021 - August 2022",
    details:
      "Documented hardware issues, repairs, and upgrades to improve system reliability on enterprise systems.",
    extra:
      "Communicated technical concepts to non-technical staff, demonstrating strong verbal and conflict-resolution skills.",
  },
];

/* Reading lists. Entries are "Title - Author"; the shelf splits on the
   last " - " so the spine can show the title on its own. */
export const currentlyReading = [
  "Confessions - Saint Augustine",
  "Blood Meridian - Cormac McCarthy",
  "SPQR - Mary Beard",
  "The Way of Kings - Brandon Sanderson",
];

export const finishedReading = [
  "The Hobbit - J.R.R. Tolkien",
  "A Grief Observed - C.S. Lewis",
  "The Fellowship of the Ring - J.R.R. Tolkien",
  "Mere Christianity - C.S. Lewis",
  "Perelandra - C.S. Lewis",
  "How to Pray - C.S. Lewis",
  "The Return of the King - J.R.R. Tolkien",
  "Endure - Cameron Hanes",
  "Out of the Silent Planet - C.S. Lewis",
  "Notes from Underground - Fyodor Dostoevsky",
  "1984 - George Orwell",
  "That Hideous Strength - C.S. Lewis",
  "The Pursuit of God - A.W. Tozer",
  "The Idiot - Fyodor Dostoevsky",
  "Stolen Focus - Johann Hari",
  "The Once and Future King - T.H. White",
  "Till We Have Faces - C.S. Lewis",
  "Animal Farm - George Orwell",
  "Brave New World - Aldous Huxley",
  "Pilgrim's Progress - John Bunyan",
  "The Brothers Karamazov - Fyodor Dostoevsky",
  "Assassin's Apprentice - Robin Hobb",
  "Royal Assassin - Robin Hobb",
  "The Man Who Was Thursday - G.K. Chesterton",
  "Dracula - Bram Stoker",
  "The Gulag Archipelago - Alexander Solzhenitsyn",
  "The Inheritance Cycle (Series of 4) - Christopher Paolini",
  "Pride and Prejudice - Jane Austen",
  "The Metamorphosis - Franz Kafka",
  "The Great Divorce - C.S. Lewis",
  "The Lion, the Witch and the Wardrobe - C.S. Lewis",
  "Prince Caspian - C.S. Lewis",
  "The Voyage of the Dawn Treader - C.S. Lewis",
  "The Horse and His Boy - C.S. Lewis",
  "The Magician's Nephew - C.S. Lewis",
  "The Two Towers - J.R.R. Tolkien",
  "The Silmarillion - J.R.R. Tolkien",
  "Fire & Blood - George R.R. Martin",
  "The Lightning Thief - Rick Riordan",
  "The Sea of Monsters - Rick Riordan",
  "The Titan's Curse - Rick Riordan",
  "The Battle of the Labyrinth - Rick Riordan",
  "The Last Olympian - Rick Riordan",
  "City of Bones - Cassandra Clare",
  "City of Ashes - Cassandra Clare",
  "City of Glass - Cassandra Clare",
  "Fahrenheit 451 - Ray Bradbury",
  "Can't Hurt Me - David Goggins",
  "Of Mice and Men - John Steinbeck",
  "Surprised by Joy - C.S. Lewis",
  "The Problem of Pain - C.S. Lewis",
  "The Sword in the Stone - T.H. White",
  "The Weight of Glory - C.S. Lewis",
];

export const wantToRead = [
  "12 Rules for Life - Jordan Peterson",
  "Knowledge of the Holy - A.W. Tozer",
  "Crime and Punishment - Fyodor Dostoevsky",
  "The Handmaid's Tale - Margaret Atwood",
  "The Pursuit of God - A.W. Tozer",
  "God's Pursuit of Man - A.W. Tozer",
  "Tactics - Greg Koukl",
  "Confessions - Saint Augustine",
  "City of God - Saint Augustine",
  "Tremendous - Joey Diaz",
  "The Problem of Pain - C.S. Lewis",
  "Things Christians Need to Know About the Quran - James White",
  "The Forgotten Trinity - James White",
  "Systematic Theology - Wayne Grudem",
  "Knowing God - J.I. Packer",
  "The Cost of Discipleship - Dietrich Bonhoeffer",
  "The Master and Margarita - Mikhail Bulgakov",
  "The Count of Monte Cristo - Alexandre Dumas",
  "The Plague - Albert Camus",
  "Founding Brothers - Joseph J. Ellis",
  "1776 - David McCullough",
  "Anna Karenina - Leo Tolstoy",
  "Heretics - G.K. Chesterton",
  "Orthodoxy - G.K. Chesterton",
  "Tender Is the Flesh - Agustina Bazterrica",
  "The Real Anthony Fauci - RFK",
  "The Pioneers - David McCullough",
  "The Children of Hurin - J.R.R. Tolkien",
  "The Fall of Numenor - J.R.R. Tolkien",
  "The Fall of Gondolin - J.R.R. Tolkien",
  "Beren and Luthien - J.R.R. Tolkien",
  "Slaughterhouse-Five - Kurt Vonnegut Jr.",
  "Paradise Lost - John Milton",
  "Phantastes - George MacDonald",
  "The Princess and the Goblin - George MacDonald",
  "Bonhoeffer - Eric Metaxas",
  "The Everlasting Man - G.K. Chesterton",
  "G-Man: J. Edgar Hoover - Beverly Gage",
  "Thinking in Systems - Donella Meadows",
  "Suicide of a Superpower - Pat Buchanan",
  "Boundaries - Dr. Henry Cloud",
  "Dominion - Tom Holland",
  "Rubicon - Tom Holland",
  "Paul: A Biography - N.T. Wright",
  "Surprised by Hope - N.T. Wright",
  "The Father Brown Series - G.K. Chesterton",
  "The Twelve Caesars - Suetonius",
  "Rape of the Mind - Joost Meerloo",
  "Two Paths - Michael Whelton",
  "The Black Company - Glen Cook",
  "The Dragonbone Chair - Tad Williams",
  "The Broken Sword - Poul Anderson",
  "The Worm Ouroboros - E.R. Eddison",
  "The Last Unicorn - Peter S. Beagle",
  "The Forgotten Beasts of Eld - Patricia A. McKillip",
  "Lilith - George MacDonald",
  "Descent into Hell - Charles Williams",
  "Kristin Lavransdatter - Sigrid Undset",
  "The Death of Ivan Ilyich - Leo Tolstoy",
  "Demons - Fyodor Dostoevsky",
  "A Canticle for Leibowitz - Walter M. Miller Jr.",
  "Lord of the World - Robert Hugh Benson",
  "The Power and the Glory - Graham Greene",
  "The Rise and Fall of the Third Reich - William L. Shirer",
  "The Crusades - Thomas Asbridge",
  "Caesar - Adrian Goldsworthy",
  "Watership Down - Richard Adams",
  "The Killer Angels - Michael Shaara",
  "Jonathan Strange & Mr Norrell - Susanna Clarke",
  "Blood Meridian - Cormac McCarthy",
  "East of Eden - John Steinbeck",
  "Hyperion - Dan Simmons",
  "The Once and Future King (Full Cycle) - T.H. White",
  "Beowulf (Seamus Heaney Translation) - Unknown",
  "The Mabinogion Tetralogy - Evangeline Walton",
  "The Face in the Frost - John Bellairs",
  "The Histories - Herodotus",
  "Meditations - Marcus Aurelius",
  "The Histories - Polybius",
];

export const books = [
  {
    title: "The Brothers Karamazov",
    author: "Fyodor Dostoevsky",
    image: "/media/theIdiot.png",
    thoughts:
      "In place of the clear and rigid ancient law, You [oh Lord] made man decide about good and evil for himself, with no other guidance than Your example. But did it never occur to You that man would disregard Your example, even question it, as well as Your truth, when he was subjected to so fearful a burden as freedom of choice?",
  },
  {
    title: "The Gulag Archipelago",
    author: "Aleksandr Solzhenitsyn",
    image: "/media/gulagA.png",
    thoughts:
      "The Gulag Archipelago shows how ordinary, everyday people can become capable of terrible atrocities when fear, ideology, ambition, and obedience to a corrupt system slowly numb the conscience. It shows that evil is not only carried out by monsters, but often by normal people who surrender moral responsibility piece by piece.'If only it were all so simple! If only there were evil people somewhere insidiously committing evil deeds, and it were necessary only to separate them from the rest of us and destroy them. But the line dividing good and evil cuts through the heart of every human being. And who is willing to destroy a piece of his own heart?'",
  },
  {
    title: "Till We Have Faces",
    author: "C.S. Lewis",
    image: "/media/tillweHave.png",
    thoughts:
      "One of the most thoughtful books I have read about love, identity, and self-deception. 'I saw well why the gods do not speak to us openly, nor let us answer. Till that word can be dug out of us, why should they hear the babble that we think we mean? How can they meet us face to face till we have faces?'",
  },
];


