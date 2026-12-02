// The few details that appear all over the site. Change them here once.

export const site = {
  name: "lilia benny",
  url: "https://bylilia.me",

  // Your email address. Until it's filled in, the footer shows "[email address]".
  email: "sweetiramisuparfait@gmail.com",

  linkedin: "https://www.linkedin.com/in/bylilia",

  // A booking link (Calendly, Cal.com...). Empty means "book a call" buttons go to the contact page.
  bookingUrl: "",

  // Where the contact form sends notes (for example a Formspree link).
  // Empty means the form opens the visitor's email app with their note filled in, addressed to `email`.
  formEndpoint: "",
};

export const bookingHref = site.bookingUrl || "/contact";

export const pages = [
  { href: "/", label: "home" },
  { href: "/services", label: "services" },
  { href: "/work", label: "work" },
  { href: "/about", label: "about" },
  { href: "/contact", label: "contact" },
];
