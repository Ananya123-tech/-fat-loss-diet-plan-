document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('diet-form');
    const formSection = document.getElementById('form-section');
    const loadingSection = document.getElementById('loading-section');
    const resultSection = document.getElementById('result-section');
    const resetBtn = document.getElementById('reset-btn');

    // Diet Databases
    const vegDiet = [
        { day: 'Day 1', breakfast: 'Idli (3) with Sambar and Coconut Chutney', lunch: '1 cup Matta Rice, Parippu Curry, Cabbage Thoran, Moru (Buttermilk)', dinner: '2 Wheat Dosa with Tomato Curry / Chutney' },
        { day: 'Day 2', breakfast: 'Puttu (1 piece) with Kadala (Black Chickpea) Curry', lunch: '2 Chappathi with Mixed Veg Kurma and a side of Cucumber Salad', dinner: 'Oats Kanji with side of steamed green gram (Cherupayar)' },
        { day: 'Day 3', breakfast: 'Appam (2) with Kerala Vegetable Stew', lunch: '1 cup Matta Rice, Sambar, Beans Thoran, Pappadam (roasted)', dinner: 'Broken Wheat Upma packed with vegetables (carrot, beans)' },
        { day: 'Day 4', breakfast: 'Ragi Puttu (1) with Banana and little grated coconut', lunch: '1 cup Rice, Rasam, Beetroot Pachadi, Aviyal (mixed veggies)', dinner: '2 Rice Roti (Pathiri) with Mushroom/Green Peas Curry' },
        { day: 'Day 5', breakfast: 'Oats Idli (3) with Onion Chutney', lunch: 'Brown/Matta Rice with Kerala style Dal (Parippu) and Kovakkai Mezhukkupuratti', dinner: '2 Chappathi with Soya Chunk Roast' },
        { day: 'Day 6', breakfast: '2 Plain Dosa with Sambar', lunch: '1 cup Matta Rice, Moru Curry, Vendakka (Okra) Thoran, Fresh Salad', dinner: 'Kanji (Rice Gruel) with Payar (Green Gram) and Chammanthi' },
        { day: 'Day 7', breakfast: 'Wheat Puttu with Green Peas Curry', lunch: '2 Chappathi with Paneer Mappas or Veg Kurma', dinner: 'Large bowl of Tropical Veg Salad with a bowl of light Lentil Soup' }
    ];

    const nonVegDiet = [
        { day: 'Day 1', breakfast: 'Appam (2) with Egg Roast (2 eggs)', lunch: '1 cup Matta Rice, Kerala Fish Curry, Cabbage Thoran', dinner: '2 Wheat Dosa with light Chicken Curry (less oil)' },
        { day: 'Day 2', breakfast: 'Puttu (1 piece) with Kadala Curry and 1 boiled egg white', lunch: '2 Chappathi with Chicken Stew (Kerala style) and Fresh Salad', dinner: 'Pan-grilled Fish slice with sautéed vegetables' },
        { day: 'Day 3', breakfast: 'Idli (3) with Sambar and 1 Boiled Egg', lunch: '1 cup Matta Rice, Prawns Roast (dry, less oil), Moru Curry, Beans Thoran', dinner: 'Oats Kanji with side of shredded chicken & veggies' },
        { day: 'Day 4', breakfast: '2 Plain Dosa with Nadan Egg Curry', lunch: '1 cup Rice, Fish Peera (with shredded coconut), Rasam, Salad', dinner: '2 Chappathi with Kerala Chicken Roast (dry prep)' },
        { day: 'Day 5', breakfast: 'Ragi Puttu with 2 Boiled Eggs', lunch: 'Matta Rice, Nadan Beef/Chicken Curry (lean cuts), Ash Gourd Thoran', dinner: 'Broken Wheat Upma with side of scrambled eggs' },
        { day: 'Day 6', breakfast: 'Appam (2) with Chicken Stew', lunch: '1 cup Matta Rice, Mathi (Sardine) Curry, Aviyal', dinner: 'Grilled Chicken Breast salad with light yogurt dressing' },
        { day: 'Day 7', breakfast: 'Wheat Dosa (2) with Fish Curry (leftover) or Sambar', lunch: '2 Chappathi with Egg Roast (2 eggs) and Cucumber Salad', dinner: 'Kanji (Rice Gruel) with Payar and half-crushed dry fish' }
    ];

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Fetch values
        const age = parseInt(document.getElementById('age').value);
        const gender = document.getElementById('gender').value;
        const weight = parseFloat(document.getElementById('weight').value);
        const height = parseFloat(document.getElementById('height').value);
        const activityMultiplier = parseFloat(document.getElementById('activity').value);
        const preference = document.getElementById('preference').value;
        const deficit = parseInt(document.getElementById('speed').value);

        // Calculations
        // 1. BMR (Mifflin-St Jeor Equation)
        let bmr = (10 * weight) + (6.25 * height) - (5 * age);
        if (gender === 'male') {
            bmr += 5;
        } else {
            bmr -= 161;
        }

        // 2. TDEE
        let tdee = bmr * activityMultiplier;

        // 3. Target Calories for Fat Loss
        let targetCalories = Math.round(tdee - deficit);

        // Safety floor for calories
        const minCalories = gender === 'male' ? 1500 : 1200;
        if (targetCalories < minCalories) {
            targetCalories = minCalories;
        }

        // 4. Water Intake (Rule of thumb: 0.035 L per kg of body weight)
        let waterLiters = (weight * 0.035).toFixed(1);

        // Transition UI
        formSection.classList.add('hidden');
        loadingSection.classList.remove('hidden');

        // Simulate calculation/fetching time for better UX
        setTimeout(() => {
            generatePlanUI(targetCalories, waterLiters, preference);
            loadingSection.classList.add('hidden');
            resultSection.classList.remove('hidden');
        }, 1500);
    });

    function generatePlanUI(calories, water, preference) {
        // Set stats
        document.getElementById('result-calories').textContent = `${calories} kcal`;
        document.getElementById('result-water').textContent = `${water} L`;

        // Select correct diet
        const dietPlan = preference === 'veg' ? vegDiet : nonVegDiet;

        // Render accordion
        const scheduleContainer = document.getElementById('diet-schedule');
        scheduleContainer.innerHTML = '';

        dietPlan.forEach((dayPlan, index) => {
            const isFirst = index === 0;
            const card = document.createElement('div');
            card.className = `day-card ${isFirst ? 'active' : ''}`;

            card.innerHTML = `
                <div class="day-header" onclick="toggleAccordion(this)">
                    <h3>${dayPlan.day}</h3>
                    <svg class="day-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </div>
                <div class="day-content">
                    <div class="meal">
                        <div class="meal-time">Breakfast</div>
                        <div class="meal-desc">${dayPlan.breakfast}</div>
                    </div>
                    <div class="meal">
                        <div class="meal-time">Lunch</div>
                        <div class="meal-desc">${dayPlan.lunch}</div>
                    </div>
                    <div class="meal">
                        <div class="meal-time">Dinner</div>
                        <div class="meal-desc">${dayPlan.dinner}</div>
                    </div>
                </div>
            `;
            scheduleContainer.appendChild(card);
        });
    }

    // Expose toggle function globally
    window.toggleAccordion = function (element) {
        const card = element.parentElement;

        // Close others
        const allCards = document.querySelectorAll('.day-card');
        allCards.forEach(c => {
            if (c !== card) c.classList.remove('active');
        });

        // Toggle current
        card.classList.toggle('active');
    };

    resetBtn.addEventListener('click', () => {
        resultSection.classList.add('hidden');
        formSection.classList.remove('hidden');
        // Let form keep previous values for easy adjustment
    });
});
