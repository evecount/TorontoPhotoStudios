# Toronto Photo Studios - Feature Roadmap

This document outlines the phased development plan to build the core functionality of the platform, transforming it from a simple directory into an intelligent project management and client-creator matchmaking tool.

---

### **Phase 1: Building the Client's "Mission Control"**

This phase focuses on empowering the client with the tools to create, broadcast, and manage their project briefs.

*   **Step 1: Create the "New Gig" Form.**
    *   Build a dedicated page for logged-in clients to create a new project brief (`Gig`).
    *   The form will include fields for title, description, deliverables, budget, required skills, and a flexible date range.

*   **Step 2: Add a Studio Selector.**
    *   On the "New Gig" page, display a list of all studios on the platform.
    *   Implement checkboxes next to each studio, allowing the client to select which ones will receive the brief.

*   **Step 3: Implement the "Broadcast" Logic.**
    *   Develop the server-side functionality to process the form.
    *   On submission, create the `Gig` document in Firestore.
    *   Atomically create the associated `GigBroadcast` documents for each selected studio under `/gigs/{gigId}/broadcasts/{studioId}`.

*   **Step 4: Build the Gig Dashboard.**
    *   Create a central dashboard for clients to view all their active and past gigs.
    *   Design a "Gig Detail" page that displays the real-time status of each broadcast (`Sent`, `Viewed`, `Responded`, `Declined`) in a clear, CRM-like interface.

---

### **Phase 2: Enabling Studios to Respond**

This phase builds the other side of the marketplace, allowing studios to interact with the briefs they receive.

*   **Step 5: Create the Studio Dashboard.**
    *   Develop a dashboard for logged-in studio owners.
    *   This page will list all incoming gig briefs they have received.

*   **Step 6: Develop the Response Interface.**
    *   When a studio owner clicks on a brief, they will see its full details.
    *   Implement functionality for the studio to either send a message in response or decline the gig.
    *   Ensure their action immediately updates the `GigBroadcast` status, which will be reflected on the client's dashboard.

---

### **Phase 3: Introducing the AI Production Assistant**

With the core CRM functionality in place, this phase layers in the AI-powered features that make the platform unique.

*   **Step 7: AI-Powered Brief Creation.**
    *   Enhance the "New Gig" form with an AI-first approach.
    *   Allow clients to describe their brief in natural language in a single text area.
    *   Use a Genkit flow to analyze the text and automatically populate the structured form fields (budget, skills, etc.). The client can then review and edit the AI's suggestions.

*   **Step 8: Integrate the Gig Chatbot.**
    *   On the client's "Gig Detail" page, add a dedicated chat window for the AI Production Assistant.
    *   This chatbot will be context-aware for the specific gig it's on.

*   **Step 9: Teach the AI to Summarize.**
    *   Develop the AI's first core skill: providing on-demand summaries.
    *   The client will be able to ask questions like, "Who has replied?" or "Summarize the current status," and the AI will fetch the data from Firestore and provide a concise, natural-language response.

*   **Step 10: Evolve the AI into an Analyst.**
    *   Expand the AI's capabilities to perform analysis on the gig responses.
    *   Enable more complex queries like:
        *   "Which studios have a cyclorama wall and are available next week?"
        *   "Compare the top three responses based on my budget."
    *   The AI will analyze studio amenities and response data to provide intelligent recommendations, truly acting as a production assistant.

---

### **Phase 4: The Autonomous Production Network**

This phase looks further into the future, where the AI evolves from an assistant into an autonomous agent for both clients and studios.

*   **Step 11: Introduce Studio-Side AI.**
    *   Provide studios with their own AI agents that understand their calendar (via the imported calendar links), amenities, and pricing.
    *   This AI will power a "Guestbook" or public-facing chat on each studio's listing page, allowing visitors to ask questions and get instant answers without needing to contact the owner directly. This offloads the burden of repetitive inquiries, which is especially helpful for solo operators.
    *   **Crucially, we will also provide a simple embeddable widget, allowing studio owners to integrate this AI assistant directly onto their own websites.** This provides immense value outside of our platform and acts as a viral growth loop.
    *   The AI could also provide instant, automated quotes or answer preliminary questions from clients on behalf of the studio.

*   **Step 12: Enable AI-to-AI Negotiation.**
    *   Allow the client's AI Production Assistant to communicate directly with the studios' AIs.
    *   The client could set parameters (e.g., "Find me a studio with a cyc wall under $800/day for next Tuesday"), and the AIs would negotiate availability and terms.

*   **Step 13: Implement Autonomous Booking.**
    *   The final step is to empower the AI to complete the booking process.
    *   Once a match is confirmed, the AI would automatically generate calendar invites (iCal files) and block out time on the studio's schedule, making the booking process entirely autonomous.

---

### **Phase 5: The Super-Agent & Market Intelligence**

This phase represents the long-term strategic vision, transforming the network of individual agents into a true learning ecosystem.

*   **Step 14: Aggregate Anonymous Insights.**
    *   Once a critical mass of AI agents is active, begin to anonymously aggregate non-personal, transactional data (e.g., booking frequencies, most requested amenities, average price points by neighborhood).
    *   This is strictly about market trends, not user-specific data, and will be foundational for the super-agent.

*   **Step 15: Train the Super-Agent.**
    *   Use the aggregated market data to train a higher-level "Super-Agent." This agent's expertise will span the entire market, not just a single studio or client. It will understand the dynamics of the whole creative economy in a given city.

*   **Step 16: Unlock Predictive Market Insights.**
    *   The Super-Agent can provide invaluable, predictive analytics back to the community, helping them make smarter business decisions.
    *   For example, it could advise a new studio on competitive pricing, suggest to a creator which skills are most in-demand, or power a more advanced "AI Planner" for clients that understands real-time market dynamics and can predict availability.

*   **Step 17: Enable Intelligent Schedule Optimization.**
    *   Individual studio agents, powered by insights from the Super-Agent, will be able to actively manage and optimize a studio's schedule for maximum profitability.
    *   The agent could prioritize high-value bookings and intelligently negotiate with or propose new times for lower-value bookings to fill calendar gaps, effectively becoming a strategic business partner for the studio owner.
