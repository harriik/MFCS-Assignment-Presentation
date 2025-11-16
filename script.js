// MCQ Data Structure
const mcqData = {
    setTheory: [
        {
            question: "Which of the following is NOT a law of set theory?",
            options: ["Commutative Law", "Associative Law", "Distributive Law", "Exponential Law"],
            correct: 3
        },
        {
            question: "What is a partition of a set?",
            options: [
                "A subset of the set",
                "A collection of non-empty disjoint subsets whose union is the original set",
                "The power set of the set",
                "The complement of the set"
            ],
            correct: 1
        },
        {
            question: "The Principle of Inclusion and Exclusion is used to:",
            options: [
                "Count elements in the union of sets",
                "Count elements in the intersection of sets",
                "Find the complement of a set",
                "Determine if a set is empty"
            ],
            correct: 0
        },
        {
            question: "If A = {1, 2, 3} and B = {3, 4, 5}, what is A ∩ B?",
            options: ["{1, 2, 3, 4, 5}", "{3}", "{1, 2}", "{4, 5}"],
            correct: 1
        },
        {
            question: "What is the minimum number of sets required to form a partition?",
            options: ["0", "1", "2", "3"],
            correct: 1
        },
        {
            question: "If |A| = 10, |B| = 15, and |A ∩ B| = 5, what is |A ∪ B| using inclusion-exclusion?",
            options: ["20", "25", "30", "15"],
            correct: 0
        }
    ],
    relations: [
        {
            question: "Which property does a relation R have if (a, a) ∈ R for all a in the set?",
            options: ["Symmetric", "Transitive", "Reflexive", "Antisymmetric"],
            correct: 2
        },
        {
            question: "A relation is symmetric if:",
            options: [
                "(a, b) ∈ R implies (b, a) ∈ R",
                "(a, a) ∈ R for all a",
                "(a, b) ∈ R and (b, c) ∈ R implies (a, c) ∈ R",
                "(a, b) ∈ R and (b, a) ∈ R implies a = b"
            ],
            correct: 0
        },
        {
            question: "The reflexive closure of a relation R adds:",
            options: [
                "All symmetric pairs",
                "All pairs (a, a) for every element a",
                "All transitive pairs",
                "The inverse of all pairs"
            ],
            correct: 1
        },
        {
            question: "What is the transitive closure of R = {(1, 2), (2, 3)}?",
            options: [
                "{(1, 2), (2, 3)}",
                "{(1, 2), (2, 3), (1, 3)}",
                "{(1, 2), (2, 3), (3, 1)}",
                "{(1, 1), (2, 2), (3, 3)}"
            ],
            correct: 1
        },
        {
            question: "An equivalence relation must be:",
            options: [
                "Reflexive, symmetric, and transitive",
                "Reflexive and antisymmetric",
                "Symmetric and transitive only",
                "Reflexive and transitive only"
            ],
            correct: 0
        },
        {
            question: "The symmetric closure of R adds:",
            options: [
                "All pairs (a, a)",
                "All pairs (b, a) for every (a, b) in R",
                "All transitive pairs",
                "The complement of R"
            ],
            correct: 1
        }
    ],
    functions: [
        {
            question: "A function is injective (one-to-one) if:",
            options: [
                "Every element in the codomain has a preimage",
                "Different inputs map to different outputs",
                "The function is both injective and surjective",
                "The function maps to itself"
            ],
            correct: 1
        },
        {
            question: "A function is surjective (onto) if:",
            options: [
                "Different inputs map to different outputs",
                "Every element in the codomain has a preimage",
                "The function is bijective",
                "The domain equals the codomain"
            ],
            correct: 1
        },
        {
            question: "A bijective function is:",
            options: [
                "Only injective",
                "Only surjective",
                "Both injective and surjective",
                "Neither injective nor surjective"
            ],
            correct: 2
        },
        {
            question: "If f: A → B and g: B → C, the composition (g ∘ f)(x) equals:",
            options: ["f(g(x))", "g(f(x))", "f(x) + g(x)", "f(x) * g(x)"],
            correct: 1
        },
        {
            question: "The identity function I: A → A is defined as:",
            options: [
                "I(x) = 0 for all x",
                "I(x) = x for all x",
                "I(x) = 1 for all x",
                "I(x) = -x for all x"
            ],
            correct: 1
        },
        {
            question: "A function has an inverse if and only if it is:",
            options: ["Injective", "Surjective", "Bijective", "Linear"],
            correct: 2
        },
        {
            question: "If f(x) = 2x + 3, what is f⁻¹(x)?",
            options: ["(x - 3)/2", "(x + 3)/2", "2x - 3", "x/2 - 3"],
            correct: 0
        }
    ]
};

// Resources Data Structure
const resources = {
    setTheory: [
        {
            title: "Set Theory Fundamentals",
            type: "PDF",
            link: "res/SetTheory.ppt",
            icon: "📄"
        },
        {
            title: "Laws of Set Theory",
            type: "PDF",
            link: "res/Sets.ppt",
            icon: "📄"
        },
        {
            title: "Partition and Min Sets",
            type: "PPT",
            link: "res/Sets.pdf",
            icon: "📊"
        },
        {
            title: "Set Theory Practice Problems",
            type: "DOC",
            link: "res/SetTheory_prob.pdf",
            icon: "📝"
        }
    ],
    relations: [
        {
            title: "Properties of Relations",
            type: "PDF",
            link: "res/Prop_of_rel.pptx",
            icon: "📄"
        },
        {
            title: "Reflexive, Symmetric, and Transitive Relations",
            type: "PPT",
            link: "res/Relations.pdf",
            icon: "📊"
        },
       
    ],
    functions: [
        {
            title: "Injective Functions",
            type: "PDF",
            link: "#",
            icon: "📄"
        },
        {
            title: "Surjective and Bijective Functions",
            type: "PPT",
            link: "#",
            icon: "📊"
        },
        {
            title: "Identity and Inverse Functions",
            type: "PDF",
            link: "#",
            icon: "📄"
        },
        {
            title: "Functions Practice Exercises",
            type: "DOC",
            link: "#",
            icon: "📝"
        }
    ]
};

// Navigation and Section Management
let currentSection = 'home';

// Initialize dropdown functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeMCQ();
    initializeResources();
    initializeVisualizer();
});

function initializeNavigation() {
    // MCQ Practice dropdown links
    const mcqLinks = document.querySelectorAll('[data-topic]');
    mcqLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const topic = this.getAttribute('data-topic');
            showMCQSection(topic);
        });
    });

    // Resources dropdown links
    const resourceLinks = document.querySelectorAll('[data-resource]');
    resourceLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const topic = this.getAttribute('data-resource');
            showResourcesSection(topic);
        });
    });

    // Visualizer link
    const visualizerLink = document.getElementById('visualizer-link');
    if (visualizerLink) {
        visualizerLink.addEventListener('click', function(e) {
            e.preventDefault();
            showSection('visualizer-section');
        });
    }

    // Home navigation
    const homeLinks = document.querySelectorAll('.nav-link');
    homeLinks.forEach(link => {
        if (link.textContent.trim() === 'Home') {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                showSection('home-section');
            });
        }
    });
}

function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionId;
    }
}

function showMCQSection(topic) {
    showSection('mcq-section');
    loadMCQs(topic);
}

function showResourcesSection(topic) {
    showSection('resources-section');
    loadResources(topic);
}

// MCQ Functions
function initializeMCQ() {
    // MCQ section is initialized when topic is selected
}

function loadMCQs(topic) {
    const container = document.getElementById('mcq-container');
    const title = document.getElementById('mcq-title');
    const subtitle = document.getElementById('mcq-subtitle');

    if (!mcqData[topic]) {
        container.innerHTML = '<p>No MCQs available for this topic.</p>';
        return;
    }

    const topicNames = {
        setTheory: 'Set Theory',
        relations: 'Relations',
        functions: 'Functions'
    };

    title.textContent = `MCQ Practice - ${topicNames[topic]}`;
    subtitle.textContent = `Test your knowledge on ${topicNames[topic]}`;

    container.innerHTML = '';

    mcqData[topic].forEach((mcq, index) => {
        const mcqCard = document.createElement('div');
        mcqCard.className = 'mcq-card';
        mcqCard.innerHTML = `
            <div class="mcq-question">${index + 1}. ${mcq.question}</div>
            <div class="mcq-options">
                ${mcq.options.map((option, optIndex) => `
                    <div class="mcq-option" data-index="${optIndex}" data-correct="${optIndex === mcq.correct}">
                        <span class="option-label">${String.fromCharCode(65 + optIndex)}.</span>
                        <span>${option}</span>
                    </div>
                `).join('')}
            </div>
        `;

        // Add click handlers to options
        const options = mcqCard.querySelectorAll('.mcq-option');
        options.forEach(option => {
            option.addEventListener('click', function() {
                if (this.classList.contains('correct') || this.classList.contains('incorrect')) {
                    return; // Already answered
                }

                const isCorrect = this.getAttribute('data-correct') === 'true';
                const correctIndex = mcq.correct;

                // Disable all options
                options.forEach(opt => opt.style.pointerEvents = 'none');

                // Mark selected option
                if (isCorrect) {
                    this.classList.add('correct');
                } else {
                    this.classList.add('incorrect');
                    // Highlight correct answer
                    options[correctIndex].classList.add('correct');
                }
            });
        });

        container.appendChild(mcqCard);
    });
}

// Resources Functions
function initializeResources() {
    // Resources section is initialized when topic is selected
}

function loadResources(topic) {
    const container = document.getElementById('resources-container');
    const title = document.getElementById('resources-title');
    const subtitle = document.getElementById('resources-subtitle');

    if (!resources[topic]) {
        container.innerHTML = '<p>No resources available for this topic.</p>';
        return;
    }

    const topicNames = {
        setTheory: 'Set Theory',
        relations: 'Relations',
        functions: 'Functions'
    };

    title.textContent = `Resources - ${topicNames[topic]}`;
    subtitle.textContent = `Study materials for ${topicNames[topic]}`;

    container.innerHTML = '';

    resources[topic].forEach(resource => {
        const resourceCard = document.createElement('div');
        resourceCard.className = 'resource-card';
        resourceCard.innerHTML = `
            <div class="resource-icon">${resource.icon}</div>
            <div class="resource-info">
                <div class="resource-title">${resource.title}</div>
                <div class="resource-type">${resource.type}</div>
            </div>
            <a href="${resource.link}" class="resource-link" target="_blank">View</a>
        `;
        container.appendChild(resourceCard);
    });
}

// Venn Diagram Functions
function initializeVisualizer() {
    const computeBtn = document.getElementById('compute-btn');
    const resetBtn = document.getElementById('reset-btn');

    if (computeBtn) {
        computeBtn.addEventListener('click', computeVennDiagram);
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', resetVennDiagram);
    }

    // Allow Enter key to compute
    const inputs = ['setA', 'setB', 'universe'];
    inputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    computeVennDiagram();
                }
            });
        }
    });
}

function parseSet(input) {
    if (!input || !input.trim()) return new Set();
    return new Set(
        input.split(',')
            .map(item => item.trim())
            .filter(item => item !== '')
    );
}

function computeVennDiagram() {
    const setAInput = document.getElementById('setA').value;
    const setBInput = document.getElementById('setB').value;
    const universeInput = document.getElementById('universe').value;

    const setA = parseSet(setAInput);
    const setB = parseSet(setBInput);
    const universe = parseSet(universeInput);

    // Validate that A and B are subsets of U
    const aInU = [...setA].every(x => universe.has(x));
    const bInU = [...setB].every(x => universe.has(x));

    if (!aInU || !bInU) {
        alert('Sets A and B must be subsets of Universe U');
        return;
    }

    // Compute operations
    const intersection = new Set([...setA].filter(x => setB.has(x)));
    const aMinusB = new Set([...setA].filter(x => !setB.has(x)));
    const bMinusA = new Set([...setB].filter(x => !setA.has(x)));
    const union = new Set([...setA, ...setB]);
    const outside = new Set([...universe].filter(x => !union.has(x)));

    // Update circle A (A - B)
    const contentA = document.getElementById('content-a');
    contentA.textContent = aMinusB.size > 0 ? `A - B: {${[...aMinusB].join(', ')}}` : 'A - B: {}';

    // Update circle B (B - A)
    const contentB = document.getElementById('content-b');
    contentB.textContent = bMinusA.size > 0 ? `B - A: {${[...bMinusA].join(', ')}}` : 'B - A: {}';

    // Update intersection (A ∩ B)
    const contentIntersection = document.getElementById('content-intersection');
    contentIntersection.textContent = intersection.size > 0 ? `A ∩ B: {${[...intersection].join(', ')}}` : 'A ∩ B: {}';

    // Update outside (U - (A ∪ B))
    const contentOutside = document.getElementById('content-outside');
    contentOutside.textContent = outside.size > 0 ? `U - (A ∪ B): {${[...outside].join(', ')}}` : 'U - (A ∪ B): {}';

    // Update results panel
    const resultsContent = document.getElementById('results-content');
    resultsContent.innerHTML = `
        <div class="result-item">
            <div class="result-label">A - B</div>
            <div class="result-value">{${aMinusB.size > 0 ? [...aMinusB].join(', ') : ''}}</div>
        </div>
        <div class="result-item">
            <div class="result-label">B - A</div>
            <div class="result-value">{${bMinusA.size > 0 ? [...bMinusA].join(', ') : ''}}</div>
        </div>
        <div class="result-item">
            <div class="result-label">A ∩ B</div>
            <div class="result-value">{${intersection.size > 0 ? [...intersection].join(', ') : ''}}</div>
        </div>
        <div class="result-item">
            <div class="result-label">A ∪ B</div>
            <div class="result-value">{${union.size > 0 ? [...union].join(', ') : ''}}</div>
        </div>
        <div class="result-item">
            <div class="result-label">U - (A ∪ B)</div>
            <div class="result-value">{${outside.size > 0 ? [...outside].join(', ') : ''}}</div>
        </div>
    `;

    // Add animation
    const circles = document.querySelectorAll('.venn-circle, .venn-intersection, .venn-outside');
    circles.forEach(circle => {
        circle.style.animation = 'none';
        setTimeout(() => {
            circle.style.animation = 'pulse 0.5s ease';
        }, 10);
    });
}

function resetVennDiagram() {
    document.getElementById('setA').value = '';
    document.getElementById('setB').value = '';
    document.getElementById('universe').value = '';

    document.getElementById('content-a').textContent = '';
    document.getElementById('content-b').textContent = '';
    document.getElementById('content-intersection').textContent = '';
    document.getElementById('content-outside').textContent = '';

    document.getElementById('results-content').innerHTML = '';
}

// Add pulse animation for Venn diagram
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    .circle-a { animation: none; }
    .circle-b { animation: none; }
    .venn-intersection { animation: none; }
`;
document.head.appendChild(style);

