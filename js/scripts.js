document.addEventListener('DOMContentLoaded', function() {
    // Gráfico de emprendimiento femenino
    const femaleCtx = document.getElementById('femaleEntrepreneurshipChart').getContext('2d');
    new Chart(femaleCtx, {
        type: 'bar',
        data: {
            labels: ['Costa Rica', 'Chile', 'Colombia', 'México', 'Perú', 'Brasil', 'Argentina'],
            datasets: [{
                label: 'Porcentaje de mujeres emprendedoras',
                data: [26.3, 24.8, 21.7, 19.5, 18.2, 17.9, 15.6],
                backgroundColor: [
                    'rgba(153, 213, 152, 0.7)',
                    'rgba(153, 213, 152, 0.7)',
                    'rgba(75, 134, 112, 0.7)',
                    'rgba(153, 213, 152, 0.7)',
                    'rgba(153, 213, 152, 0.7)',
                    'rgba(153, 213, 152, 0.7)',
                    'rgba(153, 213, 152, 0.7)'
                ],
                borderColor: [
                    'rgba(153, 213, 125, 1)',
                    'rgba(153, 213, 125, 1)',
                    'rgba(75, 134, 112, 0.7)',
                    'rgba(153, 213, 125, 1)',
                    'rgba(153, 213, 125, 1)',
                    'rgba(153, 213, 125, 1)',
                    'rgba(153, 213, 125, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.parsed.y}% de emprendimientos liderados por mujeres`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Porcentaje de mujeres emprendedoras'
                    },
                    max: 30
                }
            }
        }
    });
    
    // Gráfico de tipos de emprendimiento
    const typesCtx = document.getElementById('entrepreneurshipTypesChart').getContext('2d');
    new Chart(typesCtx, {
        type: 'pie',
        data: {
            labels: ['Comercio', 'Servicios', 'Tecnología', 'Social'],
            datasets: [{
                data: [35, 28, 22, 15],
                backgroundColor: [
                    'rgba(244, 197, 66, 0.7)',
                    'rgba(246, 114, 128, 0.7)',
                    'rgba(153, 213, 152, 0.7)',
                    'rgba(75, 134, 112, 0.7)'
                ],
                borderColor: [
                    'rgba(244, 197, 66, 1)',
                    'rgba(246, 114, 128, 1)',
                    'rgba(153, 213, 152, 1)',
                    'rgba(75, 134, 112, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${context.parsed}%`;
                        }
                    }
                }
            }
        }
    });
    
    // Gráfico de tendencia de innovación
    const trendCtx = document.getElementById('innovationTrendChart').getContext('2d');
    new Chart(trendCtx, {
        type: 'line',
        data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
            datasets: [{
                label: 'Índice Global de Innovación',
                data: [40, 42, 45, 48, 50, 52, 55, 58, 62, 65],
                borderColor: 'rgba(38, 137, 33, 1)',
                backgroundColor: 'rgba(137, 244, 111, 0.1)',
                tension: 0.3,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Índice: ${context.parsed.y}`;
                        }
                    }
                }
            }
        }
    });
    
    // Gráfico de comparación
    const compCtx = document.getElementById('comparisonChart').getContext('2d');
    new Chart(compCtx, {
        type: 'line',
        data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
            datasets: [
                {
                    label: 'Emprendimiento',
                    data: [35, 38, 42, 45, 48, 52, 55, 60, 65, 70],
                    borderColor: 'rgba(153, 213, 152, 1)',
                    backgroundColor: 'rgba(153, 213, 152, 0.1)',
                    fill: true,
                    tension: 0.3
                },
                {
                    label: 'Innovación',
                    data: [30, 32, 35, 38, 42, 45, 50, 54, 58, 62],
                    borderColor: 'rgba(246, 114, 128, 1)',
                    backgroundColor: 'rgba(246, 114, 128, 0.1)',
                    fill: true,
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true
        }
    });
    
    // Actualizar valor de inversión
    const investmentInput = document.getElementById('investment');
    const investmentValue = document.getElementById('investment-value');
    
    investmentInput.addEventListener('input', function() {
        const value = parseInt(this.value);
        investmentValue.textContent = '$' + (value / 1000000).toFixed(1) + 'M';
    });
    
    // Manejar test de emprendimiento
    const calculateBtn = document.getElementById('calculate-test');
    const testStep1 = document.getElementById('test-step-1');
    const testResult = document.getElementById('test-result');
    const resultScore = document.getElementById('result-score');
    const resultProgress = document.getElementById('result-progress');
    const resultText = document.getElementById('result-text');
    const resultDesc = document.getElementById('result-description');
    const retakeBtn = document.getElementById('retake-test');
    
    calculateBtn.addEventListener('click', function() {
        // Simular cálculo basado en respuestas
        const score = Math.floor(Math.random() * 41) + 60; // Entre 60 y 100
        
        resultScore.textContent = score + '%';
        resultProgress.style.width = score + '%';
        resultProgress.setAttribute('aria-valuenow', score);
        
        if (score >= 85) {
            resultText.textContent = "¡Eres un emprendedor nato!";
            resultDesc.textContent = "Tienes todas las características para tener éxito en tu emprendimiento. Eres innovador, persistente y no temes a los riesgos. Sigue adelante con tus ideas y busca oportunidades para escalar tu negocio.";
        } else if (score >= 70) {
            resultText.textContent = "¡Tienes gran potencial emprendedor!";
            resultDesc.textContent = "Posees muchas de las cualidades necesarias para emprender. Trabaja en desarrollar tu tolerancia al riesgo y en la planificación estratégica. Busca mentores que puedan guiarte en tu camino.";
        } else if (score >= 50) {
            resultText.textContent = "Tienes capacidad emprendedora";
            resultDesc.textContent = "Tienes la base para emprender, pero necesitas fortalecer algunas habilidades. Considera capacitarte en gestión empresarial y trabaja en tu red de contactos. El emprendimiento es un camino que se aprende caminando.";
        } else {
            resultText.textContent = "Tienes potencial, pero necesitas desarrollo";
            resultDesc.textContent = "El emprendimiento requiere desarrollar ciertas habilidades que puedes aprender. Considera comenzar con un proyecto pequeño, busca capacitación y no temas a los fracasos, son parte del aprendizaje.";
        }
        
        testStep1.style.display = 'none';
        testResult.style.display = 'block';
    });
    
    retakeBtn.addEventListener('click', function() {
        testResult.style.display = 'none';
        testStep1.style.display = 'block';
        
        // Resetear selecciones
        const radios = document.querySelectorAll('input[type="radio"]');
        radios.forEach(radio => radio.checked = false);
    });
    
    // Manejar formulario de estimación
    const calculateFormBtn = document.getElementById('calculate-btn');
    const estimationResult = document.getElementById('estimation-result');
    const resultType = document.getElementById('result-type');
    const resultMarket = document.getElementById('result-market');
    const resultInvestment = document.getElementById('result-investment');
    const resultTeam = document.getElementById('result-team');
    const successRate = document.getElementById('success-rate');
    const successBar = document.getElementById('success-bar');
    
    calculateFormBtn.addEventListener('click', function() {
        const businessType = document.getElementById('business-type');
        const investment = document.getElementById('investment');
        const teamSize = document.getElementById('team-size');
        const market = document.querySelector('input[name="market"]:checked');
        
        if (!market) {
            alert('Por favor selecciona un mercado objetivo');
            return;
        }
        
        resultType.textContent = businessType.options[businessType.selectedIndex].text;
        resultMarket.textContent = market.nextElementSibling.textContent;
        resultInvestment.textContent = '$' + (parseInt(investment.value) / 1000000).toFixed(1) + 'M';
        resultTeam.textContent = teamSize.value;
        
        // Calcular probabilidad de éxito (simulado)
        let success = 60;
        
        if (businessType.value === 'tecnologia') success += 10;
        if (parseInt(investment.value) > 30000000) success += 5;
        if (market.id === 'national' || market.id === 'international') success += 10;
        if (parseInt(teamSize.value) >= 3) success += 5;
        
        success = Math.min(success, 95);
        
        successRate.textContent = success + '%';
        successBar.style.width = success + '%';
        successBar.setAttribute('aria-valuenow', success);
        
        estimationResult.style.display = 'block';
    });
});