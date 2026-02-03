// Response tracking functionality
const RESPONSE_TRACKER = {
    responses: [],
    
    // Track user interactions
    trackResponse: function(questionId, response, value = null) {
        const timestamp = new Date().toISOString();
        const responseData = {
            questionId,
            response,
            value,
            timestamp
        };
        
        this.responses.push(responseData);
        this.saveToLocalStorage();
        this.sendToServer(responseData);
        
        console.log('Response tracked:', responseData);
    },
    
    // Save to localStorage for persistence
    saveToLocalStorage: function() {
        try {
            localStorage.setItem('valentine_responses', JSON.stringify(this.responses));
        } catch (e) {
            console.error('Failed to save to localStorage:', e);
        }
    },
    
    // Load from localStorage
    loadFromLocalStorage: function() {
        try {
            const saved = localStorage.getItem('valentine_responses');
            if (saved) {
                this.responses = JSON.parse(saved);
            }
        } catch (e) {
            console.error('Failed to load from localStorage:', e);
        }
    },
    
    // Send to server (you'll need to set up a backend endpoint)
    sendToServer: async function(responseData) {
        try {
            // Option 1: Use a free service like FormSubmit or FormSpree
            const formspreeEndpoint = 'YOUR_FORMSPREE_ENDPOINT_HERE'; // Replace with your endpoint
            
            // Option 2: Use Google Forms (requires setup)
            // const googleFormUrl = 'YOUR_GOOGLE_FORM_URL_HERE';
            
            // For now, we'll just log it
            console.log('Would send to server:', responseData);
            
            // Uncomment when you have an endpoint:
            // const response = await fetch(formspreeEndpoint, {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json'
            //     },
            //     body: JSON.stringify(responseData)
            // });
            
        } catch (e) {
            console.error('Failed to send to server:', e);
        }
    },
    
    // Get all responses
    getAllResponses: function() {
        return this.responses;
    },
    
    // Export responses as JSON
    exportResponses: function() {
        const dataStr = JSON.stringify(this.responses, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `valentine_responses_${new Date().toISOString()}.json`;
        link.click();
    }
};

// Initialize on page load
RESPONSE_TRACKER.loadFromLocalStorage();

// Make it available globally
window.RESPONSE_TRACKER = RESPONSE_TRACKER;
