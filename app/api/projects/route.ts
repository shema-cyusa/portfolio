export async function GET() {
  const projects = [
    {
      id: 1,
      title: 'KigaliFreshBites',
      description: 'A React Native mobile app built with Expo, designed to connect local farmers and suppliers in Kigali with customers for seamless ordering, delivery, and management of fresh produce. Features include user dashboards, product management, cart functionality, reviews, and real-time notifications.',
      technologies: ['React Native', 'Expo', 'JavaScript'],
      github: 'https://github.com/Wade250/KIGALIFRESHBITES',
      date: '2024',
      collaboration: '🤝 Collaborative learning project with a friend',
      role: 'Learned mobile app structure, navigation, and how frontend components connect together.'
    },
    {
      id: 2,
      title: 'Medicare Management Platform',
      description: 'A comprehensive Medicare management platform featuring therapist, lab, and admin portals. Includes appointment scheduling, assessment tools, community features, and telehealth support.',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
      github: 'https://github.com/Wade250/MEDICARE',
      date: '2024',
      collaboration: '🤝 Collaborative Learning Project',
      role: 'Learned fullstack architecture, REST APIs, and how frontend connects to backend and database.'
    },
  ];
  return Response.json(projects);
}