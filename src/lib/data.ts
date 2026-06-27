export const SITE = {
    name: "AETHER",
    tagline: "Creative Technology Studio",
    description:
        "AETHER is a creative technology studio based in Lisbon and Tokyo. We design and build digital products — the kind that people actually remember.",
};

export const CLIENT_LOGOS = [
    "Meridian",
    "NovaTech",
    "Luminary",
    "Vertex",
    "Prism",
    "Orbit",
    "Zenith",
    "Flux",
];

export const STATS = [
    { value: "140+", label: "Projects delivered" },
    { value: "98%", label: "Client retention" },
    { value: "12", label: "Industry awards" },
    { value: "5", label: "Years of craft" },
];

export interface CaseStudy {
    slug: string;
    title: string;
    client: string;
    category: string;
    year: string;
    coverImage: string;
    summary: string;
    challenge: string;
    approach: string;
    result: string;
    services: string[];
    testimonial?: { quote: string; name: string; role: string };
}

export const CASE_STUDIES: CaseStudy[] = [
    {
        slug: "meridian-wealth",
        title: "Meridian Wealth Platform",
        client: "Meridian Capital Partners",
        category: "Fintech · Platform Design",
        year: "2025",
        // Picsum ID 20: laptop on desk — clean financial/tech workspace feel
        coverImage: "https://picsum.photos/id/20/1400/700",
        summary:
            "Meridian's clients managed millions through an interface that looked like a spreadsheet. We fixed that.",
        challenge:
            "The platform worked. It just didn't feel like anything. Engagement among investors under 40 was down 23% year on year, and the feedback was always some version of the same thing: it feels like doing taxes, not managing wealth.",
        approach:
            "We spent 60+ hours with wealth managers and their clients — shadowing meetings, watching how people actually read their portfolios. The thing we kept hearing wasn't 'I need more data.' It was 'I just want to know if I'm going to be okay.' So we stopped designing for data density and started designing for confidence. Every screen, every number, every piece of micro-copy had one job: make this person feel in control.",
        result:
            "Engagement up 340%. Average session duration tripled. Meridian won Best Digital Wealth Platform at the 2025 FinTech Awards.",
        services: ["Brand Strategy", "UX Research", "Interface Design", "Frontend Engineering"],
        testimonial: {
            quote: "AETHER didn't just redesign our platform — they changed how our clients feel about managing their wealth.",
            name: "Sarah Chen",
            role: "CEO, Meridian Capital Partners",
        },
    },
    {
        slug: "nova-health",
        title: "Nova Health Ecosystem",
        client: "Nova Health",
        category: "Healthcare · Product Design",
        year: "2025",
        // Picsum ID 376: bright clinical/minimal interior — medical but clean
        coverImage: "https://picsum.photos/id/376/1400/700",
        summary:
            "Healthcare software is almost always cold, confusing, and borderline hostile. Nova wanted something different.",
        challenge:
            "Patients weren't using the platform. Not because they didn't need it — they did — but because every interaction felt like filling out a form at the DMV. Nova had good clinicians and a real product. The software was killing it.",
        approach:
            "We built a design language from scratch: soft geometry, gentle motion, a color system that shifts through natural light tones across the day. Every interaction pattern was tested against one question — does this reduce anxiety or increase it? If the answer was 'increase,' we redesigned it. Took about four rounds on the appointment booking flow alone.",
        result:
            "Patient satisfaction went from 62% to 94%. Nova closed a $45M Series B, and the platform was a central part of the pitch.",
        services: ["Product Strategy", "Design System", "Full-Stack Development", "Motion Design"],
        testimonial: {
            quote: "For the first time, our patients actually enjoy using our platform. Nobody in healthcare thought that was possible.",
            name: "Dr. James Okafor",
            role: "Founder, Nova Health",
        },
    },
    {
        slug: "vertex-commerce",
        title: "Vertex Commerce Engine",
        client: "Vertex Labs",
        category: "E-Commerce · Engineering",
        year: "2024",
        // Picsum ID 453: server/data center aesthetic — tech infrastructure
        coverImage: "https://picsum.photos/id/453/1400/700",
        summary:
            "10 million SKUs, sub-100ms response times, and an admin interface that engineers actually want to use.",
        challenge:
            "Vertex's existing platform handled scale until it didn't. At around 2M SKUs things started creaking. Developer onboarding took weeks. The admin UI required a manual. They needed a ground-up rebuild — fast.",
        approach:
            "We designed a distributed edge-computing layer with a custom caching strategy built for their specific access patterns. The API was designed API-first, then stress-tested before a single line of admin UI existed. The admin interface itself was designed for operations teams, not engineers — real workflows, not database views.",
        result:
            "99.99% uptime. 3x faster than the previous system. Developer onboarding down 40%.",
        services: ["Systems Architecture", "API Design", "Admin Interface", "Performance Optimization"],
    },
    {
        slug: "orbit-travel",
        title: "Orbit Travel Experience",
        client: "Orbit",
        category: "Travel · Experience Design",
        year: "2024",
        // Picsum ID 338: aerial/travel landscape — perfect travel context
        coverImage: "https://picsum.photos/id/338/1400/700",
        summary:
            "Everyone competes on price. Orbit decided to compete on something harder to copy.",
        challenge:
            "Online travel booking had become a race to the bottom. Orbit had competitive prices but nothing that made someone choose them twice. They wanted the booking experience itself to be a reason to come back.",
        approach:
            "We redesigned the booking flow as a narrative rather than a form. Cinematic destination previews load as you type. A personalization engine quietly learns what kind of traveler you are across sessions. The confirmation screen feels like an event, not a receipt. We tested 14 variations of the destination card before landing on one.",
        result:
            "Conversion up 67%. Average booking value up 41%. Number one rated travel app on the App Store.",
        services: ["Experience Design", "Motion Engineering", "Personalization", "Mobile Development"],
    },
    {
        slug: "prism-education",
        title: "Prism Learning Platform",
        client: "Prism Education",
        category: "EdTech · Platform Design",
        year: "2024",
        // Picsum ID 159: books/study environment — education context
        coverImage: "https://picsum.photos/id/159/1400/700",
        summary:
            "Online learning has a completion rate problem. Prism wanted to build something people actually finish.",
        challenge:
            "The industry average for online course completion is 15%. Most platforms accept this as normal. Prism didn't. They came to us with solid course content and zero idea why people kept dropping out.",
        approach:
            "We ran a learning audit first — interviewed people who had abandoned courses and people who had completed them. The pattern was clear: abandonment didn't happen because of bad content. It happened in moments of friction: confusing navigation, no sense of progress, nothing that made coming back feel worthwhile. We redesigned around those moments. The interface responds to each student's pace. Micro-interactions mark milestones without being patronizing. The UI literally breathes differently based on cognitive load — dense material gets more whitespace, more breathing room.",
        result:
            "Completion rates hit 87%. Daily active time up 5x.",
        services: ["Learning Science", "Adaptive UI", "Data Visualization", "Full-Stack Build"],
    },
    {
        slug: "zenith-wellness",
        title: "Zenith Wellness App",
        client: "Zenith",
        category: "Wellness · Mobile Design",
        year: "2023",
        // Picsum ID 225: calm nature/water — wellness/meditation feel
        coverImage: "https://picsum.photos/id/225/1400/700",
        summary:
            "A meditation app that adapts to your nervous system. Not your profile. Your actual state.",
        challenge:
            "Most wellness apps serve the same content to everyone. Stressed, calm, restless — same interface, same recommendations. Zenith wanted something that could actually tell the difference.",
        approach:
            "We partnered with neuroscientists to build a responsive interface that adjusts color, pacing, and content based on biometric data. Not in a gimmicky way — the shifts are subtle enough that users feel them without noticing them. The design system has 12 distinct mood states, each one a complete visual environment.",
        result:
            "Two million downloads in the first month. Apple App of the Day. 4.9 star rating.",
        services: ["Biometric Integration", "Adaptive Design", "iOS Development", "Content Strategy"],
    },
];

export interface Service {
    id: string;
    title: string;
    description: string;
    icon: string;
    capabilities: string[];
}

export const SERVICES: Service[] = [
    {
        id: "brand",
        title: "Brand Strategy & Identity",
        description:
            "A logo is the last thing we think about. Before that, there's positioning, voice, values, and a clear reason to exist. We build brands that know what they are — and can defend it.",
        icon: "◆",
        capabilities: [
            "Brand strategy & positioning",
            "Visual identity systems",
            "Naming & verbal identity",
            "Brand guidelines & toolkits",
            "Brand experience design",
        ],
    },
    {
        id: "product",
        title: "Product Design & UX",
        description:
            "The best interfaces are the ones users don't think about. They just work, they feel right, and somehow the person using them ends up doing exactly what they came to do. That's not magic. It's a lot of research and a lot of iteration.",
        icon: "◇",
        capabilities: [
            "User research & testing",
            "Information architecture",
            "Interface design",
            "Interaction design",
            "Design systems",
        ],
    },
    {
        id: "engineering",
        title: "Engineering & Development",
        description:
            "We write code the same way we design: deliberately. Performance, accessibility, and maintainability aren't afterthoughts. They're built into every architecture decision from day one.",
        icon: "△",
        capabilities: [
            "Full-stack web development",
            "Mobile app engineering",
            "Systems architecture",
            "Performance optimization",
            "API design & integration",
        ],
    },
    {
        id: "motion",
        title: "Motion & Interaction",
        description:
            "Motion has a job. When it does that job well, users don't notice it — they just feel like the product is responsive, alive, attentive. When it doesn't, it's just annoying. We know the difference.",
        icon: "○",
        capabilities: [
            "Micro-interaction design",
            "Scroll-driven narratives",
            "3D & WebGL experiences",
            "Animation systems",
            "Prototyping & motion studies",
        ],
    },
    {
        id: "strategy",
        title: "Strategy & Consulting",
        description:
            "We've seen too many beautiful products fail because nobody asked the hard questions early enough. We ask them first.",
        icon: "□",
        capabilities: [
            "Market & competitive analysis",
            "Product strategy",
            "Technical audits",
            "Growth & conversion strategy",
            "Innovation workshops",
        ],
    },
    {
        id: "content",
        title: "Content & Storytelling",
        description:
            "Copy is an interface too. Bad copy breaks good design every time. We write words that earn the space they take up.",
        icon: "☆",
        capabilities: [
            "Copywriting & content strategy",
            "Editorial design",
            "Video & motion content",
            "SEO & content architecture",
            "Social media systems",
        ],
    },
];

export interface TeamMember {
    name: string;
    role: string;
    image: string;
}

export const TEAM: TeamMember[] = [
    // Using specific picsum IDs with human portrait seeds for consistent faces
    { name: "Elena Vasquez", role: "Founder & Creative Director", image: "https://picsum.photos/seed/elena-v/400/400" },
    { name: "Marcus Chen", role: "Head of Engineering", image: "https://picsum.photos/seed/marcus-c/400/400" },
    { name: "Yuki Tanaka", role: "Design Director", image: "https://picsum.photos/seed/yuki-t/400/400" },
    { name: "David Okonkwo", role: "Strategy Director", image: "https://picsum.photos/seed/david-o/400/400" },
    { name: "Sofia Lindqvist", role: "Motion Design Lead", image: "https://picsum.photos/seed/sofia-l/400/400" },
    { name: "Alex Rivera", role: "Senior Engineer", image: "https://picsum.photos/seed/alex-r/400/400" },
    { name: "Mira Patel", role: "UX Researcher", image: "https://picsum.photos/seed/mira-p/400/400" },
    { name: "Jonas Eriksson", role: "Content Strategist", image: "https://picsum.photos/seed/jonas-e/400/400" },
];

export const VALUES = [
    {
        title: "Craft over speed",
        description:
            "We've said no to rush jobs our whole existence. Something great in 12 weeks beats something mediocre in 4, every time. Quality isn't negotiable here.",
    },
    {
        title: "Empathy as engineering",
        description:
            "Every pixel, every line of code, every word is a decision about how someone will feel. We take that seriously — not as a principle, but as a practice.",
    },
    {
        title: "Radical honesty",
        description:
            "We tell clients what they need to hear. The best work we've done came out of uncomfortable conversations, not comfortable ones.",
    },
    {
        title: "Sustainable by design",
        description:
            "We build things meant to last. Technical debt and design shortcuts are easy to rack up and slow to pay off. We'd rather get it right the first time.",
    },
];

export const TIMELINE = [
    { year: "2019", event: "AETHER founded in Lisbon by Elena Vasquez" },
    { year: "2020", event: "First Awwwards Site of the Day — for Meridian's rebrand" },
    { year: "2021", event: "Tokyo studio opens; team grows to 12" },
    { year: "2022", event: "Open-sourced AetherUI, our internal design system" },
    { year: "2023", event: "100th project. Shortlisted for FWA Agency of the Year" },
    { year: "2024", event: "Started working on AI-powered experience design" },
    { year: "2025", event: "140+ projects. 12 awards. Still just getting started." },
];

export interface Article {
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    readTime: string;
    date: string;
    coverImage: string;
    author: string;
    content: string[];
}

export const ARTICLES: Article[] = [
    {
        slug: "future-of-interface-design",
        title: "The Future of Interface Design is Emotional, Not Visual",
        excerpt:
            "We've spent a decade on usability. The next decade belongs to interfaces that make people feel something.",
        category: "Design Theory",
        readTime: "8 min read",
        date: "June 2025",
        // Picsum ID 0: minimalist desk/workspace — thoughtful, editorial
        coverImage: "https://picsum.photos/id/0/1400/700",
        author: "Elena Vasquez",
        content: [
            "For the last decade, the design industry has been obsessed with usability. And fair enough — if people can't use your product, nothing else matters. But we've hit the ceiling on that. Usability is table stakes now. The question isn't 'can they use it?' anymore. It's 'do they care?'",
            "Emotional design isn't a trend or a buzzword. It's the natural next step. And I mean emotional in a specific way — not 'does it have a friendly illustration?' but 'does it understand what the user is feeling at this moment, and respond accordingly?'",
            "We learned this the hard way on Meridian. The biggest gains didn't come from simplifying flows or reducing clicks. They came from moments — a subtle animation when a portfolio hits a target, micro-copy that sounds like a person instead of a system, a color shift that acknowledges market volatility without alarming anyone. None of those things 'improved usability.' They improved how people felt while using it. And that moved the numbers more than anything else.",
            "The tools are there now. CSS scroll-driven animations, view transitions, container queries — these aren't gimmicks. They're what let an interface breathe, respond, feel alive without adding JavaScript weight. Five years ago, this level of expressiveness required a framework and a lot of patience. Now it's CSS.",
            "The crucial thing is that emotional design is not decoration. Adding a friendly illustration doesn't make something emotionally intelligent. Understanding that a user who just checked their declining portfolio needs stillness and clarity, not sparkle and motion — that's emotional design. It requires knowing the person, not just the persona.",
            "This is the work we're most interested in right now. Not harder, necessarily. Just more honest about what people actually need from software.",
        ],
    },
    {
        slug: "why-we-say-no",
        title: "Why We Say No: The Power of Creative Restraint",
        excerpt:
            "Turning down projects isn't arrogance. It's the reason our retained clients keep coming back.",
        category: "Studio Culture",
        readTime: "6 min read",
        date: "May 2025",
        // Picsum ID 48: minimal clean interior — restraint/focus feeling
        coverImage: "https://picsum.photos/id/48/1400/700",
        author: "David Okonkwo",
        content: [
            "Last month, we turned down a $500K project. Good company, solid product, decent team. Wrong fit. And saying no to that — every time we have to do it — is still uncomfortable. But it's one of the most important things we do.",
            "The thing most agencies won't say out loud: taking the wrong project doesn't just hurt your team. It hurts the client. When the chemistry isn't right, when the values don't line up, when you're going through the motions — the work suffers. You can feel it. The client can usually feel it too, even if they can't name it.",
            "We have three questions for every project we consider. Do we believe in what they're building? Will we learn something we don't already know? Can we actually make a difference — not just deliver? If the answer to any one of those is no, we pass. No exceptions.",
            "We're a team of 18. We do a handful of projects at a time. We'd rather do five projects we're fully committed to than fifteen we're not — even if the revenue math temporarily favors the fifteen.",
            "The clients who work with us understand this from the first conversation. They're not looking for a vendor. They want a team that's actually invested. And investment has to go both ways. You can't fake it, and you shouldn't try.",
            "If you run a studio: give yourself permission to pass. Not on everything — you have to build. But on the ones where you already know it won't be your best work. Your best work depends on the space you protect for it.",
        ],
    },
    {
        slug: "design-systems-that-breathe",
        title: "Design Systems That Breathe: Beyond the Component Library",
        excerpt:
            "A design system isn't a Figma file. It needs to grow with your product, or it dies in a drawer.",
        category: "Engineering",
        readTime: "10 min read",
        date: "April 2025",
        // Picsum ID 180: architectural grid pattern — systems/structure feel
        coverImage: "https://picsum.photos/id/180/1400/700",
        author: "Yuki Tanaka",
        content: [
            "Most design systems are dead on arrival. Meticulously crafted in Figma, lovingly documented in Notion, and completely ignored by the teams supposed to use them. We've seen it a hundred times. We almost became one of those cautionary tales ourselves, early on.",
            "The problem isn't the components. It's the philosophy. Most systems are built as rulebooks — rigid, prescriptive, brittle. Products aren't rigid. They change, pivot, grow in directions nobody planned. A design system has to be able to do the same thing.",
            "We call our approach 'living systems.' Instead of a fixed library, we build a set of principles, tokens, and patterns that can be combined and recombined. Think less Lego set, more chemistry set. You have elements. You have rules for how they interact. The combinations are up to you.",
            "The technical foundation is CSS custom properties. Every color, spacing value, and animation curve is a token. Change something at the root and it propagates everywhere — every component, every page, every state. No find-and-replace, no hunting down exceptions.",
            "But tokens are just the beginning. The real value is in interaction patterns — how things enter, how they exit, how they respond. Consistent but not monotonous. A button and a navigation link should feel related without feeling identical.",
            "The sign that a design system is actually working? People use it because it makes their job easier, not because they're required to. That's the only kind that lasts.",
        ],
    },
    {
        slug: "performance-as-design",
        title: "Performance IS Design: Why Speed is a Creative Decision",
        excerpt:
            "A slow website isn't an engineering problem. It's a design failure. We have a rule about this.",
        category: "Engineering",
        readTime: "7 min read",
        date: "March 2025",
        // Picsum ID 119: abstract speed/motion — performance concept
        coverImage: "https://picsum.photos/id/119/1400/700",
        author: "Marcus Chen",
        content: [
            "We have a rule at AETHER: if a page takes more than 2 seconds to become interactive, it's not done. Not 'almost done,' not 'needs optimization.' Not done. This is a design decision, not an engineering one.",
            "Think about it from the user's side. You tap a link. Nothing happens. At 100ms you wonder if it registered. At 500ms you start to doubt. At 2 seconds you're already frustrated. At 5, you've left. That whole emotional arc — curiosity to frustration to abandonment — is a design failure. Doesn't matter how good the page looks when it loads.",
            "Performance is invisible when it works. That's what makes it so easy to deprioritize. But users feel slowness before they see anything. The emotional response is immediate and it's mostly subconscious — fast feels good, slow feels wrong, and nothing about good visual design compensates for it.",
            "This means every visual decision is also a performance decision. Custom typeface? That's a performance decision. Parallax scroll? Performance decision. Full-width video header? You already know the answer.",
            "We set performance budgets at the start of every project: maximum JavaScript payload per page, maximum image weight, maximum time to interactive. We treat these as design constraints, same as viewport sizes or brand guidelines. They shape the work.",
            "Our sites consistently score 95+ on Lighthouse. But the number isn't the point. The point is that they feel fast. And feeling fast is the most underrated quality in web design — because it's the first quality users experience, before they've seen a single pixel of your carefully crafted UI.",
        ],
    },
    {
        slug: "accessibility-creative-challenge",
        title: "Accessibility as a Creative Challenge, Not a Constraint",
        excerpt:
            "Every accessible site we've built is also among our most beautiful. That's not a coincidence.",
        category: "Design Theory",
        readTime: "9 min read",
        date: "February 2025",
        // Picsum ID 267: open bright space — inclusive/accessible environment
        coverImage: "https://picsum.photos/id/267/1400/700",
        author: "Mira Patel",
        content: [
            "There's a persistent myth in our industry that accessibility and good design are in tension. That making something accessible means making it safe, boring, safe. It's nonsense, and it's costing us some of the best design work being done today.",
            "Here's what we've found: accessibility forces clarity. And clarity is the foundation of good design, period. When you can't rely on color alone to convey meaning, you develop better visual hierarchies. When you need to support screen readers, you write better content. When you design for keyboard navigation, you improve the experience for everyone who uses a keyboard — which is more people than you think.",
            "The Web Content Accessibility Guidelines aren't a checklist. They're a design philosophy about the full spectrum of human experience — permanent disabilities, yes, but also someone with a broken arm, someone in bright sunlight, someone who just prefers a different mode. Designing for the edges makes the middle better.",
            "We aim for WCAG 2.1 AA compliance on every project. Not because clients ask for it (though some do), and not because it's often legally required (though it often is). Because it makes the work better.",
            "The creative challenge is actually what excites us about it. How do you build a stunning data visualization that's also accessible to screen readers? How do you design a complex animation that respects prefers-reduced-motion without degrading the experience? These aren't restrictions. They're constraints that force better thinking.",
            "The most accessible sites we've built are also the most beautiful. Not despite the accessibility work — because of it.",
        ],
    },
];

export interface PricingTier {
    name: string;
    price: string;
    period: string;
    description: string;
    features: string[];
    highlighted: boolean;
    cta: string;
}

export const PRICING_TIERS: PricingTier[] = [
    {
        name: "Foundation",
        price: "$25K",
        period: "per project",
        description:
            "For startups and growing companies that need a sharp, fast web presence — without the enterprise process.",
        features: [
            "Brand identity & strategy",
            "Responsive website design",
            "Up to 8 pages",
            "Basic CMS integration",
            "Performance optimization",
            "30 days post-launch support",
        ],
        highlighted: false,
        cta: "Get started",
    },
    {
        name: "Signature",
        price: "$75K",
        period: "per project",
        description:
            "For companies that know what they want and are ready to build something they'll be using for years.",
        features: [
            "Everything in Foundation",
            "Custom design system",
            "Advanced interactions & motion",
            "Full-stack development",
            "Custom or headless CMS",
            "E-commerce integration",
            "Analytics & tracking setup",
            "90 days post-launch support",
        ],
        highlighted: true,
        cta: "Get started",
    },
    {
        name: "Enterprise",
        price: "Custom",
        period: "engagement",
        description:
            "For organizations with complex requirements, multiple platforms, or work that needs a dedicated team.",
        features: [
            "Everything in Signature",
            "Multi-platform strategy",
            "Systems architecture",
            "API development & integration",
            "Ongoing retainer options",
            "Dedicated team allocation",
            "Priority support & SLA",
            "Quarterly strategy reviews",
        ],
        highlighted: false,
        cta: "Talk to us",
    },
];

export const FAQ = [
    {
        q: "How long does a typical project take?",
        a: "Most projects run 8-16 weeks. A brand refresh might wrap in 6 weeks; a full platform build could take 6 months. We give you a realistic timeline in our proposal — not an optimistic one.",
    },
    {
        q: "Do you work with startups?",
        a: "Yes. Some of our best projects have been with early-stage companies. We offer phased delivery for startups, so scope and spend can align with where you are in your funding.",
    },
    {
        q: "What's your team structure?",
        a: "Every project gets a dedicated team: a creative director, a lead designer, and a lead engineer. Larger projects add a project manager, motion designer, and relevant specialists.",
    },
    {
        q: "Do you offer ongoing support?",
        a: "Yes. Retainer packages range from 10 hours a month for minor updates to full dedicated team allocation for continuous product development.",
    },
    {
        q: "What technologies do you work with?",
        a: "Primarily Next.js, React, TypeScript, and Node.js. For CMS we favor Sanity or Contentful. We're not dogmatic about the stack — we choose what fits the project, not what's familiar.",
    },
];
