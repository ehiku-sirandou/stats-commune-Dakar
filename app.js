// ===== Data =====
const communesData = {
    metadata: {
        source: "Données Jeunes élus - Données globales",
        unite: "Commune"
    },
    donnees: [
        // Dakar (20 communes)
        { departement: "Dakar", commune: "Ville de Dakar", conseillers_municipaux: 100, jeunes_total: 5, jeunes_simples: 4, jeunes_responsabilite: 1, femmes_jeunes: 2, hommes_jeunes: 3 },
        { departement: "Dakar", commune: "Gorée", conseillers_municipaux: 39, jeunes_total: 4, jeunes_simples: 4, jeunes_responsabilite: 0, femmes_jeunes: 1, hommes_jeunes: 3 },
        { departement: "Dakar", commune: "Dakar Plateau", conseillers_municipaux: 55, jeunes_total: 0, jeunes_simples: 0, jeunes_responsabilite: 0, femmes_jeunes: 0, hommes_jeunes: 0 },
        { departement: "Dakar", commune: "Gueule Tapée - Fass - Colobane", conseillers_municipaux: 66, jeunes_total: 2, jeunes_simples: 2, jeunes_responsabilite: 0, femmes_jeunes: 1, hommes_jeunes: 1 },
        { departement: "Dakar", commune: "Fann - Point E - Amitié", conseillers_municipaux: 46, jeunes_total: 6, jeunes_simples: 2, jeunes_responsabilite: 4, femmes_jeunes: 4, hommes_jeunes: 2 },
        { departement: "Dakar", commune: "Médina", conseillers_municipaux: 76, jeunes_total: 1, jeunes_simples: 1, jeunes_responsabilite: 0, femmes_jeunes: 0, hommes_jeunes: 1 },
        { departement: "Dakar", commune: "Grand Dakar", conseillers_municipaux: 56, jeunes_total: 1, jeunes_simples: 1, jeunes_responsabilite: 0, femmes_jeunes: 1, hommes_jeunes: 0 },
        { departement: "Dakar", commune: "Biscuiterie", conseillers_municipaux: 70, jeunes_total: 2, jeunes_simples: 2, jeunes_responsabilite: 0, femmes_jeunes: 1, hommes_jeunes: 1 },
        { departement: "Dakar", commune: "Dieuppeul - Derklé", conseillers_municipaux: 51, jeunes_total: 1, jeunes_simples: 1, jeunes_responsabilite: 0, femmes_jeunes: 0, hommes_jeunes: 1 },
        { departement: "Dakar", commune: "Hann - Bel-Air", conseillers_municipaux: 70, jeunes_total: 4, jeunes_simples: 3, jeunes_responsabilite: 1, femmes_jeunes: 1, hommes_jeunes: 3 },
        { departement: "Dakar", commune: "Sicap Liberté", conseillers_municipaux: 66, jeunes_total: 10, jeunes_simples: 3, jeunes_responsabilite: 7, femmes_jeunes: 7, hommes_jeunes: 3 },
        { departement: "Dakar", commune: "HLM", conseillers_municipaux: 60, jeunes_total: 2, jeunes_simples: 2, jeunes_responsabilite: 0, femmes_jeunes: 1, hommes_jeunes: 1 },
        { departement: "Dakar", commune: "Mermoz-Sacré Coeur", conseillers_municipaux: 56, jeunes_total: 0, jeunes_simples: 0, jeunes_responsabilite: 0, femmes_jeunes: 0, hommes_jeunes: 0 },
        { departement: "Dakar", commune: "Ngor", conseillers_municipaux: 46, jeunes_total: 7, jeunes_simples: 6, jeunes_responsabilite: 0, femmes_jeunes: 4, hommes_jeunes: 3 },
        { departement: "Dakar", commune: "Parcelles Assainies", conseillers_municipaux: 76, jeunes_total: 4, jeunes_simples: 0, jeunes_responsabilite: 4, femmes_jeunes: 2, hommes_jeunes: 2 },
        { departement: "Dakar", commune: "Grand Yoff", conseillers_municipaux: 56, jeunes_total: 6, jeunes_simples: 0, jeunes_responsabilite: 4, femmes_jeunes: 2, hommes_jeunes: 4 },
        { departement: "Dakar", commune: "Cambérène", conseillers_municipaux: 66, jeunes_total: 8, jeunes_simples: 5, jeunes_responsabilite: 3, femmes_jeunes: 6, hommes_jeunes: 2 },
        { departement: "Dakar", commune: "Ouakam", conseillers_municipaux: 70, jeunes_total: 7, jeunes_simples: 7, jeunes_responsabilite: 0, femmes_jeunes: 5, hommes_jeunes: 2 },
        { departement: "Dakar", commune: "Yoff", conseillers_municipaux: 76, jeunes_total: 3, jeunes_simples: 3, jeunes_responsabilite: 0, femmes_jeunes: 2, hommes_jeunes: 1 },
        { departement: "Dakar", commune: "Patte d'Oie", conseillers_municipaux: 60, jeunes_total: 7, jeunes_simples: 4, jeunes_responsabilite: 3, femmes_jeunes: 2, hommes_jeunes: 5 },

        // Guédiawaye (6 communes)
        { departement: "Guédiawaye", commune: "Ville de Guédiawaye", conseillers_municipaux: 86, jeunes_total: 2, jeunes_simples: 2, jeunes_responsabilite: 0, femmes_jeunes: 0, hommes_jeunes: 2 },
        { departement: "Guédiawaye", commune: "Golf Sud", conseillers_municipaux: 56, jeunes_total: 4, jeunes_simples: 1, jeunes_responsabilite: 3, femmes_jeunes: 2, hommes_jeunes: 2 },
        { departement: "Guédiawaye", commune: "Sam Notaire", conseillers_municipaux: 76, jeunes_total: 5, jeunes_simples: 3, jeunes_responsabilite: 2, femmes_jeunes: 0, hommes_jeunes: 5 },
        { departement: "Guédiawaye", commune: "Ndiaréme Limamoulaye", conseillers_municipaux: 56, jeunes_total: 1, jeunes_simples: 1, jeunes_responsabilite: 0, femmes_jeunes: 1, hommes_jeunes: 0 },
        { departement: "Guédiawaye", commune: "Wakhinane Nimzate", conseillers_municipaux: 85, jeunes_total: 3, jeunes_simples: 3, jeunes_responsabilite: 0, femmes_jeunes: 1, hommes_jeunes: 2 },
        { departement: "Guédiawaye", commune: "Média Gounass", conseillers_municipaux: 56, jeunes_total: 0, jeunes_simples: 0, jeunes_responsabilite: 0, femmes_jeunes: 0, hommes_jeunes: 0 },

        // Pikine (4 communes)
        { departement: "Pikine", commune: "Ville de Pikine", conseillers_municipaux: 100, jeunes_total: 1, jeunes_simples: 0, jeunes_responsabilite: 1, femmes_jeunes: 1, hommes_jeunes: 0 },
        { departement: "Pikine", commune: "Pikine Est", conseillers_municipaux: 56, jeunes_total: 0, jeunes_simples: 0, jeunes_responsabilite: 0, femmes_jeunes: 0, hommes_jeunes: 0 },
        { departement: "Pikine", commune: "Pikine Nord", conseillers_municipaux: 66, jeunes_total: 4, jeunes_simples: 4, jeunes_responsabilite: 0, femmes_jeunes: 1, hommes_jeunes: 3 },
        { departement: "Pikine", commune: "Pikine Ouest", conseillers_municipaux: 66, jeunes_total: 6, jeunes_simples: 5, jeunes_responsabilite: 1, femmes_jeunes: 3, hommes_jeunes: 3 },

        // Rufisque (12 communes)
        { departement: "Rufisque", commune: "Ville de Rufisque", conseillers_municipaux: 80, jeunes_total: 1, jeunes_simples: 1, jeunes_responsabilite: 0, femmes_jeunes: 0, hommes_jeunes: 1 },
        { departement: "Rufisque", commune: "Bargny", conseillers_municipaux: 66, jeunes_total: 7, jeunes_simples: 7, jeunes_responsabilite: 0, femmes_jeunes: 4, hommes_jeunes: 3 },
        { departement: "Rufisque", commune: "Sébikotane", conseillers_municipaux: 56, jeunes_total: 5, jeunes_simples: 5, jeunes_responsabilite: 0, femmes_jeunes: 4, hommes_jeunes: 1 },
        { departement: "Rufisque", commune: "Sendou", conseillers_municipaux: 40, jeunes_total: 7, jeunes_simples: 5, jeunes_responsabilite: 2, femmes_jeunes: 4, hommes_jeunes: 3 },
        { departement: "Rufisque", commune: "Rufisque Est", conseillers_municipaux: 70, jeunes_total: 5, jeunes_simples: 5, jeunes_responsabilite: 0, femmes_jeunes: 4, hommes_jeunes: 1 },
        { departement: "Rufisque", commune: "Rufisque Nord", conseillers_municipaux: 70, jeunes_total: 5, jeunes_simples: 4, jeunes_responsabilite: 1, femmes_jeunes: 2, hommes_jeunes: 3 },
        { departement: "Rufisque", commune: "Rufisque Ouest", conseillers_municipaux: 70, jeunes_total: 2, jeunes_simples: 2, jeunes_responsabilite: 0, femmes_jeunes: 1, hommes_jeunes: 1 },
        { departement: "Rufisque", commune: "Bambilor", conseillers_municipaux: 56, jeunes_total: 0, jeunes_simples: 0, jeunes_responsabilite: 0, femmes_jeunes: 0, hommes_jeunes: 0 },
        { departement: "Rufisque", commune: "Yene", conseillers_municipaux: 56, jeunes_total: 1, jeunes_simples: 0, jeunes_responsabilite: 1, femmes_jeunes: 0, hommes_jeunes: 1 },
        { departement: "Rufisque", commune: "Tivaouane Peulh - Niaga", conseillers_municipaux: 60, jeunes_total: 2, jeunes_simples: 2, jeunes_responsabilite: 0, femmes_jeunes: 1, hommes_jeunes: 1 },
        { departement: "Rufisque", commune: "Diamniadio", conseillers_municipaux: 56, jeunes_total: 2, jeunes_simples: 1, jeunes_responsabilite: 1, femmes_jeunes: 1, hommes_jeunes: 1 },
        { departement: "Rufisque", commune: "Sangalkam", conseillers_municipaux: 60, jeunes_total: 3, jeunes_simples: 1, jeunes_responsabilite: 2, femmes_jeunes: 2, hommes_jeunes: 1 },

        // Keur Massar (6 communes)
        { departement: "Keur Massar", commune: "Jaxaaye Parcelles", conseillers_municipaux: 56, jeunes_total: 12, jeunes_simples: 9, jeunes_responsabilite: 3, femmes_jeunes: 10, hommes_jeunes: 2 },
        { departement: "Keur Massar", commune: "Keur Massar Sud", conseillers_municipaux: 70, jeunes_total: 7, jeunes_simples: 6, jeunes_responsabilite: 1, femmes_jeunes: 5, hommes_jeunes: 2 },
        { departement: "Keur Massar", commune: "Malika", conseillers_municipaux: 56, jeunes_total: 1, jeunes_simples: 0, jeunes_responsabilite: 1, femmes_jeunes: 0, hommes_jeunes: 1 },
        { departement: "Keur Massar", commune: "Keur Massar Nord", conseillers_municipaux: 83, jeunes_total: 12, jeunes_simples: 10, jeunes_responsabilite: 2, femmes_jeunes: 8, hommes_jeunes: 4 },
        { departement: "Keur Massar", commune: "Yeumbeul Sud", conseillers_municipaux: 76, jeunes_total: 7, jeunes_simples: 4, jeunes_responsabilite: 3, femmes_jeunes: 1, hommes_jeunes: 6 },
        { departement: "Keur Massar", commune: "Yeumbeul Nord", conseillers_municipaux: 76, jeunes_total: 3, jeunes_simples: 2, jeunes_responsabilite: 1, femmes_jeunes: null, hommes_jeunes: null }
    ]
};

// ===== State =====
let currentView = 'region';
let selectedDepartment = null;
let selectedCommune = null;

// ===== Department Click Areas (based on onlydepart.png - percentages) =====
// Department areas object removed - now using SVG paths with data-department attributes

// ===== Utility Functions =====
function getDepartmentStats(departmentName) {
    const communes = communesData.donnees.filter(c => c.departement === departmentName);
    return {
        name: departmentName,
        communes: communes,
        conseillers_municipaux: communes.reduce((sum, c) => sum + c.conseillers_municipaux, 0),
        jeunes_total: communes.reduce((sum, c) => sum + c.jeunes_total, 0),
        jeunes_simples: communes.reduce((sum, c) => sum + c.jeunes_simples, 0),
        jeunes_responsabilite: communes.reduce((sum, c) => sum + c.jeunes_responsabilite, 0),
        femmes_jeunes: communes.reduce((sum, c) => sum + (c.femmes_jeunes || 0), 0),
        hommes_jeunes: communes.reduce((sum, c) => sum + (c.hommes_jeunes || 0), 0)
    };
}

function getCommuneStats(communeName) {
    return communesData.donnees.find(c => c.commune === communeName);
}

function getRegionStats() {
    const allCommunes = communesData.donnees;
    return {
        name: "Région de Dakar",
        communes_count: allCommunes.length,
        conseillers_municipaux: allCommunes.reduce((sum, c) => sum + c.conseillers_municipaux, 0),
        jeunes_total: allCommunes.reduce((sum, c) => sum + c.jeunes_total, 0),
        jeunes_simples: allCommunes.reduce((sum, c) => sum + c.jeunes_simples, 0),
        jeunes_responsabilite: allCommunes.reduce((sum, c) => sum + c.jeunes_responsabilite, 0),
        femmes_jeunes: allCommunes.reduce((sum, c) => sum + (c.femmes_jeunes || 0), 0),
        hommes_jeunes: allCommunes.reduce((sum, c) => sum + (c.hommes_jeunes || 0), 0)
    };
}

// ===== SVG Map Loading and Rendering =====
// Function to load and initialize SVG map
async function loadSVGMap() {
    const mapWrapper = document.getElementById('map-wrapper');

    try {
        // Load the modified SVG file
        const response = await fetch('onlydepart_modified.svg');
        const svgText = await response.text();

        // Insert SVG into the map wrapper
        mapWrapper.innerHTML = `
            <div class="svg-map-container">
                ${svgText}
                <div class="map-tooltip" id="map-tooltip"></div>
            </div>
        `;

        // Initialize SVG interactions
        initializeSVGMap();
    } catch (error) {
        console.error('Error loading SVG map:', error);
        mapWrapper.innerHTML = '<p class="error-message">Erreur lors du chargement de la carte</p>';
    }
}

// Initialize SVG map interactions
function initializeSVGMap() {
    const svg = document.querySelector('#map-wrapper svg');
    if (!svg) {
        console.error('SVG not found');
        return;
    }

    // Get all paths with data-department attribute
    const departmentPaths = svg.querySelectorAll('path[data-department]');

    departmentPaths.forEach(path => {
        const department = path.getAttribute('data-department');

        // Add hover effect
        path.addEventListener('mouseenter', (e) => {
            path.style.opacity = '0.8';
            path.style.cursor = 'pointer';

            // Show tooltip
            const stats = getDepartmentStats(department);
            showTooltip(e, department, stats.jeunes_total);
        });

        path.addEventListener('mouseleave', () => {
            path.style.opacity = '1';
            hideTooltip();
        });

        // Add click handler
        path.addEventListener('click', () => {
            selectDepartment(department);
        });
    });
}

// Updated renderMap function to use SVG
function renderMap() {
    loadSVGMap();
}

// ===== Communes List Rendering =====
function renderCommunesList(communes, title = "Communes") {
    const communesPanel = document.getElementById('communes-panel');
    const communesTitle = document.getElementById('communes-title');
    const communesCount = document.getElementById('communes-count');
    const communesList = document.getElementById('communes-list');

    communesTitle.textContent = title;
    communesCount.textContent = `${communes.length} commune${communes.length > 1 ? 's' : ''}`;

    if (communes.length === 0) {
        communesList.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                </svg>
                <p>Aucune commune trouvée</p>
            </div>
        `;
        return;
    }

    // Sort by jeunes_total descending
    const sortedCommunes = [...communes].sort((a, b) => b.jeunes_total - a.jeunes_total);

    let html = '';
    sortedCommunes.forEach(commune => {
        const isActive = selectedCommune === commune.commune ? 'active' : '';
        html += `
            <div class="commune-item ${isActive} animate-fade-in" onclick="selectCommune('${commune.commune}')">
                <div class="commune-name">${commune.commune}</div>
                <div class="commune-meta">
                    <span>👥 ${commune.jeunes_total} jeunes</span>
                    <span>📊 ${commune.conseillers_municipaux} conseillers</span>
                </div>
            </div>
        `;
    });

    communesList.innerHTML = html;
}

function clearCommunesList() {
    const communesList = document.getElementById('communes-list');
    communesList.innerHTML = `
        <div class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <p>Cliquez sur un département ou utilisez la recherche</p>
        </div>
    `;
    document.getElementById('communes-title').textContent = 'Sélectionnez un département';
    document.getElementById('communes-count').textContent = '';
}

// ===== Stats Rendering =====
function renderStats(data, type = 'region') {
    const statsTitle = document.getElementById('stats-title');
    const statsSubtitle = document.getElementById('stats-subtitle');
    const statsContent = document.getElementById('stats-content');

    if (type === 'region') {
        const stats = getRegionStats();
        statsTitle.textContent = 'Région de Dakar';
        statsSubtitle.textContent = 'Vue d\'ensemble';

        const percentage = ((stats.jeunes_total / stats.conseillers_municipaux) * 100).toFixed(1);

        statsContent.innerHTML = `
            <div class="stat-card">
                <div class="stat-label">Total Conseillers</div>
                <div class="stat-value">${stats.conseillers_municipaux.toLocaleString()}</div>
                <div class="stat-description">Dans ${stats.communes_count} communes</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-label">Jeunes Élus</div>
                <div class="stat-value">${stats.jeunes_total}</div>
                <div class="stat-description">${percentage}% du total</div>
                <div class="stat-bar">
                    <div class="stat-bar-fill" style="width: ${percentage}%"></div>
                </div>
            </div>
            
            <div class="stat-card">
                <div class="stat-label">Avec Responsabilité</div>
                <div class="stat-value">${stats.jeunes_responsabilite}</div>
                <div class="stat-description">${((stats.jeunes_responsabilite / stats.jeunes_total) * 100).toFixed(1)}% des jeunes</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-label">Répartition Genre</div>
                <div class="stat-value">${stats.femmes_jeunes} F / ${stats.hommes_jeunes} H</div>
                <div class="stat-description">Jeunes élus</div>
            </div>
        `;
    } else if (type === 'department') {
        const stats = getDepartmentStats(data);
        statsTitle.textContent = data;
        statsSubtitle.textContent = `${stats.communes.length} communes`;

        const percentage = ((stats.jeunes_total / stats.conseillers_municipaux) * 100).toFixed(1);

        statsContent.innerHTML = `
            <div class="stat-card">
                <div class="stat-label">Total Conseillers</div>
                <div class="stat-value">${stats.conseillers_municipaux.toLocaleString()}</div>
                <div class="stat-description">Conseillers municipaux</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-label">Jeunes Élus</div>
                <div class="stat-value">${stats.jeunes_total}</div>
                <div class="stat-description">${percentage}% du département</div>
                <div class="stat-bar">
                    <div class="stat-bar-fill" style="width: ${percentage}%"></div>
                </div>
            </div>
            
            <div class="stat-card">
                <div class="stat-label">Avec Responsabilité</div>
                <div class="stat-value">${stats.jeunes_responsabilite}</div>
            </div>
        `;
    } else if (type === 'commune') {
        const commune = getCommuneStats(data);
        if (!commune) return;

        statsTitle.textContent = commune.commune;
        statsSubtitle.textContent = commune.departement;

        const percentage = ((commune.jeunes_total / commune.conseillers_municipaux) * 100).toFixed(1);

        statsContent.innerHTML = `
            <div class="stat-card">
                <div class="stat-label">Conseillers Municipaux</div>
                <div class="stat-value">${commune.conseillers_municipaux}</div>
                <div class="stat-description">Total des conseillers</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-label">Jeunes Élus</div>
                <div class="stat-value">${commune.jeunes_total}</div>
                <div class="stat-description">${percentage}% des conseillers</div>
                <div class="stat-bar">
                    <div class="stat-bar-fill" style="width: ${Math.min(percentage, 100)}%"></div>
                </div>
            </div>
            
            <div class="stat-card">
                <div class="stat-label">Avec Responsabilité</div>
                <div class="stat-value">${commune.jeunes_responsabilite}</div>
                <div class="stat-description">Sur ${commune.jeunes_total} jeunes</div>
            </div>
            
            <div class="stat-card">
                <div class="stat-label">Répartition Genre</div>
                <div class="stat-value">${commune.femmes_jeunes || 0} F / ${commune.hommes_jeunes || 0} H</div>
                <div class="stat-description">Jeunes élus</div>
            </div>
        `;
    }
}

// ===== Tooltip =====
function showTooltip(event, dept, jeunes) {
    const tooltip = document.getElementById('map-tooltip');
    if (tooltip) {
        tooltip.innerHTML = `<strong>${dept}</strong><br>${jeunes} jeunes élus`;
        tooltip.style.display = 'block';
        tooltip.style.left = event.pageX + 10 + 'px';
        tooltip.style.top = event.pageY + 10 + 'px';
    }
}

function hideTooltip() {
    const tooltip = document.getElementById('map-tooltip');
    if (tooltip) {
        tooltip.style.display = 'none';
    }
}

// ===== Selection Handlers =====
function selectDepartment(departmentName) {
    currentView = 'department';
    selectedDepartment = departmentName;
    selectedCommune = null;

    const departmentCommunes = communesData.donnees.filter(c => c.departement === departmentName);
    renderCommunesList(departmentCommunes, departmentName);
    renderStats(departmentName, 'department');
}

function selectCommune(communeName) {
    currentView = 'commune';
    selectedCommune = communeName;

    // Update active state in list
    document.querySelectorAll('.commune-item').forEach(item => {
        if (item.textContent.includes(communeName)) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    renderStats(communeName, 'commune');
}

// ===== Search Functionality =====
function searchCommunes(query) {
    const searchInput = document.getElementById('search-input');
    const searchClear = document.getElementById('search-clear');

    // Show/hide clear button
    if (query.trim()) {
        searchClear.style.display = 'flex';
    } else {
        searchClear.style.display = 'none';
    }

    if (!query.trim()) {
        // If empty, show current department or clear
        if (selectedDepartment) {
            const departmentCommunes = communesData.donnees.filter(c => c.departement === selectedDepartment);
            renderCommunesList(departmentCommunes, selectedDepartment);
        } else {
            clearCommunesList();
        }
        return;
    }

    // Search in all communes
    const results = communesData.donnees.filter(c =>
        c.commune.toLowerCase().includes(query.toLowerCase()) ||
        c.departement.toLowerCase().includes(query.toLowerCase())
    );

    renderCommunesList(results, `Résultats pour "${query}"`);
}

function clearSearch() {
    const searchInput = document.getElementById('search-input');
    const searchClear = document.getElementById('search-clear');

    searchInput.value = '';
    searchClear.style.display = 'none';

    if (selectedDepartment) {
        const departmentCommunes = communesData.donnees.filter(c => c.departement === selectedDepartment);
        renderCommunesList(departmentCommunes, selectedDepartment);
    } else {
        clearCommunesList();
    }
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    renderMap();
    renderStats(null, 'region');
    clearCommunesList();
});

// ===== Export Functions =====
window.selectDepartment = selectDepartment;
window.selectCommune = selectCommune;
window.searchCommunes = searchCommunes;
window.clearSearch = clearSearch;
window.showTooltip = showTooltip;
window.hideTooltip = hideTooltip;
