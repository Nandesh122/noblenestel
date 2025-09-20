import React from 'react';
import { AccordionItem } from '../components/Accordion';

const faqData = {
  "General": [
    {
      q: "What is a digital junk journal?",
      a: "A digital junk journal is a collection of printable pages designed to be used in handmade books. Unlike physical kits, you get instant access to the files to print as many times as you like."
    },
    {
      q: "How do I receive my files after purchase?",
      a: "Immediately after your payment is confirmed, you'll receive an email with a secure download link. You can also access your files from your account dashboard on our website."
    }
  ],
  "Products & Printing": [
    {
      q: "What format are the files in?",
      a: "All our journal kits are provided as high-resolution PDF files, optimized for easy printing."
    },
    {
      q: "What kind of paper should I use?",
      a: "We recommend using a good quality matte paper with a weight between 24lb (90gsm) and 32lb (120gsm) for best results. Cardstock is great for covers and tags. Check out our Printing Guide for more details!"
    },
    {
      q: "Can I print the files at a print shop?",
      a: "Absolutely! Just save the PDF files to a USB drive or upload them to your local print shop's website."
    }
  ],
  "Usage & Licensing": [
    {
      q: "Can I sell journals I make with your pages?",
      a: "You are welcome to sell handmade, physical journals that you create using our pages. However, reselling or redistributing the digital files themselves is strictly prohibited."
    },
    {
      q: "Is there a limit to how many times I can print the files?",
      a: "No, once you purchase a kit, you can print the files as many times as you like for your personal use and for creating handmade items to sell."
    }
  ]
};

const FAQ: React.FC = () => {
  return (
    <div className="bg-boho-bg">
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center bg-stone-100">
        <h1 className="text-4xl lg:text-5xl font-bold mb-4 font-serif">Frequently Asked <span className="text-boho-primary">Questions</span></h1>
        <p className="text-boho-text text-lg max-w-2xl mx-auto">Have a question? We're here to help. Find answers to common questions about our products, printing, and more.</p>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {Object.entries(faqData).map(([category, items]) => (
            <div key={category} className="mb-12">
              <h2 className="text-2xl font-bold font-serif text-boho-text mb-6 pb-2 border-b-2 border-boho-accent">{category}</h2>
              <div className="space-y-2">
                {items.map((item, index) => (
                  <AccordionItem key={index} title={item.q}>
                    <p>{item.a}</p>
                  </AccordionItem>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default FAQ;
