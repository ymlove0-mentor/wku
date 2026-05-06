// A hack to fix passive event listener warning in Leaflet (Chrome violation)
(function () {
    if (typeof EventTarget !== 'undefined') {
        const originalAddEventListener = EventTarget.prototype.addEventListener;
        EventTarget.prototype.addEventListener = function (type, fn, options) {
            if (type === 'wheel' || type === 'mousewheel' || type === 'touchstart' || type === 'touchmove') {
                if (typeof options === 'boolean') {
                    options = { capture: options, passive: true };
                } else if (typeof options === 'object') {
                    options.passive = true;
                } else {
                    options = { passive: true };
                }
            }
            return originalAddEventListener.call(this, type, fn, options);
        };
    }
})();

// Map initialization
const WONKWANG_LAT = 35.9696;
const WONKWANG_LNG = 126.9575;

let map;
let markers = [];
let currentPosition = null;

// Categories colors (Aesthetic Pastel Tones)
const markerColors = {
    '한식': '#e5989b', // Soft pinkish red
    '중식': '#ffb4a2', // Soft peach/orange
    '양식': '#e2c792', // Soft warm yellow/beige
    '일식': '#a2c4c9', // Soft dusty blue
    '카페': '#b5838d', // Dusty rose/purple
    '기본': '#9c9c9c'
};

// Create custom marker icon using HTML
function createCustomIcon(category) {
    const color = markerColors[category] || markerColors['기본'];
    return L.divIcon({
        className: 'custom-marker',
        html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12]
    });
}

// Calculate distance (Haversine formula)
function getDistanceFromLatLonInMeters(lat1, lon1, lat2, lon2) {
    const R = 6371e3; // Radius of the earth in m
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
        Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
    return Math.floor(R * c); 
}

// Initialize Map
function initMap() {
    if (map !== undefined) {
        map.remove(); // Prevent "Map container is already initialized" error
    }

    // Center map on the commercial district (Daehak-ro) south of Muwang-ro
    map = L.map('map').setView([35.962, 126.957], 16); // Increased zoom for detail

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);

    // Get user location (Check for secure context to prevent Chrome warning on file:// or http://)
    if ("geolocation" in navigator && window.isSecureContext) {
        navigator.geolocation.getCurrentPosition((position) => {
            currentPosition = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };
            
            // Re-render with distance
            renderRestaurants(restaurants);
            
            L.circleMarker([currentPosition.lat, currentPosition.lng], {
                color: '#00b894',
                radius: 8,
                fillOpacity: 0.8
            }).addTo(map).bindPopup("현재 내 위치");
        }, (error) => {
            // Silenced console.log to prevent warning display to user
            renderRestaurants(restaurants);
        });
    } else {
        renderRestaurants(restaurants);
    }
    
    renderCourses();
}

function renderCourses() {
    const container = document.getElementById('coursesContainer');
    container.innerHTML = '';
    
    courses.forEach(course => {
        const btn = document.createElement('div');
        btn.className = 'course-card';
        btn.innerHTML = `
            <div class="course-title">${course.name}</div>
            <div class="course-desc">${course.description}</div>
        `;
        btn.onclick = () => showCourse(course);
        container.appendChild(btn);
    });
}

function showCourse(course) {
    const coursePlaces = restaurants.filter(r => course.places.includes(r.id));
    // Clear filters
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('[data-category="all"]').classList.add('active');
    document.getElementById('searchInput').value = '';
    
    renderRestaurants(coursePlaces);
    
    // Fit bounds
    if (coursePlaces.length > 0) {
        const bounds = L.latLngBounds(coursePlaces.map(p => [p.lat, p.lng]));
        map.fitBounds(bounds, { padding: [50, 50] });
    }
}

// Render Restaurant Cards and Markers
function renderRestaurants(data) {
    const listContainer = document.getElementById('restaurantList');
    listContainer.innerHTML = '';
    
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];

    if (data.length === 0) {
        listContainer.innerHTML = '<p style="text-align:center; padding: 2rem; color: var(--text-muted);">검색 결과가 없습니다.</p>';
        return;
    }

    data.forEach(item => {
        let distanceHtml = '';
        if (currentPosition) {
            const dist = getDistanceFromLatLonInMeters(currentPosition.lat, currentPosition.lng, item.lat, item.lng);
            distanceHtml = `<span class="distance-badge">📍 ${dist}m</span>`;
        }

        const card = document.createElement('div');
        card.className = 'restaurant-card';
        card.innerHTML = `
            <div class="card-header">
                <div class="card-title">${item.name}</div>
                <div class="card-category" style="background-color: ${markerColors[item.category] || markerColors['기본']}20; color: ${markerColors[item.category] || markerColors['기본']}">
                    ${item.category}
                </div>
            </div>
            <div class="card-info">
                <span class="rating">★ ${item.rating} (${item.reviews})</span>
                <span>${item.priceLevel}</span>
                ${distanceHtml}
            </div>
            <div class="menu-highlight">
                대표 메뉴: ${item.menus[0].name} <strong>(${item.menus[0].price.toLocaleString()}원)</strong>
            </div>
        `;
        
        card.addEventListener('click', () => {
            openModal(item);
            map.flyTo([item.lat, item.lng], 17);
        });
        
        listContainer.appendChild(card);

        // Marker
        const marker = L.marker([item.lat, item.lng], { icon: createCustomIcon(item.category) }).addTo(map);
        marker.bindPopup(`
            <h3 style="color:${markerColors[item.category]}">${item.name}</h3>
            <p>${item.menus[0].name} (${item.menus[0].price.toLocaleString()}원) 등</p>
            ${distanceHtml ? `<p style="margin-top:4px">${distanceHtml}</p>` : ''}
        `);
        
        marker.on('click', () => {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            openModal(item);
        });

        markers.push(marker);
    });
}

function openModal(item) {
    document.getElementById('modalImage').src = item.image || 'https://loremflickr.com/400/300/food';
    document.getElementById('modalTitle').textContent = item.name;
    document.getElementById('modalCategory').textContent = item.category;
    document.getElementById('modalCategory').style.color = markerColors[item.category] || markerColors['기본'];
    
    // Multiple Menus
    const menuContainer = document.getElementById('modalMenuList');
    menuContainer.innerHTML = item.menus.map(m => `
        <li>
            <span class="m-name">${m.name}</span>
            <span class="m-price">${m.price.toLocaleString()}원</span>
        </li>
    `).join('');

    document.getElementById('modalFoodDesc').textContent = item.foodDescription;
    document.getElementById('modalCultureTip').textContent = item.cultureTip;
    
    // External Map Links
    const encodedName = encodeURIComponent("익산 " + item.name);
    document.getElementById('modalKakaoMap').href = `https://map.kakao.com/link/search/${encodedName}`;
    document.getElementById('modalNaverMap').href = `https://m.map.naver.com/search2/search.naver?query=${encodedName}`;
    
    document.getElementById('modalYoutube').href = item.youtubeLink;
    
    document.getElementById('detailsModal').classList.add('active');
}

document.getElementById('closeModal').addEventListener('click', () => {
    document.getElementById('detailsModal').classList.remove('active');
});

document.getElementById('detailsModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('detailsModal')) {
        document.getElementById('detailsModal').classList.remove('active');
    }
});

const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');

function filterData() {
    const searchTerm = searchInput.value.toLowerCase();
    const activeCategory = document.querySelector('.filter-btn.active').dataset.category;

    const filtered = restaurants.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm) || 
                              item.menus.some(m => m.name.toLowerCase().includes(searchTerm));
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    renderRestaurants(filtered);
}

searchInput.addEventListener('input', filterData);

filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        filterData();
    });
});

document.addEventListener('DOMContentLoaded', initMap);
