
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"

// Hardcoded content from docs/PITCH_DECK.md
const pitchDeckContent = `
### **Slide 1: Title**

**(Image: A stunning, high-concept photo or video still from a creative campaign.)**

## **Toronto Photo Studios**

**Tagline:** The Autonomous Production Network. No more booking headaches. No more burnout. Just creation.

---

### **Slide 2: The Problem**

## **The Creative Industry is Burning Out.**

The process of content creation is fundamentally broken. It's a chaotic, high-friction system that hurts everyone involved.

*   **For Creators & Studio Owners:** They face constant pressure to find work, manage a flood of low-quality inquiries, and deal with endless administrative tasks. This leads to burnout, loss of privacy, and abuse of their time and space.
*   **For Clients & Producers:** They waste countless hours on manual outreach, vetting talent, and managing availability, only to have projects delayed by scheduling conflicts and communication breakdowns.

This isn't just inefficient—it's unsustainable. It drains the passion from the industry and drives talented people away.

---

### **Slide 3: My Story**

**(Image: A simple, authentic headshot of the founder.)**

## **I Lived This Problem. So I Left to Solve It.**

This isn't a theoretical problem for me. I was a photo studio manager on the front lines of this chaos. I saw the burnout, the privacy violations, the scheduling nightmares, and the lost potential firsthand. It drained my spirit and ultimately pushed me out of the industry I loved.

But I knew there had to be a better way.

I went back to school, armed myself with technology, and committed to building a permanent solution. I returned to the industry not as a participant in a broken system, but as the architect of a new one.

---

### **Slide 4: The Solution**

**(Diagram: A central hub labeled "AI Production Assistant" connecting "Clients," "Creators," and "Studios.")**

## **An AI-Powered Network for Seamless Production.**

We are building an intelligent platform that automates the logistics of content production so that humans can focus on what they do best: creating.

Our platform provides:

1.  **A "Mission Control" for Clients:** A centralized CRM to broadcast briefs to multiple creators and studios at once and track every response in real-time.
2.  **AI-Powered Agents:** AI assistants for both clients and studios that handle communication, scheduling, and analysis.
3.  **Privacy by Design:** A secure, high-trust environment that protects the privacy and time of every user.

---

### **Slide 5: How It Works: The Magic**

## **Key Features**

*   **Client "Ghost Mode":** Clients browse and post jobs anonymously. They control who sees their profile, eliminating unsolicited contact and protecting their privacy.
*   **Brief Broadcasting:** Clients write one brief and send it to a curated list of studios or creators, managing all responses from a single dashboard.
*   **Studio AI "Guestbook":** Every studio gets an AI agent that answers visitor questions about amenities, availability, and pricing 24/7, preventing owner burnout.
*   **The AI Production Assistant:** A chatbot for every gig that can summarize responses, compare candidates based on client criteria, and provide intelligent recommendations.

---

### **Slide 6: The Vision: Autonomous Booking**

**(Animation/Diagram: AI agents communicating with each other, then placing a block on a shared calendar.)**

## **An AI-to-AI Ecosystem.**

This is where we're going. The future of our platform is a fully autonomous network.

1.  **AI Negotiation:** A client's AI assistant will communicate directly with a studio's AI agent. The client sets the parameters ("Find me a studio under $1000/day with a cyc wall for next Tuesday"), and the AIs negotiate availability and terms.
2.  **Autonomous Booking:** Once a match is confirmed, the AI will automatically generate iCal files, block out the time on the studio's public calendar, and notify all parties.

The end result: **zero-touch booking.**

---

### **Slide 7: The Market Opportunity (TAM)**

## **A Blueprint for Every Booking-Based Business.**

This is a massive, untapped market. We are starting with the industry we know best.

*   **Phase 1: Toronto Creative Production:** Our initial market is the thousands of photographers, videographers, agencies, and brands in the GTA.
*   **Phase 2: National/Global Creative:** Once proven, our model can expand to other creative hubs like Vancouver, Montreal, NYC, and LA.
*   **Phase 3: The Total Addressable Market (TAM):** The core problem of scheduling and booking friction exists in countless other service industries:
    *   Consultants & Freelancers
    *   Event Venues
    *   Equipment Rentals
    *   Music & Rehearsal Spaces
    *   Wellness & Fitness Professionals

We are creating the operating system for the modern, independent service economy.

---

### **Slide 8: Go-To-Market**

## **Start Local, Scale Globally.**

1.  **Launch in Toronto (Q3 2024):** Launch the platform as a free, open directory to rapidly build a critical mass of high-quality studios and creators. Our founder's story and industry connections will drive initial adoption.
2.  **Prove the Model (Q4 2024 - Q1 2025):** Onboard our first client partners to test and refine the AI Production Assistant and CRM features. Gather case studies and testimonials.
3.  **Expand (Q2 2025 onwards):** Begin expansion to new cities and verticals, applying our proven blueprint to new markets.

---

### **Slide 9: The Ask**

## **Join Us.**

We are currently building our foundational community in Toronto.

*   **For Studios & Creators:** List your services for free and be among the first to access our new tools.
*   **For Clients & Agencies:** Partner with us to pilot the future of content production.

---

### **Slide 10: Contact**

**(Image: A simple, clean image with the company logo.)**

## **Let's Build the Future of Creation.**

**[Your Name]**
Founder & CEO

**[Your Email]**
**[Your Website/LinkedIn]**
`;

const slides = pitchDeckContent.split('---').map(s => s.trim()).filter(Boolean);

function parseSlideContent(content: string) {
    const lines = content.split('\n').filter(line => line.trim() !== '');
    const elements: React.ReactNode[] = [];
    let listItems: string[] = [];

    const flushList = () => {
        if (listItems.length > 0) {
            elements.push(
                <ul key={`ul-${elements.length}`} className="list-disc list-inside space-y-2 my-4 text-left">
                    {listItems.map((item, index) => {
                        const boldedItem = item.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                        return <li key={index} dangerouslySetInnerHTML={{ __html: boldedItem }} />;
                    })}
                </ul>
            );
            listItems = [];
        }
    };

    lines.forEach((line, index) => {
        line = line.trim();
        // Ignore image/diagram placeholders
        if (line.startsWith('(Image:') || line.startsWith('(Diagram:') || line.startsWith('(Animation/Diagram:')) {
            return;
        }

        // Handle bold text
        const processBold = (text: string) => {
            const boldedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            return <span dangerouslySetInnerHTML={{ __html: boldedText }} />;
        };
        

        if (line.startsWith('## ')) {
            flushList();
            elements.push(<h2 key={index} className="font-headline text-3xl md:text-5xl font-bold my-4">{processBold(line.substring(3))}</h2>);
        } else if (line.startsWith('### ')) {
            flushList();
            elements.push(<h3 key={index} className="text-lg md:text-xl font-semibold text-muted-foreground mb-4">{processBold(line.substring(4))}</h3>);
        } else if (line.startsWith('*   ')) {
            listItems.push(line.substring(4));
        } else if (line.startsWith('1.  ') || line.startsWith('2.  ') || line.startsWith('3.  ')) {
            flushList();
            elements.push(<p key={index} className="my-2 text-left">{processBold(line)}</p>)
        }
        else {
            flushList();
            if (line.startsWith('**Tagline:')) {
                 elements.push(<p key={index} className="text-xl md:text-2xl text-primary mt-2">{processBold(line.replace('**Tagline:**', ''))}</p>);
            } else if (line.includes('[Your Name]')) {
                elements.push(<p key={index} className="text-lg font-semibold mt-6">{processBold(line)}</p>)
            }
             else if (line.includes('[Your Email]')) {
                elements.push(<p key={index} className="text-lg">{processBold(line)}</p>)
            }
            else {
                elements.push(<p key={index} className="text-lg md:text-xl my-4 leading-relaxed">{processBold(line)}</p>);
            }
        }
    });

    flushList(); // Add any remaining list items
    return elements;
}


export default function PitchDeckPage() {
  return (
    <div className="container mx-auto py-12 px-4 flex flex-col items-center justify-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-center mb-2">Pitch Deck</h1>
        <p className="text-muted-foreground text-center mb-8">The Autonomous Production Network</p>
        <Carousel className="w-full max-w-4xl">
            <CarouselContent>
            {slides.map((slide, index) => (
                <CarouselItem key={index}>
                    <div className="p-1">
                        <Card className="min-h-[60vh] md:min-h-[70vh] flex flex-col justify-center">
                            <CardContent className="flex flex-col items-center justify-center p-6 md:p-12 text-center">
                                {parseSlideContent(slide)}
                            </CardContent>
                        </Card>
                    </div>
                </CarouselItem>
            ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10" />
            <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10" />
        </Carousel>
    </div>
  );
}
