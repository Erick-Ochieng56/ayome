export const site = {
  name: "Ayome Homes & Properties Limited",
  phone: "[COMPANY PHONE]",
  whatsapp: "[WHATSAPP NUMBER]",
  email: "[COMPANY EMAIL]",
  address: "[COMPANY ADDRESS]",
  social: {
    instagram: "#instagram",
    x: "#x",
    facebook: "#facebook",
    linkedin: "#linkedin",
    tiktok: "#tiktok",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ayomehomes.example",
};

export function whatsappUrl(message = "Hello Ayome Homes, I would like to enquire.") {
  const number = site.whatsapp.replace(/\D/g, "");
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : "#contact-form";
}
