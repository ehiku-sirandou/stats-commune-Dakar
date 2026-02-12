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
