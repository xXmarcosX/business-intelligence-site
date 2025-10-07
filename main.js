document.addEventListener('DOMContentLoaded', function () {

    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const activateLink = (id) => {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
                link.classList.add('active');
            }
        });
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                activateLink(entry.target.id);
            }
        });
    }, { rootMargin: '-30% 0px -70% 0px' });

    sections.forEach(section => {
        observer.observe(section);
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (mobileMenu.classList.contains('hidden') === false) {
                mobileMenu.classList.add('hidden');
            }
        });
    });


    const ferramentasCtx = document.getElementById('ferramentasChart').getContext('2d');
    new Chart(ferramentasCtx, {
        type: 'bar',
        data: {
            labels: ['Microsoft Power BI', 'Tableau', 'Qlik Sense', 'Google Looker Studio'],
            datasets: [{
                label: 'Popularidade (%)',
                data: [48, 25, 15, 12],
                backgroundColor: ['#6082B6', '#8A9A5B', '#A9A9A9', '#BDB76B'],
                borderColor: ['#4a6e9a', '#6e7b48', '#8c8c8c', '#a49f5a'],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return context.dataset.label + ': ' + context.raw + '%';
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    max: 55,
                    ticks: {
                        callback: function (value) {
                            return value + "%"
                        }
                    }
                }
            }
        }
    });

    const beneficiosCtx = document.getElementById('beneficiosChart').getContext('2d');
    new Chart(beneficiosCtx, {
        type: 'doughnut',
        data: {
            labels: ['Melhor Tomada de Decisão', 'Eficiência Operacional', 'Vantagem Competitiva', 'Conhecimento do Cliente', 'Identificação de Oportunidades'],
            datasets: [{
                label: 'Impacto',
                data: [35, 25, 20, 15, 5],
                backgroundColor: ['#6082B6', '#8A9A5B', '#A9A9A9', '#BDB76B', '#d3cfab'],
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                },
            }
        }
    });

    const skillsData = {
        analista: {
            title: 'Analista de BI',
            description: 'O Analista de BI é a ponte entre os dados e a tomada de decisão. Ele é responsável por traduzir as necessidades de negócio em requisitos técnicos, desenvolver relatórios, dashboards e realizar análises que gerem insights. Este profissional precisa ter um forte entendimento do negócio e habilidades analíticas para contar histórias com dados.',
            skills: {
                labels: ['Análise de Negócio', 'SQL', 'Ferramentas de BI', 'Comunicação', 'Modelagem de Dados', 'Estatística'],
                data: [9, 7, 8, 8, 6, 5]
            }
        },
        engenheiro: {
            title: 'Engenheiro de Dados',
            description: 'O Engenheiro de Dados constrói e mantém a infraestrutura que permite a análise de dados em larga escala. Ele é responsável por criar pipelines de ETL, gerenciar o Data Warehouse e garantir a qualidade e a disponibilidade dos dados. É um perfil mais técnico, focado na arquitetura e no fluxo de dados.',
            skills: {
                labels: ['Análise de Negócio', 'SQL', 'Ferramentas de BI', 'Comunicação', 'Modelagem de Dados', 'Estatística'],
                data: [4, 9, 6, 5, 8, 6]
            }
        },
        arquiteto: {
            title: 'Arquiteto de BI',
            description: 'O Arquiteto de BI tem uma visão holística e estratégica de toda a solução. Ele é responsável por desenhar a arquitetura geral do ambiente de BI, desde a integração das fontes de dados até a entrega da informação. Este profissional define os padrões, as tecnologias e as melhores práticas a serem seguidas pela equipe.',
            skills: {
                labels: ['Análise de Negócio', 'SQL', 'Ferramentas de BI', 'Comunicação', 'Modelagem de Dados', 'Estatística'],
                data: [7, 8, 7, 8, 10, 5]
            }
        },
        consultor: {
            title: 'Consultor de BI',
            description: 'O Consultor de BI atua de forma externa, ajudando diferentes empresas a implementar ou otimizar suas estratégias de Business Intelligence. Ele precisa ter uma ampla gama de habilidades, combinando conhecimento técnico, visão de negócio e excelentes capacidades de comunicação para entender os desafios do cliente e propor as melhores soluções.',
            skills: {
                labels: ['Análise de Negócio', 'SQL', 'Ferramentas de BI', 'Comunicação', 'Modelagem de Dados', 'Estatística'],
                data: [10, 7, 8, 10, 7, 6]
            }
        }
    };

    let skillsChart;
    const skillsCtx = document.getElementById('skillsChart').getContext('2d');
    const careerTabs = document.getElementById('career-tabs');
    const careerTextContainer = document.getElementById('career-text');

    function updateCareerContent(profile) {
        const data = skillsData[profile];

        careerTextContainer.innerHTML = `
            <h3 class="text-2xl font-bold text-gray-800 mb-4">${data.title}</h3>
            <p class="text-gray-600">${data.description}</p>
        `;

        if (skillsChart) {
            skillsChart.data.labels = data.skills.labels;
            skillsChart.data.datasets[0].data = data.skills.data;
            skillsChart.update();
        } else {
            skillsChart = new Chart(skillsCtx, {
                type: 'radar',
                data: {
                    labels: data.skills.labels,
                    datasets: [{
                        label: 'Nível de Habilidade',
                        data: data.skills.data,
                        fill: true,
                        backgroundColor: 'rgba(96, 130, 182, 0.2)',
                        borderColor: '#6082B6',
                        pointBackgroundColor: '#6082B6',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: '#6082B6'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    elements: {
                        line: {
                            borderWidth: 3
                        }
                    },
                    scales: {
                        r: {
                            angleLines: {
                                display: true
                            },
                            suggestedMin: 0,
                            suggestedMax: 10,
                            pointLabels: {
                                font: {
                                    size: 11
                                }
                            }
                        }
                    },
                    plugins: {
                        legend: {
                            display: false
                        }
                    }
                }
            });
        }
    }

    careerTabs.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            document.querySelectorAll('#career-tabs .tab').forEach(tab => tab.classList.remove('active'));
            e.target.classList.add('active');
            const profile = e.target.getAttribute('data-target');
            updateCareerContent(profile);
        }
    });

    updateCareerContent('analista');
});