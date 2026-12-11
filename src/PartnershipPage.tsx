import { Fragment } from 'react';
import ContactForm from './ContactForm';
import { partnershipSections } from './partnership-copy';
import './partnership.css';

function InlineCopy({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|mya@giveholidays\.com|\n)/g).map((part, index) => {
    if (part === '\n') return <br key={index} />;
    if (part === 'mya@giveholidays.com') return <a key={index} href={`mailto:${part}`}>{part}</a>;
    if (part.startsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*')) return <em key={index}>{part.slice(1, -1)}</em>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export default function PartnershipPage() {
  return <div className="hospitality-partnerships">
    {partnershipSections.map((blocks, sectionIndex) => {
      const howItWorks = blocks.some(block => 'text' in block && block.text === 'How It Works');
      const faq = blocks.some(block => 'text' in block && block.text === 'Frequently Asked Questions');
      return <section key={sectionIndex} id={howItWorks ? 'how-it-works' : undefined} className={`partnership-section ${sectionIndex === 0 ? 'partnership-hero' : ''} ${faq ? 'partnership-faq' : ''}`}>
        <div className="shell partnership-copy">
          {sectionIndex === 0 && <span className="eyebrow">Hospitality &amp; Travel Partnerships</span>}
          {blocks.map((block, index) => {
            if (block.kind === 'list') return <ul key={index}>{block.items.map(item => <li key={item}><InlineCopy text={item} /></li>)}</ul>;
            if (block.kind === 'cta') return <a key={index} className={`button ${block.text === 'Discover How It Works' ? 'partnership-secondary' : 'primary'}`} href={block.text === 'Complete Supplier Rate Agreement' ? 'https://partner.giveholidays.com/give-holidays-supplier-agreement-form' : block.text === 'Discover How It Works' ? '#how-it-works' : '#supplier-inquiry'}>{block.text}</a>;
            if (block.kind === 'h1') return <h1 key={index}>{block.text}</h1>;
            if (block.kind === 'h2') return <h2 key={index}>{block.text}</h2>;
            if (block.kind === 'h3') return <h3 key={index}>{block.text}</h3>;
            return <p key={index}><InlineCopy text={block.text} /></p>;
          })}
        </div>
      </section>;
    })}
    <section id="supplier-inquiry" className="partnership-section partnership-inquiry">
      <div className="shell partnership-copy">
        <span className="eyebrow">Supplier Contracting Department</span>
        <h2>Become a Give Holidays Travel Partner</h2>
        <p>Complete the form below to tell us about your property and provide your business contact details. After reviewing your inquiry, our contracting team will send you a private invitation to our supplier portal.</p>
        <p>Through the portal, you can download our current vendor agreement, upload a signed agreement, or submit proposed terms using our guided agreement tool.</p>
        <p>All submissions are subject to review and acceptance by Give Holidays.</p>
        <ContactForm partnership />
      </div>
    </section>
  </div>;
}
