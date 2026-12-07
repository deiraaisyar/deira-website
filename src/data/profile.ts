// Name, intro text, and links used across the site.
export const profile = {
  name: 'Deira',
  fullName: 'Deira Aisya Refani',
  email: 'deiraaisyarefani@gmail.com',
  // Side gig shown under the intro; the link jumps to the contact form.
  photography: {
    text: "📸 I'm also a new **photographer**. Need photos of your moment?",
    link: 'book a session →',
  },
  // For the clickable name. To use a real recording, put it in public/ and set e.g. nameAudio: '/deira.mp3'.
  nameAudio: undefined as string | undefined,
  role: 'AI/ML engineer',
  // One paragraph per line. Wrap a keyword in **double asterisks** to highlight it.
  intro: [
    'Turning complex data into **useful systems** with **machine learning**, **AI agents**, and **data engineering**.',
    'I enjoy building **chatbots** and **automations** that actually save people time.',
  ],
  // Put the real photo in public/assets/images/ and set its path to enable it on the flip side.
  photo: '/assets/images/deira-film.jpg' as string | undefined,
  avatar: '/assets/images/deira-avatar.svg',
};

export const socialLinks = [
  { label: 'github', href: 'https://github.com/deiraaisyar', icon: 'github-logo.svg' },
  { label: 'linkedin', href: 'https://linkedin.com/in/deiraaisyar', icon: 'linkedin-logo.svg' },
  { label: 'gmail', href: `mailto:${profile.email}`, icon: 'envelope.svg' },
  // Replace public/resume.pdf to update the resume.
  { label: 'resume', href: '/resume.pdf', icon: 'pin.svg' },
];
