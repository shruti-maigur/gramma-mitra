// Village Helper Chatbot - Main Script
class VillageHelperChatbot {
    constructor() {
        this.apiKey = localStorage.getItem('openai_api_key') || '';
        this.model = localStorage.getItem('api_model') || 'gpt-3.5-turbo';
        this.chatHistory = JSON.parse(localStorage.getItem('chat_history')) || [];
        this.isLoading = false;

        this.villageKnowledge = {
            education: {
                keywords: ['school', 'education', 'student', 'teacher', 'study', 'exam', 'college', 'admission', 'fees', 'scholarship', 'learning'],
                responses: [
                    'For school-related issues:\n• Contact your Gram Panchayat - they oversee local schools\n• Reach out to the District Education Officer for policy issues\n• Apply for scholarship schemes like NMMSS (National Means Cum Merit Scholarship)\n• Use PM Scholarship Scheme for deserving students\n• Check for mid-day meal scheme eligibility\n• Register for free online education on DIKSHA platform',
                    
                    'For student problems:\n• Speak with school principal about attendance/discipline issues\n• Consult teachers for academic support\n• Access free NCERT books from official website\n• Join after-school tutoring programs run by NGOs\n• Apply for skill development courses through ITIs\n• Use mobile app "Diksha" for free learning resources',
                    
                    'For higher education:\n• Check eligibility for AICTE scholarships\n• Apply for Pradhan Mantri Scholarship Scheme\n• Contact State Education Board for admission guidance\n• Seek career counseling from government centers\n• Look into government colleges offering reserved seats\n• Apply for education loans through nationalized banks'
                ]
            },
            health: {
                keywords: ['health', 'sick', 'disease', 'hospital', 'doctor', 'medicine', 'treatment', 'illness', 'fever', 'injury', 'vaccination', 'clinic'],
                responses: [
                    'For immediate medical concerns:\n• Visit your nearest Primary Health Center (PHC) - free services\n• Call 108 for ambulance services (emergency)\n• Contact ASHA worker in your village for initial guidance\n• Consult ANM (Auxiliary Nurse Midwife) for basic checkups\n• Use telemedicine services available through government portals\n• Access free medicines at PHC for common diseases',
                    
                    'For healthcare services:\n• Avail Ayushman Bharat scheme (AB-PMJAY) - free treatment up to ₹5 lakh\n• Register for RSBY (Rashtriya Swasthya Bima Yojana) if eligible\n• Attend free health camps organized monthly\n• Get vaccinations done free at PHC (children & adults)\n• Access maternal health services - antenatal care, delivery, postnatal care\n• Get free TB treatment through NIKSHAY scheme',
                    
                    'For serious illnesses:\n• Get admitted to district hospital with AB-PMJAY card\n• Apply for health insurance through government schemes\n• Contact medical officer for disease reporting\n• Seek specialized treatment referral from PHC\n• Access free cancer treatment at government centers\n• Get nutritional supplements from ICDS (Integrated Child Development Services)'
                ]
            },
            water: {
                keywords: ['water', 'drinking water', 'sanitation', 'toilet', 'sewage', 'drain', 'contamination', 'supply', 'well', 'bore', 'pump'],
                responses: [
                    'For water supply problems:\n• Report issue to Gram Panchayat water committee\n• Contact District Water Authority for major issues\n• Request water quality testing from Health Department\n• Apply for household connections through PMAY-G (Pradhan Mantri Awas Yojana - Grameen)\n• Install water harvesting systems with government subsidies\n• Check for leakages and report to maintenance team regularly',
                    
                    'For sanitation issues:\n• Apply for toilet construction under SBM-G (Swachh Bharat Mission - Grameen)\n• Get grants up to ₹12,000 for individual toilet units\n• Request community toilet construction if needed\n• Access waste management training through Panchayat\n• Implement proper drainage system with municipal support\n• Learn about safe waste disposal methods at health camps',
                    
                    'For contamination concerns:\n• Get water tested at government laboratory (free service)\n• Use water purification methods recommended by health officer\n• Install RO systems with government subsidies if needed\n• Report contamination to District Health Officer\n• Attend awareness programs on water-borne disease prevention\n• Boil water during monsoon season for safety'
                ]
            },
            agriculture: {
                keywords: ['farming', 'agriculture', 'crop', 'fertilizer', 'irrigation', 'harvest', 'yield', 'soil', 'pest', 'organic', 'market'],
                responses: [
                    'For crop guidance:\n• Visit Krishi Vigyan Kendra (KVK) - free agricultural advisory\n• Consult government agricultural extension officer\n• Get soil testing done free at Soil Testing Lab\n• Learn modern farming techniques at training camps\n• Access PM-KISAN scheme - ₹6,000 annually for farmers\n• Use mandi prices from AGMARKNET to sell at best rates',
                    
                    'For crop protection:\n• Apply for crop insurance under PM Fasal Bima Yojana\n• Get subsidized seeds and fertilizers from government\n• Attend integrated pest management (IPM) training\n• Use organic farming methods promoted by government\n• Access govt-approved pesticides at controlled prices\n• Timely soil amendment using compost and vermicompost',
                    
                    'For irrigation:\n• Apply for government bore well drilling support\n• Get subsidies for drip irrigation installation\n• Access water from community ponds/tanks\n• Learn water conservation techniques\n• Apply for micro-irrigation schemes - up to 80% subsidy\n• Register for improved irrigation under AIBP (Accelerated Irrigation Benefit Programme)'
                ]
            },
            electricity: {
                keywords: ['electricity', 'power', 'meter', 'bill', 'light', 'transformer', 'grid', 'outage', 'blackout', 'energy', 'solar'],
                responses: [
                    'For power connection issues:\n• Contact local electricity distribution company\n• Apply for new connection through online portal or nearest office\n• Get subsidized meter installation under government schemes\n• File complaint for high bills or technical issues\n• Request free voltage stabilizer if supply is irregular\n• Check connection status online using consumer number',
                    
                    'For frequent power cuts:\n• Report to sub-station maintenance team with timing details\n• File formal complaint with electricity board\n• Request transformer repair/upgrade if overloaded\n• Connect to backup sources if available\n• Apply for solar home system under government subsidies\n• Attend community meetings to discuss power infrastructure',
                    
                    'For renewable energy:\n• Apply for PM Kusum scheme - solar panels with 60% subsidy\n• Install solar home systems under MNRE scheme\n• Get LED bulbs free under UJALA scheme\n• Apply for solar pump for agriculture under PM-KUSUM\n• Use government incentives for rooftop solar installation\n• Access battery storage solutions with government support'
                ]
            },
            roads: {
                keywords: ['road', 'infrastructure', 'bridge', 'path', 'construction', 'repair', 'pothole', 'street', 'connectivity', 'maintenance'],
                responses: [
                    'For road construction/repair:\n• File complaint with Gram Panchayat about road condition\n• Request road construction under PMGSY (Pradhan Mantri Gram Sadak Yojana)\n• Submit proposal with photos and cost estimate to district office\n• Track ongoing projects through government portal\n• Apply for road maintenance funds from state budget\n• Participate in MGNREGA for local labor on road work',
                    
                    'For infrastructure improvement:\n• Connect with Block Development Officer for major projects\n• Request street lighting installation under government scheme\n• Apply for bridge construction if river crossing needed\n• Get pathways paved with government assistance\n• Improve drainage along roads to prevent flooding\n• Ensure proper road signage for safety',
                    
                    'For maintenance issues:\n• Report potholes and damage to district roads office\n• Request regular maintenance schedule\n• Monitor road quality during monsoon season\n• Participate in community road maintenance programs\n• Get estimate for repairs from PWD (Public Works Department)\n• Follow up with periodic inspections'
                ]
            },
            government: {
                keywords: ['scheme', 'benefit', 'subsidy', 'grant', 'government', 'pension', 'ration', 'aid', 'support', 'entitlement', 'relief'],
                responses: [
                    'For government schemes:\n• Visit Gram Panchayat office for complete scheme information\n• Check eligibility on official government portal\n• Apply through Common Service Center (CSC) if needed\n• Get AADHAR linked to all schemes for benefits\n• Access PMAY-G for house construction (up to ₹1.2 lakh)\n• Apply for MGNREGA for 100 days guaranteed work annually',
                    
                    'For financial assistance:\n• Apply for PM-KISAN scheme - ₹6,000/year for farmers\n• Register for MNREGA if unemployed and need work\n• Check eligibility for pension schemes (age-based)\n• Get APY (Atal Pension Yojana) for retirement security\n• Apply for UBI (if your state provides) - direct cash transfer\n• Access emergency relief during natural disasters',
                    
                    'For documentation:\n• Get ration card from Gram Panchayat\n• Apply for BPL/APL status for subsidized benefits\n• Register for Voter ID at gram panchayat\n• Get land records from Patwari/Lekhpal\n• Apply for income/caste certificate for reservations\n• Update property records with revenue department'
                ]
            },
            social: {
                keywords: ['community', 'social', 'women', 'child', 'safety', 'dispute', 'problem', 'domestic', 'abuse', 'rights', 'help'],
                responses: [
                    'For community issues:\n• Approach Gram Panchayat for dispute resolution\n• Consult village council members for mediation\n• Contact SHG (Self-Help Group) for group issues\n• File complaints with local police if needed\n• Seek help from community NGOs working in area\n• Participate in village meetings for collective decisions',
                    
                    'For women and child welfare:\n• Contact ICDS (Anganwadi) center for child nutrition programs\n• Access maternal health services at PHC\n• Report child abuse to District Child Protection Service\n• Get counseling from women\'s helpline (1091)\n• Join women\'s SHG for economic empowerment\n• Access domestic violence support from NGOs',
                    
                    'For legal support:\n• File cases at Gram Panchayat level first (simple disputes)\n• Approach legal aid clinic for free consultation\n• Contact district legal services authority\n• Get police help for crimes (dial 100)\n• Seek mediation from community elders\n• Document disputes properly for future reference'
                ]
            }
        };

        this.initializeEventListeners();
        this.loadChatHistory();
        this.checkDarkMode();
    }

    initializeEventListeners() {
        // Chat input and send button
        const userInput = document.getElementById('userInput');
        const sendBtn = document.getElementById('sendBtn');
        const settingsBtn = document.getElementById('settingsBtn');
        const closeSettings = document.getElementById('closeSettings');
        const saveSettings = document.getElementById('saveSettings');
        const clearChat = document.getElementById('clearChat');
        const minimizeBtn = document.getElementById('minimizeBtn');
        const darkModeToggle = document.getElementById('darkMode');

        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !this.isLoading) {
                this.sendMessage();
            }
        });

        sendBtn.addEventListener('click', () => this.sendMessage());
        settingsBtn.addEventListener('click', () => this.openSettings());
        closeSettings.addEventListener('click', () => this.closeSettings());
        saveSettings.addEventListener('click', () => this.saveSettings());
        clearChat.addEventListener('click', () => this.clearChatHistory());
        minimizeBtn.addEventListener('click', () => this.toggleMinimize());
        darkModeToggle.addEventListener('change', (e) => this.toggleDarkMode(e.target.checked));
    }

    sendMessage() {
        const userInput = document.getElementById('userInput');
        const message = userInput.value.trim();

        if (!message) return;

        // Add user message to chat
        this.addMessageToChat(message, 'user');
        userInput.value = '';
        userInput.focus();

        // Show loading indicator
        this.showLoadingIndicator();

        // Get AI response
        this.getAIResponse(message).then((response) => {
            this.removeLoadingIndicator();
            this.addMessageToChat(response, 'bot');
        }).catch((error) => {
            this.removeLoadingIndicator();
            this.addMessageToChat('Sorry, I encountered an error. Please try again.', 'bot');
            console.error('Error:', error);
        });
    }

    async getAIResponse(userMessage) {
        // If API key is provided, use OpenAI API
        if (this.apiKey) {
            return await this.getOpenAIResponse(userMessage);
        } else {
            // Use local knowledge base
            return this.getLocalResponse(userMessage);
        }
    }

    async getOpenAIResponse(userMessage) {
        const systemPrompt = `You are a helpful AI assistant for a village community in India. You provide practical, actionable advice for common village problems related to:
- Education and school issues
- Health and medical concerns
- Water and sanitation
- Agriculture and farming
- Electricity and power supply
- Roads and infrastructure
- Government schemes and benefits
- Community and social issues

Provide clear, concise, and culturally sensitive responses. Always encourage reaching out to local authorities and government schemes when appropriate. Keep responses practical and actionable.`;

        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: [
                        { role: 'system', content: systemPrompt },
                        ...this.chatHistory.map(msg => ({
                            role: msg.type === 'user' ? 'user' : 'assistant',
                            content: msg.text
                        })),
                        { role: 'user', content: userMessage }
                    ],
                    max_tokens: 500,
                    temperature: 0.7
                })
            });

            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }

            const data = await response.json();
            return data.choices[0].message.content;
        } catch (error) {
            console.error('OpenAI API Error:', error);
            // Fall back to local response if API fails
            return this.getLocalResponse(userMessage);
        }
    }

    getLocalResponse(userMessage) {
        const messageLower = userMessage.toLowerCase();
        let matchedResponses = [];

        // Find all matching categories based on keywords
        for (const [category, data] of Object.entries(this.villageKnowledge)) {
            const matched = data.keywords.filter(keyword => messageLower.includes(keyword));
            if (matched.length > 0) {
                matchedResponses.push({
                    category: category,
                    responses: data.responses,
                    matchCount: matched.length
                });
            }
        }

        // If matches found, return response from best match
        if (matchedResponses.length > 0) {
            // Sort by match count (more keywords matched = higher priority)
            matchedResponses.sort((a, b) => b.matchCount - a.matchCount);
            const bestMatch = matchedResponses[0];
            const response = bestMatch.responses[Math.floor(Math.random() * bestMatch.responses.length)];
            return response;
        }

        // Default response if no category matches
        return `Thank you for reaching out! 🙏\n\nI specialize in helping with village-related issues. While I didn't immediately identify your specific problem, I can assist with:\n\n📚 Education - Schools, scholarships, skill development\n🏥 Health - Medical care, vaccination, disease prevention\n💧 Water & Sanitation - Supply, toilets, contamination\n🌾 Agriculture - Farming, crops, irrigation, insurance\n⚡ Electricity - Connections, bills, solar energy\n🛣️ Roads & Infrastructure - Construction, maintenance\n📱 Government Schemes - Benefits, subsidies, pensions\n🏘️ Community & Social - Disputes, women welfare, child care\n\nPlease describe your issue in more detail, mentioning:\n• What is the problem?\n• Which area does it relate to?\n• How long has it existed?\n• Who is affected?\n\nThis will help me provide more specific and practical solutions!`;
    }

    addMessageToChat(message, type) {
        const chatMessages = document.getElementById('chatMessages');
        
        // Add to history
        this.chatHistory.push({ type, text: message });
        localStorage.setItem('chat_history', JSON.stringify(this.chatHistory));

        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;

        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

        messageDiv.innerHTML = `
            <div class="message-content">
                ${this.formatMessage(message)}
            </div>
            <span class="message-time">${timeString}</span>
        `;

        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    formatMessage(text) {
        // Convert markdown-like formatting to HTML
        let formatted = text
            .replace(/\n/g, '<br>')
            .replace(/• /g, '• ');
        
        return formatted;
    }

    showLoadingIndicator() {
        const chatMessages = document.getElementById('chatMessages');
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'message bot-message';
        loadingDiv.id = 'loadingIndicator';
        loadingDiv.innerHTML = `
            <div class="loading">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;
        chatMessages.appendChild(loadingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    removeLoadingIndicator() {
        const loadingDiv = document.getElementById('loadingIndicator');
        if (loadingDiv) {
            loadingDiv.remove();
        }
    }

    openSettings() {
        const modal = document.getElementById('settingsModal');
        const apiKey = document.getElementById('apiKey');
        const apiModel = document.getElementById('apiModel');
        const darkMode = document.getElementById('darkMode');

        apiKey.value = this.apiKey;
        apiModel.value = this.model;
        darkMode.checked = document.body.classList.contains('dark-mode');

        modal.classList.add('show');
    }

    closeSettings() {
        const modal = document.getElementById('settingsModal');
        modal.classList.remove('show');
    }

    saveSettings() {
        const apiKey = document.getElementById('apiKey').value;
        const apiModel = document.getElementById('apiModel').value;

        this.apiKey = apiKey;
        this.model = apiModel;

        localStorage.setItem('openai_api_key', apiKey);
        localStorage.setItem('api_model', apiModel);

        this.closeSettings();
        alert('Settings saved successfully!');
    }

    clearChatHistory() {
        if (confirm('Are you sure you want to clear all chat history?')) {
            this.chatHistory = [];
            localStorage.removeItem('chat_history');

            // Reset chat display
            const chatMessages = document.getElementById('chatMessages');
            chatMessages.innerHTML = `
                <div class="message bot-message">
                    <div class="message-content">
                        <p>👋 Hello! I'm your Village Helper AI Assistant. How can I assist you today?</p>
                    </div>
                    <span class="message-time">Just now</span>
                </div>
            `;

            this.closeSettings();
        }
    }

    toggleDarkMode(enabled) {
        if (enabled) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('dark_mode', 'true');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('dark_mode', 'false');
        }
    }

    checkDarkMode() {
        const darkMode = localStorage.getItem('dark_mode') === 'true';
        if (darkMode) {
            document.body.classList.add('dark-mode');
            document.getElementById('darkMode').checked = true;
        }
    }

    toggleMinimize() {
        const wrapper = document.querySelector('.chatbot-wrapper');
        wrapper.style.transform = wrapper.style.transform === 'scale(0.1)' ? 'scale(1)' : 'scale(0.1)';
        wrapper.style.transformOrigin = 'top right';
    }

    loadChatHistory() {
        if (this.chatHistory.length === 0) return;

        const chatMessages = document.getElementById('chatMessages');
        chatMessages.innerHTML = '';

        this.chatHistory.forEach((msg) => {
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${msg.type}-message`;
            messageDiv.innerHTML = `
                <div class="message-content">
                    ${this.formatMessage(msg.text)}
                </div>
                <span class="message-time"></span>
            `;
            chatMessages.appendChild(messageDiv);
        });

        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// Initialize chatbot when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new VillageHelperChatbot();
});

// Close settings modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('settingsModal');
    if (e.target === modal) {
        modal.classList.remove('show');
    }
});
