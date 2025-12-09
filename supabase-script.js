import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { supabaseConfig } from './supabase-config.js';
import { mcqData } from './mcq-data.js';

const supabase = createClient(supabaseConfig.url, supabaseConfig.key);


let currentSection = 'home';

document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeMCQ();
    initializeResources();
    initializeVisualizer();
});

function initializeNavigation() {
    document.querySelectorAll('[data-topic]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            showMCQSection(this.getAttribute('data-topic'));
        });
    });

    document.querySelectorAll('[data-resource]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            showResourcesSection(this.getAttribute('data-resource'));
        });
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.textContent.trim() === 'Home') {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                showSection('home-section');
            });
        }
    });
}

function showSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId)?.classList.add('active');
}

function showMCQSection(topic) {
    showSection('mcq-section');
    loadMCQs(topic);
}

function showResourcesSection(topic) {
    showSection('resources-section');
    loadResources(topic);
}

function initializeMCQ() {}

function loadMCQs(topic) {
    const container = document.getElementById('mcq-container');
    const title = document.getElementById('mcq-title');
    const subtitle = document.getElementById('mcq-subtitle');
    const topicNames = { setTheory: 'Set Theory', relations: 'Relations', functions: 'Functions' };

    title.textContent = `MCQ Practice - ${topicNames[topic]}`;
    subtitle.textContent = `Test your knowledge on ${topicNames[topic]}`;
    container.innerHTML = '';

    mcqData[topic]?.forEach((mcq, index) => {
        const card = document.createElement('div');
        card.className = 'mcq-card';
        card.innerHTML = `
            <div class="mcq-question">${index + 1}. ${mcq.question}</div>
            <div class="mcq-options">
                ${mcq.options.map((opt, i) => `
                    <div class="mcq-option" data-index="${i}" data-correct="${i === mcq.correct}">
                        <span class="option-label">${String.fromCharCode(65 + i)}.</span>
                        <span>${opt}</span>
                    </div>
                `).join('')}
            </div>
            <div class="mcq-explanation" style="display:none; margin-top:1rem; padding:1rem; background:#f0f9ff; border-left:4px solid #667eea; border-radius:8px;">
                <strong>Explanation:</strong> ${mcq.explanation}
            </div>
            <button class="explanation-btn" style="display:none; margin-top:1rem; padding:0.5rem 1rem; background:#667eea; color:white; border:none; border-radius:8px; cursor:pointer;">Show Explanation</button>
        `;

        const explBtn = card.querySelector('.explanation-btn');
        const explDiv = card.querySelector('.mcq-explanation');
        
        card.querySelectorAll('.mcq-option').forEach(option => {
            option.addEventListener('click', function() {
                if (this.classList.contains('correct') || this.classList.contains('incorrect')) return;
                const isCorrect = this.getAttribute('data-correct') === 'true';
                card.querySelectorAll('.mcq-option').forEach(opt => opt.style.pointerEvents = 'none');
                this.classList.add(isCorrect ? 'correct' : 'incorrect');
                if (!isCorrect) card.querySelectorAll('.mcq-option')[mcq.correct].classList.add('correct');
                explBtn.style.display = 'block';
            });
        });
        
        explBtn.addEventListener('click', () => {
            explDiv.style.display = explDiv.style.display === 'none' ? 'block' : 'none';
            explBtn.textContent = explDiv.style.display === 'none' ? 'Show Explanation' : 'Hide Explanation';
        });

        container.appendChild(card);
    });
}

function initializeResources() {}

async function loadResources(topic) {
    const container = document.getElementById('resources-container');
    const title = document.getElementById('resources-title');
    const subtitle = document.getElementById('resources-subtitle');
    const topicNames = { setTheory: 'Set Theory', relations: 'Relations', functions: 'Functions' };

    title.textContent = `Resources - ${topicNames[topic]}`;
    subtitle.textContent = `Study materials for ${topicNames[topic]}`;
    container.innerHTML = '<p>Loading...</p>';

    const { data, error } = await supabase.from('resources').select('*').eq('topic', topic);

    if (error || !data.length) {
        container.innerHTML = '<p>No resources available</p>';
        return;
    }

    container.innerHTML = '';
    data.forEach(resource => {
        const card = document.createElement('div');
        card.className = 'resource-card';
        const icon = resource.file_type === 'PDF' ? '📄' : resource.file_type === 'PPT' ? '📊' : '📝';
        card.innerHTML = `
            <div class="resource-icon">${icon}</div>
            <div class="resource-info">
                <div class="resource-title">${resource.title}</div>
                <div class="resource-type">${resource.file_type}</div>
            </div>
            <a href="${resource.file_url}" class="resource-link" target="_blank">View</a>
        `;
        container.appendChild(card);
    });
}

function initializeVisualizer() {
    document.getElementById('compute-btn')?.addEventListener('click', compute2SetVennDiagram);
    document.getElementById('reset-btn')?.addEventListener('click', resetVennDiagram);
}

function parseSet(input) {
    if (!input?.trim()) return new Set();
    return new Set(input.split(',').map(item => item.trim()).filter(item => item !== ''));
}

function compute2SetVennDiagram() {
    const setA = parseSet(document.getElementById('setA').value);
    const setB = parseSet(document.getElementById('setB').value);
    const universe = parseSet(document.getElementById('universe').value);

    if (![...setA].every(x => universe.has(x)) || ![...setB].every(x => universe.has(x))) {
        alert('Sets A and B must be subsets of Universe U');
        return;
    }

    const union = new Set([...setA, ...setB]);
    const intersection = new Set([...setA].filter(x => setB.has(x)));
    const difference = new Set([...setA].filter(x => !setB.has(x)));
    const complement = new Set([...universe].filter(x => !setA.has(x)));
    const symmetric = new Set([...setA].filter(x => !setB.has(x)).concat([...setB].filter(x => !setA.has(x))));
    const cartesian = [];
    setA.forEach(a => setB.forEach(b => cartesian.push(`(${a},${b})`)));

    document.getElementById('venn-operations').style.display = 'grid';
    
    document.getElementById('union-result').innerHTML = `<strong>Result:</strong> {${[...union].join(', ')}}`;
    document.getElementById('intersection-result').innerHTML = `<strong>Result:</strong> {${[...intersection].join(', ') || 'empty'}}`;
    document.getElementById('difference-result').innerHTML = `<strong>Result:</strong> {${[...difference].join(', ') || 'empty'}}`;
    document.getElementById('complement-result').innerHTML = `<strong>Result:</strong> {${[...complement].join(', ')}}`;
    document.getElementById('symmetric-result').innerHTML = `<strong>Result:</strong> {${[...symmetric].join(', ') || 'empty'}}`;
    document.getElementById('cartesian-result').innerHTML = `<strong>Result:</strong> {${cartesian.join(', ')}}<br><small>Total: ${cartesian.length} pairs</small>`;
}

function resetVennDiagram() {
    ['setA', 'setB', 'universe'].forEach(id => document.getElementById(id).value = '');
    ['content-a', 'content-b', 'content-intersection', 'content-outside'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = '';
    });
    document.getElementById('results-content').innerHTML = '';
}
