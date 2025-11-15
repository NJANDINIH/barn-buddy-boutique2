import { Navigation } from "@/components/Navigation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "How do I purchase livestock from FarmStock?",
      answer: "Browse our available animals, add them to your cart, and proceed to checkout. We'll contact you to arrange delivery and finalize the transaction details."
    },
    {
      question: "Are all animals health-certified?",
      answer: "Yes, all our livestock come with complete health certifications and veterinary records. We ensure every animal meets the highest health standards before being listed."
    },
    {
      question: "Do you offer delivery services?",
      answer: "Yes, we provide delivery assistance for all livestock purchases. Delivery fees vary based on distance and animal size. Contact us for a specific quote."
    },
    {
      question: "Can I visit the farm to see the animals?",
      answer: "Absolutely! We encourage potential buyers to visit our facilities. Please schedule an appointment in advance through our contact page."
    },
    {
      question: "What breeds do you specialize in?",
      answer: "We offer various breeds including Yorkshire, Berkshire, and Duroc pigs; Boer, Nubian, and Kiko goats; and Angus, Holstein, and Hereford cattle."
    },
    {
      question: "Do you provide breeding consultation?",
      answer: "Yes, our experienced team offers breeding consultation services to help you build or improve your livestock program."
    },
    {
      question: "What is your return policy?",
      answer: "Due to the nature of livestock, returns are handled on a case-by-case basis. If there are any health issues not disclosed at purchase, we'll work with you to resolve the situation."
    },
    {
      question: "Do you offer financing options?",
      answer: "We can discuss payment plans for larger purchases. Contact us to discuss your specific needs and we'll work to find a solution."
    },
    {
      question: "How do you ensure animal welfare?",
      answer: "Animal welfare is our top priority. All animals receive proper nutrition, shelter, veterinary care, and are raised using sustainable farming practices."
    },
    {
      question: "Can I get bulk discounts?",
      answer: "Yes, we offer special pricing for bulk purchases. Contact us with your requirements for a custom quote."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          Frequently Asked Questions
        </h1>
        <p className="text-xl text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Find answers to common questions about purchasing livestock from FarmStock.
        </p>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>

      <footer className="border-t py-8 px-4 bg-muted/30 mt-12">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 FarmStock. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default FAQ;
