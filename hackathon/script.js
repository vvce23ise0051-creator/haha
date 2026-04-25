// Store user data
let userData = {
    username: '',
    age: 0,
    trimester: 0,
    lastNotification: new Date()
};

// Login form handler
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        userData.username = document.getElementById('username').value;
        localStorage.setItem('userData', JSON.stringify(userData));
        window.location.href = 'profile.html';
    });
}

// Profile form handler
if (document.getElementById('profileForm')) {
    document.getElementById('profileForm').addEventListener('submit', (e) => {
        e.preventDefault();
        userData = JSON.parse(localStorage.getItem('userData') || '{}');
        userData.age = document.getElementById('age').value;
        userData.trimester = document.getElementById('trimester').value;
        localStorage.setItem('userData', JSON.stringify(userData));
        window.location.href = 'trimester-info.html';
    });
}

// Trimester information data
const trimesterInfo = {
    1: {
        developmentMilestones: {
            title: "Development Milestones",
            items: [
                { text: 'Neural tube formation (brain & spine)', img: 'https://placehold.co/300x200/png?text=Neural+Development' },
                { text: 'Heart begins beating', img: 'https://placehold.co/300x200/png?text=Heart+Development' },
                { text: 'Facial features form', img: 'https://placehold.co/300x200/png?text=Facial+Features' }
            ],
            description: "The first trimester is a period of incredible development. The neural tube forms and closes, developing into your baby's brain and spinal cord..."
        },
        symptoms: {
            title: "Common Symptoms",
            items: [
                { text: 'Morning sickness & nausea', img: 'https://placehold.co/300x200/png?text=Morning+Sickness' },
                { text: 'Fatigue & mood changes', img: 'https://placehold.co/300x200/png?text=Fatigue' },
                { text: 'Breast changes', img: 'https://placehold.co/300x200/png?text=Changes' }
            ],
            description: "Early pregnancy symptoms vary greatly among women..."
        },
        prenatalCare: {
            title: "Prenatal Care",
            items: [
                { text: 'First prenatal checkup', img: 'https://placehold.co/300x200/png?text=Checkup' },
                { text: 'Genetic screening', img: 'https://placehold.co/300x200/png?text=Screening' },
                { text: 'Nutrition planning', img: 'https://placehold.co/300x200/png?text=Nutrition' }
            ],
            description: "Early prenatal care is crucial for a healthy pregnancy..."
        },
        healthConcerns: {
            title: "Health Concerns",
            items: [
                { text: 'Miscarriage risk', img: 'https://placehold.co/300x200/png?text=Health+Risks' },
                { text: 'Ectopic pregnancy', img: 'https://placehold.co/300x200/png?text=Complications' },
                { text: 'Infections', img: 'https://placehold.co/300x200/png?text=Infections' }
            ],
            description: "The first trimester carries the highest risk of miscarriage..."
        },
        lifestyleAdjustments: {
            title: "Lifestyle Changes",
            items: [
                { text: 'Exercise modifications', img: 'https://placehold.co/300x200/png?text=Exercise' },
                { text: 'Diet changes', img: 'https://placehold.co/300x200/png?text=Diet' },
                { text: 'Sleep habits', img: 'https://placehold.co/300x200/png?text=Sleep' }
            ],
            description: "Adapt your lifestyle to support a healthy pregnancy..."
        }
    },
    2: {
        developmentMilestones: {
            title: "Development Milestones",
            items: [
                { text: 'Baby starts moving (quickening)', img: 'https://placehold.co/300x200/png?text=Baby+Movement' },
                { text: 'Eyes begin to open', img: 'https://placehold.co/300x200/png?text=Eyes+Open' },
                { text: 'Baby develops a sense of hearing', img: 'https://placehold.co/300x200/png?text=Hearing' }
            ],
            description: "In the second trimester, you may begin to feel your baby move, known as quickening. The baby's eyes develop and may start to open, and they can hear external sounds."
        },
        symptoms: {
            title: "Common Symptoms",
            items: [
                { text: 'Growing belly & stretch marks', img: 'https://placehold.co/300x200/png?text=Belly+Growth' },
                { text: 'Back pain', img: 'https://placehold.co/300x200/png?text=Back+Pain' },
                { text: 'Leg cramps', img: 'https://placehold.co/300x200/png?text=Leg+Cramps' }
            ],
            description: "As your belly grows, you may experience stretch marks and back pain. Leg cramps can also become more common during this trimester."
        },
        prenatalCare: {
            title: "Prenatal Care",
            items: [
                { text: 'Anatomy scan ultrasound', img: 'https://placehold.co/300x200/png?text=Anatomy+Scan' },
                { text: 'Gestational diabetes screening', img: 'https://placehold.co/300x200/png?text=Diabetes+Screening' },
                { text: 'Ongoing nutritional advice', img: 'https://placehold.co/300x200/png?text=Nutritional+Advice' }
            ],
            description: "During the second trimester, you'll typically have an anatomy scan ultrasound to check your baby’s growth and development, along with gestational diabetes screening."
        },
        healthConcerns: {
            title: "Health Concerns",
            items: [
                { text: 'Gestational diabetes', img: 'https://placehold.co/300x200/png?text=Gestational+Diabetes' },
                { text: 'Preterm labor', img: 'https://placehold.co/300x200/png?text=Preterm+Labor' },
                { text: 'High blood pressure', img: 'https://placehold.co/300x200/png?text=High+Blood+Pressure' }
            ],
            description: "Keep an eye out for signs of gestational diabetes and high blood pressure. Regular checkups are essential to monitor these risks."
        },
        lifestyleAdjustments: {
            title: "Lifestyle Changes",
            items: [
                { text: 'Increase calcium intake', img: 'https://placehold.co/300x200/png?text=Calcium' },
                { text: 'Stay active with low-impact exercises', img: 'https://placehold.co/300x200/png?text=Low-Impact+Exercise' },
                { text: 'Prepare for baby (shopping & nursery)', img: 'https://placehold.co/300x200/png?text=Prepare+for+Baby' }
            ],
            description: "Focus on nutrition by increasing calcium and protein intake. Staying active with gentle exercises can help manage discomfort, and this is a good time to start preparing for your baby’s arrival."
        }
    },
    3: {
        developmentMilestones: {
            title: "Development Milestones",
            items: [
                { text: 'Baby’s lungs mature', img: 'https://placehold.co/300x200/png?text=Lung+Development' },
                { text: 'Baby gains weight rapidly', img: 'https://placehold.co/300x200/png?text=Weight+Gain' },
                { text: 'Brain development accelerates', img: 'https://placehold.co/300x200/png?text=Brain+Development' }
            ],
            description: "During the third trimester, your baby's lungs mature, and they gain weight rapidly in preparation for birth. Brain development accelerates as they prepare for life outside the womb."
        },
        symptoms: {
            title: "Common Symptoms",
            items: [
                { text: 'Frequent urination', img: 'https://placehold.co/300x200/png?text=Frequent+Urination' },
                { text: 'Swelling in feet and ankles', img: 'https://placehold.co/300x200/png?text=Swelling' },
                { text: 'Braxton Hicks contractions', img: 'https://placehold.co/300x200/png?text=Contractions' }
            ],
            description: "As the baby grows, you may experience increased frequency of urination, swelling in the lower extremities, and Braxton Hicks contractions as your body prepares for labor."
        },
        prenatalCare: {
            title: "Prenatal Care",
            items: [
                { text: 'Group B strep screening', img: 'https://placehold.co/300x200/png?text=Strep+Screening' },
                { text: 'Final ultrasounds', img: 'https://placehold.co/300x200/png?text=Final+Ultrasound' },
                { text: 'Birth plan discussion', img: 'https://placehold.co/300x200/png?text=Birth+Plan' }
            ],
            description: "In the third trimester, you'll typically undergo a Group B strep screening and may have final ultrasounds to assess the baby's position and health. Discussing your birth plan is essential."
        },
        healthConcerns: {
            title: "Health Concerns",
            items: [
                { text: 'Preterm labor risks', img: 'https://placehold.co/300x200/png?text=Preterm+Labor+Risks' },
                { text: 'Preeclampsia', img: 'https://placehold.co/300x200/png?text=Preeclampsia' },
                { text: 'Fetal distress', img: 'https://placehold.co/300x200/png?text=Fetal+Distress' }
            ],
            description: "Be aware of signs of preterm labor and discuss any symptoms of preeclampsia with your healthcare provider. Monitoring fetal health is crucial during this stage."
        },
        lifestyleAdjustments: {
            title: "Lifestyle Changes",
            items: [
                { text: 'Pack your hospital bag', img: 'https://placehold.co/300x200/png?text=Hospital+Bag' },
                { text: 'Practice relaxation techniques', img: 'https://placehold.co/300x200/png?text=Relaxation' },
                { text: 'Attend childbirth classes', img: 'https://placehold.co/300x200/png?text=Childbirth+Classes' }
            ],
            description: "Prepare for labor by packing your hospital bag and practicing relaxation techniques. Consider attending childbirth classes to get ready for delivery."
        }
    }
};

// Display trimester information
if (document.getElementById('trimesterContent')) {
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const trimester = userData.trimester;
    const info = trimesterInfo[trimester];
    
    if (info) {
        const content = `
            <div class="info-grid">
                ${Object.entries(info).map(([key, section]) => `
                    <div class="info-card" onclick="showModal(\`${section.title}\`, \`${section.description}\`)">
                        <h3>${section.title}</h3>
                        <div class="card-content">
                            ${section.items.map(item => `
                                <div class="info-item">
                                    <img src="${item.img}" alt="${item.text}">
                                    <p>${item.text}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
            <div id="infoModal" class="modal">
                <div class="modal-content">
                    <span class="close-button" onclick="closeModal()">&times;</span>
                    <h2 id="modalTitle"></h2>
                    <p id="modalDescription"></p>
                </div>
            </div>
            <div class="notification">
                <p>Weekly Reminder: Remember to schedule your next checkup!</p>
            </div>
        `;
        document.getElementById('trimesterContent').innerHTML = content;

        // Modal functionality
        window.showModal = function(title, description) {
            const modal = document.getElementById('infoModal');
            document.getElementById('modalTitle').textContent = title;
            document.getElementById('modalDescription').textContent = description;
            modal.style.display = 'block';
        };

        window.closeModal = function() {
            document.getElementById('infoModal').style.display = 'none';
        };

        window.onclick = function(event) {
            const modal = document.getElementById('infoModal');
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        };
    }
}

// Weekly notification check
setInterval(() => {
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const lastNotification = new Date(userData.lastNotification);
    const now = new Date();
    
    if (now - lastNotification >= 7 * 24 * 60 * 60 * 1000) {
        alert('Weekly Reminder: Time for your pregnancy checkup!');
        userData.lastNotification = now;
        localStorage.setItem('userData', JSON.stringify(userData));
    }
}, 3600000);
