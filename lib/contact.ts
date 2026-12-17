// Copy for /contact — taken verbatim from the reference content model.
export const contactPage = {
  "intro": {
    "label": "Contact",
    "title": "Say hello."
  },
  "details": {
    "photo": "/projects/gate-45.jpg",
    "photoAlt": "Gate design by Merakk Studios",
    "studio": "Studio",
    "maps": "View on Google Maps →",
    "hours": "Hours",
    "call": "Call"
  },
  "form": {
    "interested": "I’m interested in",
    "name": "Your name",
    "namePlaceholder": "Full name",
    "email": "Email",
    "emailPlaceholder": "you@example.com",
    "phone": "Phone",
    "phonePlaceholder": "+91",
    "location": "Project location",
    "locationPlaceholder": "City, country",
    "scope": "Scope",
    "message": "Tell us about the project",
    "messagePlaceholder": "Site, size, timeline and what you have in mind…",
    "send": "Send",
    "sending": "Sending…"
  },
  "thanks": {
    "title": "Thank you.",
    "text": "We read every note ourselves and will reply within two working days."
  },
  "errors": {
    "invalid": "Please check your name, email and phone number.",
    "busy": "We have already received a few messages from you — we'll be in touch soon.",
    "failed": "Something went wrong sending that. Please try again, or call or email us."
  }
} as const;
