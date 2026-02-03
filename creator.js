
// State
const state = {
    step: 1,
    name: "",
    lineage: null,
    refinement: null,
    attributes: {},
    skills: {},
    merits: [],
    transmutations: []
};

// Initialize State arrays based on data.js
function initState() {
    // Attributes
    ['mental', 'physical', 'social'].forEach(cat => {
        characterData.attributes[cat].forEach(attr => {
            state.attributes[attr.id] = 1; // Start at 1 dot
        });
    });
    // Skills
    ['mental', 'physical', 'social'].forEach(cat => {
        characterData.skills[cat].forEach(skill => {
            state.skills[skill.id] = 0; // Start at 0 dots
        });
    });
}

// Render Functions
function renderStep1() {
    const lineageContainer = document.getElementById('lineage-container');
    lineageContainer.innerHTML = '';
    lineangesData.forEach((l, index) => {
        const div = document.createElement('div');
        div.className = 'card';
        div.style.padding = '1rem';
        div.innerHTML = `
            <h4 style="color:var(--accent-gold); margin-bottom:0.5rem;">${l.name}</h4>
            <p style="font-size:0.8rem; margin-bottom:0.5rem;"><strong>元素:</strong> ${l.element} / <strong>体液:</strong> ${l.humour}</p>
            <hr style="border-color:rgba(255,255,255,0.1); margin:0.5rem 0;">
            <p style="font-size:0.85em; line-height:1.4; margin-bottom:0.5rem;">${l.summary}</p>
            
            <div style="font-size:0.85em; color:#ccc; margin-top:0.5rem; cursor:pointer;" onclick="event.stopPropagation(); this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none'">▶ 詳細 (恩恵・不穏・荒廃)</div>
            <div style="display:none; margin-top:0.5rem; padding-top:0.5rem; border-top:1px dashed #555;">
                <p style="font-size:0.8rem; margin-bottom:0.2rem;"><strong>恩恵:</strong> ${l.bestowment}</p>
                <p style="font-size:0.75rem; color:#aaa; margin-bottom:0.5rem;">${l.bestowment_effect}</p>
                <p style="font-size:0.8rem; margin-bottom:0.2rem;"><strong>不穏:</strong> ${l.disquiet}</p>
                <p style="font-size:0.8rem; margin-bottom:0.2rem;"><strong>荒廃:</strong> ${l.wasteland}</p>
            </div>
        `;
        div.onclick = () => selectLineage(index, div);
        lineageContainer.appendChild(div);
    });

    const refinementContainer = document.getElementById('refinement-container');
    refinementContainer.innerHTML = '';
    refinementsData.forEach((r, index) => {
        const div = document.createElement('div');
        div.className = 'card';
        div.style.padding = '1rem';
        div.innerHTML = `
            <h4>${r.name}</h4>
            <p style="font-size:0.8rem">${r.role}</p>
            <p style="font-size:0.85em; line-height:1.4; margin:0.5rem 0;">${r.summary || '詳細なし'}</p>
            <p style="font-size:0.8rem; color:#aaa">親和性: ${r.affinities.join(', ')}</p>
        `;
        div.onclick = () => selectRefinement(index, div);
        refinementContainer.appendChild(div);
    });
}

function selectLineage(index, el) {
    state.lineage = lineangesData[index];
    document.querySelectorAll('#lineage-container .card').forEach(c => c.style.borderColor = 'var(--card-border)');
    el.style.borderColor = 'var(--accent-gold)';
}

function selectRefinement(index, el) {
    state.refinement = refinementsData[index];
    document.querySelectorAll('#refinement-container .card').forEach(c => c.style.borderColor = 'var(--card-border)');
    el.style.borderColor = 'var(--accent-gold)';
}

function renderAttributes() {
    ['mental', 'physical', 'social'].forEach(cat => {
        const container = document.getElementById(`attr-${cat}`);
        container.innerHTML = `<h3>${cat.charAt(0).toUpperCase() + cat.slice(1)}</h3>`;
        characterData.attributes[cat].forEach(attr => {
            const row = document.createElement('div');
            row.className = 'stat-row';
            row.innerHTML = `
                <span>${attr.name}</span>
                <div class="stat-controls">
                    <button class="stat-btn" onclick="updateStat('attributes', '${attr.id}', -1)">-</button>
                    <span class="stat-value" id="val-${attr.id}">${state.attributes[attr.id]}</span>
                    <button class="stat-btn" onclick="updateStat('attributes', '${attr.id}', 1)">+</button>
                </div>
            `;
            container.appendChild(row);
        });
    });
    updatePointsTracker('attributes');
}

// ... (renderSkills, renderMerits, etc. are implicitly between here, assumed unchanged unless we messed up lines) ... 
// Actually I need to be careful with replace_file_content regular expressions/matching.
// I will just replace the specific functions I need to change.

// Re-targeting just the necessary functions:

// Navigation
function nextStep(target) {
    // Basic validation
    if (target === 2 && !state.lineage) {
        alert("リネージを選択してください。");
        return;
    }
    if (target === 3 && !state.refinement) {
        alert("リファインメントを選択してください。");
        return;
    }

    document.querySelectorAll('.wizard-step').forEach(el => el.classList.remove('active'));
    document.getElementById(`step-${target}`).classList.add('active');
    document.getElementById('step-indicator').innerText = `Step ${target}/7`;

    if (target === 3) renderAttributes();
    if (target === 4) renderSkills();
    if (target === 5) renderMerits();
    if (target === 6) renderTransmutations();
    if (target === 7) generateSheet();

    window.scrollTo(0, 0);
}

function prevStep(target) {
    document.querySelectorAll('.wizard-step').forEach(el => el.classList.remove('active'));
    document.getElementById(`step-${target}`).classList.add('active');
    document.getElementById('step-indicator').innerText = `Step ${target}/7`;
    window.scrollTo(0, 0);
}

function renderSkills() {
    ['mental', 'physical', 'social'].forEach(cat => {
        const container = document.getElementById(`skill-${cat}`);
        container.innerHTML = `<h3>${cat.charAt(0).toUpperCase() + cat.slice(1)}</h3>`;
        characterData.skills[cat].forEach(skill => {
            const row = document.createElement('div');
            row.className = 'stat-row';
            row.innerHTML = `
                <span>${skill.name}</span>
                <div class="stat-controls">
                    <button class="stat-btn" onclick="updateStat('skills', '${skill.id}', -1)">-</button>
                    <span class="stat-value" id="val-${skill.id}">${state.skills[skill.id]}</span>
                    <button class="stat-btn" onclick="updateStat('skills', '${skill.id}', 1)">+</button>
                </div>
            `;
            container.appendChild(row);
        });
    });
    updatePointsTracker('skills');
}

function renderMerits() {
    const list = document.getElementById('merit-list');
    const scrollPos = list.scrollTop; // Save scroll position
    list.innerHTML = '';

    // Flatten merits or group
    const allMerits = [
        ...characterData.merits.mental.map(m => ({ ...m, type: 'Mental' })),
        ...characterData.merits.physical.map(m => ({ ...m, type: 'Physical' })),
        ...characterData.merits.social.map(m => ({ ...m, type: 'Social' })),
        ...characterData.merits.promethean.map(m => ({ ...m, type: 'Promethean' }))
    ];

    allMerits.forEach(merit => {
        const row = document.createElement('div');
        row.className = 'control-group';
        row.style.display = 'flex';
        row.style.justifyContent = 'space-between';
        row.style.alignItems = 'flex-start'; // Align top for multi-line
        row.style.padding = '0.5rem';
        row.style.marginBottom = '0.5rem';
        row.style.background = '#2a2a2a';
        row.style.borderRadius = '4px';

        // Check restriction
        const isRestricted = merit.restricted || false; // Simple restricted flag check
        // Ideally checking specific logic if needed, but data.js has restricted: true for Fame/Retainer
        const restrictedWarning = isRestricted ? `<span style="color:#ff4444; font-size:0.8em; margin-left:0.5em;">⚠ 取得不可</span>` : '';
        const opacity = isRestricted ? '0.5' : '1';

        // Checkbox generation
        let costControls = '';
        merit.cost.forEach(c => {
            const existing = state.merits.find(m => m.name === merit.name);
            const isChecked = existing && existing.dots === c;
            const disabled = isRestricted ? 'disabled' : '';

            costControls += `
                <label style="margin-left:10px; cursor:${isRestricted ? 'not-allowed' : 'pointer'}; display:inline-flex; align-items:center;">
                    <input type="checkbox" ${isChecked ? 'checked' : ''} ${disabled} 
                        onclick="toggleMeritLevel('${merit.name}', ${c})"
                        style="transform:scale(1.2); margin-right:4px;">
                    <span style="font-size:0.9em; min-width:1.5em;">${'●'.repeat(c)}</span>
                </label>
            `;
        });

        row.innerHTML = `
            <div style="flex:1; opacity:${opacity};">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <strong>${merit.name}</strong>
                        ${restrictedWarning}
                    </div>
                </div>
                <div style="font-size:0.9em; color:#ddd; margin-top:0.2em; margin-bottom:0.3em;">
                    ${merit.summary || ''}
                </div>
                <div style="font-size:0.85em; color:#888; cursor:pointer;" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none'">
                    ▶ 詳細を表示
                </div>
                <div style="display:none; font-size:0.85em; color:#bbb; margin-top:0.2em; border-left:2px solid #555; padding-left:0.5rem; white-space: pre-wrap;">
                    ${merit.description || '詳細なし'}
                </div>
            </div>
            <div style="display:flex; flex-direction:column; align-items:flex-start; margin-left:1rem; opacity:${opacity};">
                ${costControls}
            </div>
        `;
        list.appendChild(row);
    });
    list.scrollTop = scrollPos; // Restore scroll
    updateMeritPoints();
}

function toggleMeritLevel(name, cost) {
    const existing = state.merits.find(m => m.name === name);
    // Remove existing
    state.merits = state.merits.filter(m => m.name !== name);

    // If it was NOT the same cost, add the new one. (If same, we effectively toggled off)
    if (!existing || existing.dots !== cost) {
        state.merits.push({ name: name, dots: cost });
    }
    updateMeritPoints();
    renderMerits();
}

// Transmutation Logic
function renderTransmutations() {
    const list = document.getElementById('transmutation-list');
    list.innerHTML = '';

    // Group by category
    const categories = Array.from(new Set(transmutationsData.map(t => t.category)));

    categories.forEach(cat => {
        const catHeader = document.createElement('h4');
        catHeader.style.marginTop = '1rem';
        catHeader.style.color = 'var(--accent-gold)';
        catHeader.innerText = cat.charAt(0).toUpperCase() + cat.slice(1);
        list.appendChild(catHeader);

        const powers = transmutationsData.filter(t => t.category === cat);
        powers.forEach(trans => {
            const row = document.createElement('div');
            row.className = 'control-group';
            row.style.display = 'flex';
            row.style.justifyContent = 'space-between';
            row.style.alignItems = 'center';
            row.style.padding = '0.5rem';
            row.style.marginBottom = '0.5rem';
            row.style.background = '#2a2a2a';
            row.style.borderRadius = '4px';

            const costDots = '●'.repeat(trans.cost);
            const isSelected = state.transmutations.some(t => t.id === trans.id);

            // Link to Refinement affinity
            // Link to Refinement affinity
            const isAffinity = state.refinement && state.refinement.id === trans.affinity;

            // Highlighting
            const affinityStyle = isAffinity ? 'border: 1px solid var(--accent-gold); box-shadow: 0 0 5px rgba(212,175,55,0.3);' : 'border: 1px solid transparent;';
            const affinityBg = isAffinity ? 'background: rgba(212, 175, 55, 0.15);' : 'background: #2a2a2a;';
            const affinityBadge = isAffinity ? '<span style="color:var(--accent-gold); font-size:0.7em; border:1px solid var(--accent-gold); padding:1px 3px; border-radius:2px; margin-left:0.5rem; white-space:nowrap;">親和性</span>' : '';

            row.style.background = isAffinity ? 'rgba(212, 175, 55, 0.1)' : '#2a2a2a';
            if (isAffinity) row.style.borderColor = 'var(--accent-gold)';

            // Prepare details text
            const activationText = trans.activation ? `<div><strong>コスト:</strong> ${trans.activation}</div>` : '';
            const poolText = trans.pool ? `<div><strong>プール:</strong> ${trans.pool}</div>` : '';
            const actionText = trans.action ? `<div><strong>アクション:</strong> ${trans.action}</div>` : '';
            const prereqText = trans.prerequisite ? `<div><strong>前提:</strong> ${trans.prerequisite}</div>` : '';

            row.innerHTML = `
                <div style="flex:1; ${affinityStyle}">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <div>
                            <strong>${trans.name}</strong> ${affinityBadge}
                        </div>
                        <span style="color:#888; font-size:0.9em; margin-left:0.5rem;">${costDots}</span>
                    </div>
                    
                    <div style="font-size:0.9em; color:#ddd; margin-top:0.2em; margin-bottom:0.3em;">
                        ${trans.summary || ''}
                    </div>

                    <div style="font-size:0.85em; color:#888; cursor:pointer;" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none'">
                         ▶ 詳細を表示
                    </div>
                    <div style="display:none; font-size:0.85em; color:#bbb; margin-top:0.2em; border-left:2px solid #555; padding-left:0.5rem;">
                        <div style="margin-bottom:0.5em;">${trans.description || ''}</div>
                        <div style="font-size:0.85em; color:#999; line-height:1.4;">
                            ${activationText}
                            ${poolText}
                            ${actionText}
                            ${prereqText}
                        </div>
                    </div>
                </div>
                <div style="margin-left:1rem;">
                    <input type="checkbox" id="chk-${trans.id}" ${isSelected ? 'checked' : ''} onchange="toggleTransmutation('${trans.id}')" style="transform:scale(1.5); cursor:pointer;">
                </div>
            `;
            list.appendChild(row);
        });
    });
    updateTransmutationPoints();
}

function toggleTransmutation(id) {
    const existingIndex = state.transmutations.findIndex(t => t.id === id);
    if (existingIndex >= 0) {
        // Remove
        state.transmutations.splice(existingIndex, 1);
    } else {
        // Add
        const data = transmutationsData.find(t => t.id === id);
        if (data) {
            state.transmutations.push({ id: data.id, name: data.name, dots: data.cost });
        }
    }
    updateTransmutationPoints();
}

function updateTransmutationPoints() {
    const total = state.transmutations.reduce((sum, t) => sum + t.dots, 0);
    const el = document.getElementById('transmutation-points');
    el.innerText = `${total} / 3`;
    el.className = total === 3 ? 'tracker-value' : (total > 3 ? 'tracker-value error' : 'tracker-value');
}



// Update Logic
function updateStat(type, id, change) {
    const current = state[type][id];
    const boxes = type === 'attributes' ? 5 : 5;
    const min = type === 'attributes' ? 1 : 0;

    let newValue = current + change;
    if (newValue > boxes) newValue = boxes;
    if (newValue < min) newValue = min;

    state[type][id] = newValue;
    document.getElementById(`val-${id}`).innerText = newValue;
    updatePointsTracker(type);
}

function updateMerit(name, cost) {
    const costInt = parseInt(cost);
    // Remove existing
    state.merits = state.merits.filter(m => m.name !== name);
    if (costInt > 0) {
        state.merits.push({ name: name, dots: costInt });
    }
    updateMeritPoints();
}

function updateMeritPoints() {
    const total = state.merits.reduce((sum, m) => sum + m.dots, 0);
    const el = document.getElementById('merit-points');
    el.innerText = `${total} / 7`;
    el.className = total === 7 ? 'tracker-value' : (total > 7 ? 'tracker-value error' : 'tracker-value');
}

function updatePointsTracker(type) {
    const categories = ['mental', 'physical', 'social'];
    const limits = type === 'attributes' ? [5, 4, 3] : [11, 7, 4]; // We need to check if ANY permutation matches

    // Calculate points spent in each category
    const spent = categories.map(cat => {
        let sum = 0;
        const list = characterData[type][cat];
        list.forEach(item => {
            // For attributes, dots above 1 cost points. For skills, all dots cost points.
            const cost = type === 'attributes' ? (state.attributes[item.id] - 1) : state.skills[item.id];
            sum += cost;
        });
        return sum;
    });

    // Update UI
    categories.forEach((cat, i) => {
        const el = document.getElementById(`${type === 'skills' ? 'skill-' : ''}${cat}-points`);
        el.innerText = spent[i];
    });

    // Simple validation visual feedback
    // Sort spent points descending to compare with limits
    const spentSorted = [...spent].sort((a, b) => b - a);
    const isValid = JSON.stringify(spentSorted) === JSON.stringify(limits);

    // Color coding logic could be complex (which one corresponds to 5?), 
    // for now we just show numbers.
}

// Navigation
// Navigation
// Navigation
function nextStep(target) {
    // Basic validation
    if (target === 2 && !state.lineage) {
        alert("リネージを選択してください。");
        return;
    }
    if (target === 3 && !state.refinement) {
        alert("リファインメントを選択してください。");
        return;
    }

    document.querySelectorAll('.wizard-step').forEach(el => el.classList.remove('active'));
    document.getElementById(`step-${target}`).classList.add('active');
    document.getElementById('step-indicator').innerText = `Step ${target}/7`;

    if (target === 3) renderAttributes();
    if (target === 4) renderSkills();
    if (target === 5) renderMerits();
    if (target === 6) renderTransmutations();
    if (target === 7) generateSheet();

    window.scrollTo(0, 0);
}

function prevStep(target) {
    document.querySelectorAll('.wizard-step').forEach(el => el.classList.remove('active'));
    document.getElementById(`step-${target}`).classList.add('active');
    document.getElementById('step-indicator').innerText = `Step ${target}/7`;
    window.scrollTo(0, 0);
}

// Derived Traits Calculation
function calculateDerived() {
    const attr = state.attributes;
    const size = 5; // Standard human
    const speed = attr.strength + attr.dexterity + 5;
    const init = attr.dexterity + attr.composure;
    const defense = Math.min(attr.dexterity, attr.wits);
    const health = attr.stamina + size;
    const willpower = attr.resolve + attr.composure;
    const perception = attr.wits + attr.composure; // Often used

    return { size, speed, init, defense, health, willpower, perception };
}

// Generate Sheet
function generateSheet() {
    state.name = document.getElementById('char-name').value;
    const derived = calculateDerived();
    const lineage = state.lineage || { name: "未選択", element: "-", humour: "-", bestowment: "-" };
    const refinement = state.refinement || { name: "未選択", role: "-", affinities: ["-"] };

    const sheetHTML = `
        <h1 style="text-align:center; font-family:'Playfair Display'; margin-bottom:0.5rem;">PROMETHEAN</h1>
        <h3 style="text-align:center; margin-top:0; color:#444;">THE CREATED</h3>
        
        <div class="sheet-section">
            <div class="sheet-row"><strong>名前:</strong> <span>${state.name}</span></div>
            <div class="sheet-row"><strong>リネージ:</strong> <span>${lineage.name}</span></div>
            <div class="sheet-row"><strong>リファインメント:</strong> <span>${refinement.name}</span></div>
            <div class="sheet-row"><strong>元素:</strong> <span>${lineage.element}</span> <strong>体液:</strong> <span>${lineage.humour}</span></div>
            <div class="sheet-row"><strong>役割:</strong> <span>${refinement.role}</span></div>
        </div>

        <div class="sheet-section">
            <h2>能力値 (Attributes)</h2>
            <div style="display:flex; justify-content:space-between;">
                <div style="width:30%">
                    <h3>精神</h3>
                    <div>知性: ${state.attributes.intelligence}</div>
                    <div>機知: ${state.attributes.wits}</div>
                    <div>決意: ${state.attributes.resolve}</div>
                </div>
                <div style="width:30%">
                    <h3>身体</h3>
                    <div>筋力: ${state.attributes.strength}</div>
                    <div>敏捷性: ${state.attributes.dexterity}</div>
                    <div>耐久力: ${state.attributes.stamina}</div>
                </div>
                <div style="width:30%">
                    <h3>社会</h3>
                    <div>威厳: ${state.attributes.presence}</div>
                    <div>巧緻: ${state.attributes.manipulation}</div>
                    <div>冷静: ${state.attributes.composure}</div>
                </div>
            </div>
        </div>

        <div class="sheet-section">
            <h2>技能 (Skills)</h2>
            <div style="columns: 3;">
                ${Object.keys(state.skills).filter(k => state.skills[k] > 0).map(k => {
        const skill = findSkillName(k);
        return `<div><strong>${skill}:</strong> ${state.skills[k]}</div>`;
    }).join('')}
            </div>
        </div>

        <div class="sheet-section">
            <h2>メリット (Merits)</h2>
            <ul>
                ${state.merits.map(m => `<li>${m.name}: ${'●'.repeat(m.dots)}</li>`).join('')}
            </ul>
        </div>

        <div class="sheet-section">
            <h2>トランスミューテーション (Transmutations)</h2>
            <ul>
                ${state.transmutations.map(t => `<li>${t.name}: ${'●'.repeat(t.dots)}</li>`).join('')}
            </ul>
        </div>

         <div class="sheet-section">
            <h2>派生能力値 (Advantages)</h2>
             <div style="display:flex; flex-wrap:wrap; gap:1rem;">
                <div><strong>ヘルス:</strong> ${derived.health}</div>
                <div><strong>意志力:</strong> ${derived.willpower}</div>
                <div><strong>イニシアチブ:</strong> ${derived.init}</div>
                <div><strong>防御値:</strong> ${derived.defense}</div>
                <div><strong>行動速度:</strong> ${derived.speed}</div>
                <div><strong>サイズ:</strong> ${derived.size}</div>
                <div><strong>アゾット:</strong> 1 (初期値)</div>
                <div><strong>人間性:</strong> 7 (初期値)</div>
             </div>
        </div>

        <div class="sheet-section">
            <h2>特殊能力 (Traits)</h2>
            <p><strong>恩恵 (Bestowment):</strong> ${lineage.bestowment}<br>
            <em>${lineage.bestowment_effect}</em></p>
            <p><strong>親和性 (Affinities):</strong> ${refinement.affinities.join(', ')}</p>
        </div>
    `;

    document.getElementById('character-sheet').innerHTML = sheetHTML;
}

function findSkillName(id) {
    let name = id;
    ['mental', 'physical', 'social'].forEach(cat => {
        const found = characterData.skills[cat].find(s => s.id === id);
        if (found) name = found.name;
    });
    return name;
}

// Initial Run
initState();
renderStep1();
