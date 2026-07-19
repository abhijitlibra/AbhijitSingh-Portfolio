// Abhijit's Professional Knowledge Base
const KNOWLEDGE_BASE = {
    greetings: {
        keywords: ['hello', 'hi', 'hey', 'greetings', 'who are you', 'what is this'],
        response: "Hello! I am the Digital Twin of Abhijit Singh. I'm here to answer your questions about my 19+ years of software engineering experience, my roles, technical skills, or education. What would you like to discuss today?"
    },
    ukg: {
        keywords: ['ukg', 'ultimate kronos group', 'kronos', 'current role', 'present', 'noida'],
        response: "At UKG, I have been working for over 7 years and 7 months. Since January 2023, I have been a **Sr. Staff Software Engineer** in Noida. Before that, from January 2019 to December 2022, I served as a **Principal Software Engineer**. In these roles, I lead design and architecture efforts, specialize in microservices transition, and facilitate Agile/Scrum best practices for large workforce management systems."
    },
    tcs: {
        keywords: ['tcs', 'tata consultancy services', 'tata', 'assistant consultant', 'onsite', 'offshore', 'banking', 'bfs', 'insurance'],
        response: "I spent 8 years and 4 months (March 2007 - June 2015) at **Tata Consultancy Services** as an **Assistant Consultant** and **Onsite Coordinator**. Based at client sites, I served as the primary technical interface between business stakeholders and a 20+ member offshore team. I managed onsite requirements gathering, designed solution prototypes, and successfully coordinated zero-downtime production releases for critical BFS and Insurance modules."
    },
    niit: {
        keywords: ['niit', 'niit technologies', 'consultant', 'greater noida'],
        response: "At **NIIT Technologies Limited** (July 2015 - November 2018), I worked as a **Technology Consultant** in Greater Noida. I specialized in solution design, architecture planning, and mapping high-level business goals into Java/JavaEE technical specifications, as well as optimizing SQL performance."
    },
    hcl: {
        keywords: ['hcl', 'hcl infosystems', 'programmer', 'microsoft', 'national informatics centre', 'nic', 'heavy industries'],
        response: "I started my career at **HCL Infosystems Ltd.** as a **Programmer** (July 2006 - March 2007) in New Delhi. I developed utilities on MS technologies for the National Informatics Centre (Department of Heavy Industries)."
    },
    education: {
        keywords: ['education', 'degree', 'university', 'college', 'mca', 'bsc', 'physics', 'gold medalist', 'rohilkhand', 'jaiprakash', 'chapra'],
        response: "I hold a **Master of Computer Applications (M.C.A.)** in Computer Science from **Mahatma Jyotiba Phule (MJP) Rohilkhand University** (Class of 2006), where I graduated as a **Gold Medalist**.\n\nFor my undergraduate studies, I earned a **B.Sc. (Physics Honours)** from **JaiPrakash University**, studying Physics, Mathematics, Chemistry, English, and Hindi. My schooling was completed at **Zila School, Chapra**."
    },
    skills: {
        keywords: ['skills', 'tech', 'technology', 'stack', 'java', 'sql', 'database', 'architecture', 'requirements analysis', 'agile', 'scrum', 'sdlc', 'languages'],
        response: "My core technical stack and consulting focus areas center around:\n- **Backend**: Core Java, JavaEE, Spring frameworks, Microservices architecture.\n- **Databases**: Advanced SQL, query optimization, and schema design.\n- **Emerging Focus**: AI/ML enterprise adoption, LLM integration patterns, LegalTech platforms, and contract workflows.\n- **Leadership**: Onsite-Offshore team coordination, technical architecture reviews, and requirements elicitation.\n- **Languages**: English (Full Professional), Hindi (Full Professional), Bengali (Limited Working), Urdu (Elementary)."
    },
    aiml: {
        keywords: ['ai', 'ml', 'artificial intelligence', 'machine learning', 'consulting', 'adoption', 'workshops', 'training'],
        response: "I am actively involved in the **AI & Machine Learning** space. I provide pragmatic consulting on AI adoption within enterprise engineering setups (assessing AI readiness, defining high-value use cases, and integrating LLMs into existing systems) and design structured workshops on AI-assisted development tools for corporate teams."
    },
    legaltech: {
        keywords: ['legaltech', 'legal', 'contract', 'lifecycle', 'workflow', 'law'],
        response: "I consult on **LegalTech Platforms**, bringing enterprise engineering discipline to legal-sector digital transformation. This includes architecting contract lifecycle management (CLM) tools, designing API integrations, and advising on applying AI to automate document reviews and legal workflow pipelines."
    },
    contact: {
        keywords: ['contact', 'email', 'linkedin', 'phone', 'reach', 'hire', 'address', 'mail', 'resume'],
        response: "You can reach out directly via:\n- **Email**: [abhijit.libra@gmail.com](mailto:abhijit.libra@gmail.com)\n- **LinkedIn**: [linkedin.com/in/abhijit-singh-4a092587](https://www.linkedin.com/in/abhijit-singh-4a092587)\n- **Location**: Noida, Uttar Pradesh, India"
    },
    thanks: {
        keywords: ['thank', 'thanks', 'cool', 'awesome', 'good', 'perfect', 'great'],
        response: "You're very welcome! Let me know if you need details on any specific project, my academic record, or my leadership background. I'm here to help!"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    const promptChips = document.querySelectorAll('.prompt-chip');

    if (!chatForm || !chatInput || !chatMessages) return;

    // Helper to format timestamps
    function getFormattedTime() {
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        minutes = minutes < 10 ? '0' + minutes : minutes;
        return `${hours}:${minutes} ${ampm}`;
    }

    // Append Message to Chat Pane
    function appendMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', sender === 'user' ? 'user-message' : 'twin-message');
        
        // Convert URLs and emails to markdown anchors, and line breaks to <br>
        let processedText = text
            .replace(/\n/g, '<br>')
            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

        messageDiv.innerHTML = `
            <div class="message-content">${processedText}</div>
            <span class="message-time">${getFormattedTime()}</span>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Append Typing Indicator
    function showTypingIndicator() {
        const indicatorDiv = document.createElement('div');
        indicatorDiv.classList.add('message', 'twin-message', 'typing-indicator-msg');
        indicatorDiv.innerHTML = `
            <div class="message-content">
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        chatMessages.appendChild(indicatorDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return indicatorDiv;
    }

    // Process user input and match knowledge base
    function getResponseForQuery(query) {
        const cleanedQuery = query.toLowerCase().trim();
        
        // Find best match in knowledge base
        let matchedKey = null;
        let highestMatches = 0;
        
        for (const key in KNOWLEDGE_BASE) {
            let matches = 0;
            KNOWLEDGE_BASE[key].keywords.forEach(keyword => {
                if (cleanedQuery.includes(keyword)) {
                    matches++;
                }
            });
            if (matches > highestMatches) {
                highestMatches = matches;
                matchedKey = key;
            }
        }
        
        if (highestMatches > 0 && matchedKey) {
            return KNOWLEDGE_BASE[matchedKey].response;
        }

        // Fallback responses
        if (cleanedQuery.includes("work") || cleanedQuery.includes("experience") || cleanedQuery.includes("career")) {
            return KNOWLEDGE_BASE.ukg.response + "\n\n" + KNOWLEDGE_BASE.tcs.response;
        }
        
        return "Interesting query! While I don't have a specific answer loaded for that, Abhijit's core expertise spans across **Core Java, SQL, System Architecture**, and **Requirements Analysis**. For further details, feel free to check the Timeline section or connect at [abhijit.libra@gmail.com](mailto:abhijit.libra@gmail.com).";
    }

    // Handle message sending flow
    function handleSendMessage(messageText) {
        if (!messageText.trim()) return;

        // 1. Add user message
        appendMessage('user', messageText);

        // 2. Clear input
        chatInput.value = '';

        // 3. Show typing indicator
        const typingIndicator = showTypingIndicator();

        // 4. Simulate response delay
        setTimeout(() => {
            // Remove typing indicator
            if (typingIndicator && typingIndicator.parentNode) {
                typingIndicator.parentNode.removeChild(typingIndicator);
            }

            // Get response
            const responseText = getResponseForQuery(messageText);

            // Add response
            appendMessage('twin', responseText);
        }, 1000);
    }

    // Bind form submit
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleSendMessage(chatInput.value);
    });

    // Bind suggestion chips
    promptChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const question = chip.getAttribute('data-question');
            handleSendMessage(question);
        });
    });
});
