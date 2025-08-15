import { transformedMegaMenu } from "../utils/categoryTransformer";

export const TEXTS = {
  brand: "Evimeria",
  hero: {
    campaign: "Campaign",
    title: "Eco-Friendly Tote Bags for Bold Statements",
    desc: "Reusable, stylish, and fully customizable. Stand out while doing good for the planet.",
    cta: "Get a Quick Quote",
  },
  featuredProducts: "Featured Products",
  whyShop: "Why Shop With Us?",
  testimonials: {
    title: "What Our Customers Say",
    subtitle:
      "Don't just take our word for it. Here's what our customers have to say about their experience with Evimeria.",
    viewAll: "View All Reviews",
    data: [
      {
        id: 1,
        name: "Chipo Mwanza",
        position: "Marketing Director",
        company: "TechFlow Solutions",
        avatar: "https://randomuser.me/api/portraits/women/65.jpg",
        rating: 5,
        quote:
          "Evimeria transformed our corporate events! The branded tote bags were a massive hit with our clients. Quality exceeded expectations and delivery was incredibly fast. Couldn't be happier with the service!",
        product: "Custom Tote Bags",
        orderSize: "500+ units",
      },
      {
        id: 2,
        name: "James Kabwe",
        position: "Operations Manager",
        company: "Bright Horizons Ltd",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        rating: 5,
        quote:
          "Outstanding quality and amazing customer support! Our team absolutely loves the new branded polo shirts. The embroidery work is pristine and the fabric quality is top-notch. Will definitely be back for more orders.",
        product: "Branded Polo Shirts",
        orderSize: "200+ units",
      },
      {
        id: 3,
        name: "Linda Sakala",
        position: "Event Coordinator",
        company: "Creative Events Co.",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        rating: 5,
        quote:
          "The promotional notebooks were perfect for our conference! Stylish design, eco-friendly materials, and our logo looked fantastic. Professional service from start to finish. Highly recommend Evimeria!",
        product: "Promotional Notebooks",
        orderSize: "300+ units",
      },
      {
        id: 4,
        name: "Michael Phiri",
        position: "Brand Manager",
        company: "Urban Spaces",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        rating: 5,
        quote:
          "Exceptional attention to detail and premium quality products. The custom water bottles have become a signature part of our brand identity. Fast turnaround time and competitive pricing made this a perfect partnership.",
        product: "Custom Water Bottles",
        orderSize: "1000+ units",
      },
      {
        id: 5,
        name: "Sarah Banda",
        position: "HR Director",
        company: "Global Dynamics",
        avatar: "https://randomuser.me/api/portraits/women/28.jpg",
        rating: 5,
        quote:
          "Evimeria helped us create the perfect welcome kits for new employees. The branded mugs and notebooks exceeded all expectations. Professional, reliable, and truly understanding of our brand needs.",
        product: "Employee Welcome Kits",
        orderSize: "150+ units",
      },
      {
        id: 6,
        name: "David Zulu",
        position: "Sales Director",
        company: "Peak Performance",
        avatar: "https://randomuser.me/api/portraits/men/55.jpg",
        rating: 5,
        quote:
          "From concept to delivery, Evimeria delivered excellence. The promotional pens became our signature giveaway item. Quality is outstanding and they really helped bring our vision to life.",
        product: "Signature Pens",
        orderSize: "2000+ units",
      },
    ],
  },
  clients: {
    title: "Trusted by Leading Companies",
    subtitle:
      "Join thousands of businesses that trust us with their promotional needs",
  },
  newsletter: {
    title: "Stay in the Loop!",
    desc: "Sign up for our newsletter to get exclusive offers, new product updates, and more. No spam, we promise!",
    subscribe: "Subscribe",
  },
  footer: {
    tagline: "Promotional & Branded Products",
    description:
      "Your trusted partner for high-quality promotional products and branded merchandise. We help businesses make lasting impressions with custom-designed items.",
    email: "info@evimeria.com",
    phone: "+260 123 456 789",
    address: "123 Business District, Lusaka, Zambia",
    copyright: () =>
      `© ${new Date().getFullYear()} Evimeria. All rights reserved.`,
    quickLinks: {
      title: "Quick Links",
      links: [
        { name: "About Us", href: "/guest/about" },
        { name: "Contact", href: "/guest/contact" },
        { name: "FAQ", href: "/guest/faq" },
        { name: "Privacy Policy", href: "/guest/privacy" },
        { name: "Terms of Service", href: "/guest/terms" },
      ],
    },
    categories: {
      title: "Product Categories",
      links: [
        { name: "Bags", href: "/products?category=bags" },
        { name: "Clothing", href: "/products?category=clothing" },
        { name: "Headwear", href: "/products?category=headwear" },
        { name: "Display", href: "/products?category=display" },
        { name: "Workwear", href: "/products?category=workwear" },
        { name: "Bottles", href: "/products?category=bottles" },
        { name: "Gifting", href: "/products?category=gifting" },
      ],
    },
    support: {
      title: "Customer Support",
      links: [
        { name: "Help Center", href: "/help" },
        { name: "Order Tracking", href: "/tracking" },
        { name: "Returns", href: "/returns" },
        { name: "Shipping Info", href: "/shipping" },
        { name: "Size Guide", href: "/size-guide" },
      ],
    },
    social: {
      title: "Follow Us",
      links: [
        {
          name: "Facebook",
          href: "https://facebook.com/evimeria",
          icon: "facebook",
        },
        {
          name: "Instagram",
          href: "https://instagram.com/evimeria",
          icon: "instagram",
        },
        {
          name: "Twitter",
          href: "https://twitter.com/evimeria",
          icon: "twitter",
        },
        {
          name: "LinkedIn",
          href: "https://linkedin.com/company/evimeria",
          icon: "linkedin",
        },
      ],
    },
  },
  nav: [
    "Clothing",
    "Gifting",
    "Headwear",
    "Display",
    "Workwear",
    "Custom Products",
    "Catalogues",
    "Gallery",
  ],
  megaMenu: transformedMegaMenu,
};

export const HEADER = {
  search: {
    placeholder: "Search products...",
    ariaLabel: "Search products",
  },
  login: {
    text: "Login",
    ariaLabel: "Login to your account",
  },
  cart: {
    ariaLabel: "View shopping cart",
    itemCount: (count: number) =>
      `${count} item${count === 1 ? "" : "s"} in cart`,
  },
};
