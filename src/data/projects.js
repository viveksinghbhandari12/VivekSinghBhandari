// Set `featured: true` on exactly one project to make it the large showcase card.
// `image` accepts any URL — swap in real screenshots when you have them.

export const projects = [
  {
    id: "break-drip",
    name: "Break&Drip",
    featured: true,
    tagline:
      "A full-stack streetwear e-commerce platform with role-based JWT authentication and Razorpay payments.",
    problem:
      "Building a complete e-commerce platform requires handling authentication, products, cart management, payments, orders, inventory, and user data in one reliable system.",
    description:
      "BREAK & DRIP is a full-stack streetwear e-commerce platform built with React, Node.js, Express, and MySQL, featuring product variants, cart, wishlists, reviews, coupons, address management, JWT authentication, Razorpay payments, and order tracking.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop",
    tech: [
      "React",
      "Node.js",
      "Express",
      "MySQL",
      "JWT",
      "Razorpay"
    ],
    github:
      "https://github.com/viveksinghbhandari12/break_drip",
    demo:
      "https://break-drip.vercel.app/",
    features: [
      "Drop-style landing page with featured products",
      "Product catalog with category filters, sorting, and search",
      "Product variants and stock management",
      "Cart with quantity editing and coupon discounts",
      "Wishlist and product reviews",
      "Saved shipping addresses",
      "JWT-based authentication using httpOnly cookies",
      "Razorpay payment integration",
      "Order history and order tracking",
      "Inventory and stock management"
    ],
    challenges:
      "Building a reliable payment and order flow while keeping inventory consistent and preventing duplicate order processing.",
    solutions:
      "Integrated Razorpay with payment verification and webhook handling. Order finalization was designed to be idempotent so duplicate webhook deliveries do not create duplicate orders or incorrectly decrement stock."
  },

  {
    id: "smartdoc",
    name: "SmartDOC Converter",
    featured: false,
    tagline:
      "Convert documents between different formats quickly with a simple web-based interface.",
    problem:
      "Users often need to convert documents between PDF, Word, and image formats without relying on multiple different tools.",
    description:
      "SmartDOC Converter is a full-stack document conversion platform built with React, Node.js, Express, and MySQL. It provides document conversion functionality through a clean and responsive web interface.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1600&auto=format&fit=crop",
    tech: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MySQL",
      "Docker"
    ],
    github:
      "https://github.com/viveksinghbhandari12/SMARTDOC_CONVERTER",
    demo: "",
    features: [
      "PDF to Word conversion",
      "Word to PDF conversion",
      "Image to PDF conversion",
      "Document processing and file handling",
      "REST API architecture",
      "Responsive React interface",
      "Backend file-processing services",
      "Docker support"
    ],
    challenges:
      "Handling different document formats while maintaining reliable file processing and keeping the frontend and backend architecture clean.",
    solutions:
      "Separated the React client from the Express backend and organized document-processing functionality into dedicated backend services, with Docker support for consistent deployment."
  },

  {
    id: "hirecraft",
    name: "HireCraft",
    featured: false,
    tagline:
      "An AI-powered resume and cover letter generator built to simplify the job application process.",
    problem:
      "Creating tailored resumes and cover letters for different job applications can be repetitive and time-consuming.",
    description:
      "HireCraft is a full-stack AI-powered resume and cover letter generation platform built with React, Node.js, Express, and MySQL. It helps users create professional application documents with AI assistance.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1600&auto=format&fit=crop",
    tech: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MySQL",
      "JWT",
      "OpenAI",
      "Framer Motion"
    ],
    github:
      "https://github.com/viveksinghbhandari12/Hire-Craft",
    demo: "",
    features: [
      "AI-assisted resume generation",
      "AI-powered cover letter generation",
      "JWT authentication",
      "User account management",
      "Resume preview",
      "PDF resume export",
      "Responsive React interface",
      "Animated landing page",
      "OpenAI API integration",
      "Structured resume and job information input"
    ],
    challenges:
      "Creating useful AI-generated application documents while maintaining a polished frontend experience and reliable authentication between the client and server.",
    solutions:
      "Built a modular full-stack architecture with JWT authentication, dedicated AI-generation endpoints, structured user inputs, and client-side PDF generation."
  }
];