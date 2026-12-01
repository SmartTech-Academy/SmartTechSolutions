// FAQPage JSON-LD, built from a page's own on-page FAQ list. `faqs` is an
// array of { q, a } (my_data/solutions/solutions.js shape) or { subTitle, text }
// (my_data/services/faq.json shape); either is normalized to question/answer here.
const stripHtml = (value) => value.replace(/<[^>]*>/g, "");

const FaqSchema = ({ faqs }) => {
  if (!faqs || faqs.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q || item.subTitle,
      acceptedAnswer: {
        "@type": "Answer",
        text: stripHtml(item.a || item.text || ""),
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
};

export default FaqSchema;
