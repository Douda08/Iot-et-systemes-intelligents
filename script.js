// StudyBot - Assistant Étudiant
class StudyBot {
    constructor() {
        this.messagesContainer = document.getElementById('chatMessages');
        this.userInput = document.getElementById('userInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.typingIndicator = document.getElementById('typingIndicator');
        this.charCount = document.querySelector('.char-count');
        
        this.isTyping = false;
        
        this.init();
    }
    
    init() {
        // Vérifier que tous les éléments existent
        if (!this.messagesContainer || !this.userInput || !this.sendBtn) {
            console.error('Erreur: Éléments DOM manquants');
            return;
        }
        
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        if (this.userInput) {
            this.userInput.addEventListener('input', () => this.updateCharCount());
        }
        
        if (this.resetBtn) {
            this.resetBtn.addEventListener('click', () => this.resetChat());
        }
        
        this.updateCharCount();
        if (this.userInput) {
            this.userInput.focus();
        }
    }
    
    updateCharCount() {
        if (!this.userInput || !this.charCount) return;
        
        const length = this.userInput.value.length;
        this.charCount.textContent = length + '/500';
        
        if (this.charCount) {
            if (length > 450) {
                this.charCount.style.color = '#f59e0b';
            } else if (length > 480) {
                this.charCount.style.color = '#ef4444';
            } else {
                this.charCount.style.color = '#6c757d';
            }
        }
    }
    
    async sendMessage() {
        if (!this.userInput) return;
        
        const message = this.userInput.value.trim();
        if (!message || this.isTyping) return;
        
        this.userInput.value = '';
        this.updateCharCount();
        this.addMessage(message, 'user');
        
        this.showTypingIndicator();
        this.isTyping = true;
        
        // Désactiver l'envoi pendant la réponse
        if (this.sendBtn) {
            this.sendBtn.disabled = true;
        }
        
        setTimeout(() => {
            const response = this.generateResponse(message);
            this.hideTypingIndicator();
            this.addMessage(response, 'bot');
            this.isTyping = false;
            this.scrollToBottom();
            
            if (this.sendBtn) {
                this.sendBtn.disabled = false;
            }
        }, 800);
        
        this.scrollToBottom();
    }
    
    generateResponse(userMessage) {
        const msg = userMessage.toLowerCase();
        
        // Réponses basées sur les mots-clés
        const responses = {
            'bonjour|salut|coucou|hey': [
                'Salut ! 👋 Comment vas-tu ? Je suis là pour t\'aider dans tes études !',
                'Hey ! 😊 En quoi puis-je t\'aider aujourd\'hui ?',
                'Bonjour ! 🌟 Prêt à travailler ?'
            ],
            
            'comment ça va|ça va': [
                'Super ! Je suis prêt à t\'aider ! Et toi, comment se passent tes études ?',
                'Je vais bien, merci ! 😊 Qu\'est-ce que tu étudies en ce moment ?'
            ],
            
            'révision|réviser|apprendre': [
                'Pour bien réviser, je te conseille :\n• Faire des fiches de révision\n• Utiliser la technique Pomodoro (25 min travail, 5 min pause)\n• Revoir tes cours régulièrement\n• Faire des exercices pratiques\nBesoin de plus de détails ?'
],
            
            'examen|partiel|contrôle': [
                'Pour réussir tes examens :\n📚 Commence à réviser 2 semaines avant\n📝 Fais des annales\n⏰ Dors suffisamment la veille\n🍎 Mange équilibré le jour J\nVeux-tu un planning de révision personnalisé ?'
            ],
            
            'temps|organisation|planning': [
                'Pour mieux t\'organiser :\n✅ Établis une to-do list quotidienne\n⏰ Utilise un agenda ou une app\n🎯 Fixe-toi des objectifs réalisables\n🧘‍♂️ N\'oublie pas les pauses !\nJe peux t\'aider à créer un planning ?'
            ],
            
            'motivation|découragé|fatigué': [
                'Je comprends, les études peuvent être difficiles 💪\nRappelle-toi :\n• Chaque petit pas compte\n• Fais une pause et respire\n• Visualise tes objectifs\n• Tu es capable de grandes choses ! 🌟\nBesoin d\'en parler ?'
            ],
            
            'mémoire|oublie|retenir': [
                'Pour améliorer ta mémoire :\n🧠 Révise de façon espacée\n📝 Utilise des moyens mnémotechniques\n🔄 Reformule avec tes mots\n💤 Dors bien (le cerveau consolide la mémoire pendant le sommeil)'
            ],
            
            'stress|stressé|anxieux': [
                'Le stress est normal ! Quelques conseils :\n🧘‍♀️ Respire profondément (5 sec inspire, 5 sec expire)\n🚶‍♀️ Fais une courte marche\n🎵 Écoute de la musique calme\n📝 Note tes inquiétudes sur papier\nJe suis là pour toi !'
            ],
            
            'merci|thanks|sympa': [
                'Avec plaisir ! 😊 N\'hésite pas si tu as d\'autres questions. Bon courage dans tes études !',
                'De rien ! C\'est toujours un plaisir d\'aider un étudiant motivé ! 💪'
            ],
            
            'aide|help|peux-tu|pourrais-tu': [
                'Bien sûr ! Je peux t\'aider avec :\n• L\'organisation des révisions\n• Des conseils pour les examens\n• La gestion du stress\n• Des méthodes de travail\nDe quoi as-tu besoin ?'
            ]
        };
        
        // Vérifier les mots-clés
        for (const pattern in responses) {
            const regex = new RegExp(pattern, 'i');
            if (regex.test(msg)) {
                const replies = responses[pattern];
                if (replies && replies.length > 0) {
                    return replies[Math.floor(Math.random() * replies.length)];
                }
            }
        }
        
        // Réponses par défaut
        const defaultResponses = [
            'Intéressant ! 😊 Peux-tu me donner plus de détails pour que je puisse mieux t\'aider ?',
            'Je vois. Est-ce que tu veux des conseils pour mieux étudier ce sujet ?',
            'D\'accord ! En quoi puis-je t\'aider précisément avec ça ?',
            'Je comprends. Veux-tu que je te donne des astuces pour progresser ?'
        ];
        
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }
    
    addMessage(content, sender) {
        if (!this.messagesContainer) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message ' + sender + '-message';
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        if (sender === 'bot') {
            avatar.innerHTML = '<i class="fas fa-robot"></i>';
        } else {
            avatar.innerHTML = '<i class="fas fa-user-graduate"></i>';
        }
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        // Gérer le formatage du texte
        const paragraphs = content.split('\n');
        for (let i = 0; i < paragraphs.length; i++) {
            const paragraph = paragraphs[i];
        if (paragraph.trim()) {
                const p = document.createElement('p');
                p.innerHTML = this.formatText(paragraph);
                messageContent.appendChild(p);
            }
        }
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(messageContent);
        
        this.messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    formatText(text) {
        // Formater le texte avec des émoticônes et des styles basiques
        let formattedText = text;
        formattedText = formattedText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        formattedText = formattedText.replace(/\*(.*?)\*/g, '<em>$1</em>');
        
        // Ajouter des émoticônes basées sur le contexte
        const emojiMap = {
            'revision': '📚',
            'examen': '📝',
            'temps': '⏰',
            'motivation': '💪',
            'memoire': '🧠',
            'stress': '😌',
            'organisation': '📋'
        };
        
        for (const word in emojiMap) {
            const regex = new RegExp('\\b' + word + '\\b', 'gi');
            formattedText = formattedText.replace(regex, emojiMap[word] + ' ' + word);
        }
        
        return formattedText;
    }
    
    showTypingIndicator() {
        if (this.typingIndicator) {
            this.typingIndicator.classList.add('active');
            this.scrollToBottom();
        }
    }
    
    hideTypingIndicator() {
        if (this.typingIndicator) {
            this.typingIndicator.classList.remove('active');
        }
    }
    
    scrollToBottom() {
        if (this.messagesContainer) {
            this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
        }
    }
    
    resetChat() {
        if (!this.messagesContainer) return;
        
        const confirmReset = confirm('Veux-tu vraiment effacer la conversation ?');
        if (confirmReset) {
            this.messagesContainer.innerHTML = '';
            
            const welcomeMessage = document.createElement('div');
            welcomeMessage.className = 'message bot-message';
            welcomeMessage.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <p>Salut ! 👋 Je suis StudyBot, ton assistant étudiant. Je peux t'aider avec :</p>
                    <ul class="quick-actions">
                        <li>📚 Organisation des révisions</li>
                        <li>✏️ Conseils pour les examens</li>
                        <li>⏰ Gestion du temps</li>
                        <li>💡 Motivation et astuces</li>
                    </ul>
                    <p>Comment puis-je t'aider aujourd'hui ?</p>
                </div>
           ` ;
            
            this.messagesContainer.appendChild(welcomeMessage);
            this.scrollToBottom();
        }
    }
}

// Initialiser le chatbot quand la page est chargée
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        new StudyBot();
    });
} else {
    new StudyBot();
}