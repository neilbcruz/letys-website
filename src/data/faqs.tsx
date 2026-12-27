import { formatHours, getAllLocations } from '@/data/locations';

interface FAQItem {
  question: string;
  answer: string;
  link?: { href: string; label: string };
}

export const FAQ_SECTIONS: { title: string; items: FAQItem[] }[] = [
  {
    title: 'Plan your visit',
    items: [
      {
        question: "How can I check what's in stock today?",
        answer: "The stock page shows what participating branches report in stock. Agapita Branch doesn't report stock online, and stock can change before you arrive.",
        link: { href: '/availability', label: "Check today's stock" },
      },
      {
        question: 'When are your stores open?',
        answer: `Scheduled hours (Philippine time): ${getAllLocations().map(store => `${store.name}: ${formatHours(store.hours)}.`).join(' ')}`,
        link: { href: '/locations', label: 'See branch hours and directions' },
      },
      {
        question: 'Where can I find your stores?',
        answer: 'Our Main Store, Shell Branch, and Agapita Branch are in Los Baños. Our Pansol Branch is in Calamba.',
        link: { href: '/locations', label: 'Find a branch' },
      },
      {
        question: 'What products do you offer?',
        answer: 'We make specialty pies, baked goods, and pasalubong treats.',
        link: { href: '/products', label: 'Browse our products' },
      },
    ],
  },
  {
    title: 'Storing your pie',
    items: [
      {
        question: 'How long do your pies stay fresh?',
        answer: 'Our buko pies are best enjoyed within 2 to 3 days when stored in the refrigerator.',
      },
    ],
  },
  {
    title: 'Orders and business',
    items: [
      {
        question: 'Do you accept bulk orders or cater for events?',
        answer: 'Yes. For parties, events, or corporate gifts, speak to us at a branch in advance to discuss your order.',
        link: { href: '/locations', label: 'Find a branch' },
      },
      {
        question: 'Can I order or reserve online?',
        answer: "We don't take online orders or reservations. Check the stock page before you visit; it doesn't reserve items.",
        link: { href: '/availability', label: "Check today's stock" },
      },
      {
        question: 'Do you deliver?',
        answer: "We don't offer delivery. You can arrange your own courier or pasabuy service.",
      },
      {
        question: 'Do you offer wholesale prices for resellers?',
        answer: "We don't have official resellers or distributors and can't guarantee the quality of products sold by third parties.",
      },
      {
        question: "Can I open a Lety's Buko Pie franchise?",
        answer: "We don't offer franchises.",
      },
    ],
  },
];

export const FAQ_ITEMS_PLAIN = [
  ...FAQ_SECTIONS.flatMap(({ items }) => items.map(({ question, answer, link }) => ({
    question,
    answer: link ? `${answer} ${link.label}.` : answer,
  }))),
];
