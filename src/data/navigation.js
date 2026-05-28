export const navLinks = [
  { name: 'Home', path: '/' },
  {
    name: 'Products',
    path: '/products',
    children: [
      { name: 'Agricultural Robotic Bull', path: '/products#robotic-bull' },
      { name: 'Multifunctional Rover', path: '/products#multifunctional-rover' },
      { name: 'Agriculture Tiller', path: '/products#agriculture-tiller' },
      { name: 'Agriculture Sprayer', path: '/products#agriculture-sprayer' },
    ],
  },
  { name: 'About Us', path: '/about' },
  { name: 'Blog', path: '/blog' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Awards', path: '/awards' },
  { name: 'Contact', path: '/contact' },
]

export const contactInfo = {
  phone: '+91 98298 57728',
  email: 'info@kisanrover.com',
  supportEmail: 'support@kisanrover.com',
  whatsappUrl: 'https://wa.me/919829857728',
  social: {
    instagram: '#',
    facebook: '#',
    youtube: '#',
    linkedin: '#',
  },
}

export const footerLinks = {
  quickLinks: [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Blog', path: '/blog' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ],
  products: [
    { name: 'Agricultural Robotic Bull', path: '/products#robotic-bull' },
    { name: 'Multifunctional Rover', path: '/products#multifunctional-rover' },
    { name: 'Agriculture Tiller', path: '/products#agriculture-tiller' },
    { name: 'Agriculture Sprayer', path: '/products#agriculture-sprayer' },
  ],
  serviceAreas: [
    'Uttar Pradesh',
    'Punjab',
    'Haryana',
    'Rajasthan',
    'Madhya Pradesh',
    'Bihar',
    'Uttarakhand',
  ],
}
