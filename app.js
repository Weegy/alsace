// Alsace Photo Tour App JavaScript

// Tour data
const tourData = {
  tour_date: "Sunday, August 10, 2025",
  total_stops: 8,
  total_distance: "155km",
  total_duration: "10.5 hours",
  start_time: "08:30",
  stops: [
    {
      id: 1,
      name: "Château du Haut-Koenigsbourg",
      time: "09:00-11:30",
      location: "D159, 67600 Orschwiller, France",
      apple_maps: "https://maps.apple.com/?address=D159,%2067600%20Orschwiller,%20France&ll=48.249444,7.344167",
      photo_spots: [
        "Castle exterior and approach views",
        "Donjon panoramic viewpoint (300 steps)",
        "Inner courtyards with medieval details",
        "Defensive walls and turrets",
        "Stone carvings and architectural elements"
      ],
      tips: [
        "Entrance fee: €12 adults",
        "Opens at 09:00 on Sunday",
        "Arrive early - parking fills quickly",
        "Wear comfortable shoes for 300 steps"
      ]
    },
    {
      id: 2,
      name: "Colmar - Petite Venise",
      time: "12:30-13:30",
      location: "Quai de la Poissonnerie, 68000 Colmar",
      apple_maps: "https://maps.apple.com/?address=Quai%20de%20la%20Poissonnerie,%2068000%20Colmar,%20France&ll=48.073889,7.358611",
      photo_spots: [
        "Colorful half-timbered houses along canal",
        "Water reflections (best at midday)",
        "Pink house with angels at #10",
        "Pont Rue des Écoles classic view",
        "Canal boat tours (background)"
      ],
      tips: [
        "Perfect midday lighting for colors",
        "Use polarizing filter for reflections",
        "Most iconic Alsace photo location"
      ]
    },
    {
      id: 3,
      name: "Colmar - Covered Market",
      time: "13:30-14:00",
      location: "13 Rue des Écoles, 68000 Colmar",
      apple_maps: "https://maps.apple.com/?address=13%20Rue%20des%20Écoles,%2068000%20Colmar,%20France&ll=48.073056,7.359444",
      photo_spots: [
        "Pont rue des Tanneurs bridge views",
        "19th-century market building exterior",
        "Riverside terraces and café settings",
        "Canal reflections from different angles"
      ],
      tips: [
        "Market closed Sundays but area photogenic",
        "Short stop - quick photos before old town"
      ]
    },
    {
      id: 4,
      name: "Colmar - Old Town",
      time: "14:00-15:00",
      location: "Place de l'Ancienne Douane, 68000 Colmar",
      apple_maps: "https://maps.apple.com/?address=Place%20de%20l'Ancienne%20Douane,%2068000%20Colmar,%20France&ll=48.077500,7.356944",
      photo_spots: [
        "Maison Pfister (1537) - Renaissance frescoes",
        "House of Heads - 111 carved grotesque faces",
        "Koifhus - Gothic customs house",
        "Place de l'Ancienne Douane square",
        "Schwendi Fountain"
      ],
      tips: [
        "Wide-angle lens for full building facades",
        "Look up for ornate upper-floor details",
        "Medieval and Renaissance architecture mix"
      ]
    },
    {
      id: 5,
      name: "Colmar - St. Martin Church",
      time: "15:00-15:30",
      location: "Place de la Cathédrale, 68000 Colmar",
      apple_maps: "https://maps.apple.com/?address=Place%20de%20la%20Cathédrale,%2068000%20Colmar,%20France&ll=48.077778,7.358056",
      photo_spots: [
        "Gothic church exterior and façade",
        "Cathedral square with buildings",
        "Stone Gothic details and flying buttresses",
        "Church interior (if open - no flash)"
      ],
      tips: [
        "Beautiful Gothic architecture",
        "Quick stop before driving to Mulhouse"
      ]
    },
    {
      id: 6,
      name: "Mulhouse - Place de la Réunion",
      time: "16:30-17:15",
      location: "Place de la Réunion, 68100 Mulhouse",
      apple_maps: "https://maps.apple.com/?address=Place%20de%20la%20Réunion,%2068100%20Mulhouse,%20France&ll=48.742222,7.339722",
      photo_spots: [
        "Temple Saint-Étienne - 97m bell tower",
        "Hôtel de Ville - 1552 painted façade",
        "Painted houses at #1, 2, 7, 9",
        "Fountain of the Halberdier",
        "Renaissance Rhenish architecture"
      ],
      tips: [
        "Afternoon light enhances painted colors",
        "Europe's oldest painted façade at city hall",
        "Heart of historic Mulhouse"
      ]
    },
    {
      id: 7,
      name: "Mulhouse - Street Art Walk",
      time: "17:15-18:00",
      location: "Rue de la Moselle, 68100 Mulhouse",
      apple_maps: "https://maps.apple.com/?address=Rue%20de%20la%20Moselle,%2068100%20Mulhouse,%20France&ll=48.744444,7.341389",
      photo_spots: [
        "Le M.U.R. - Monthly rotating art wall",
        "Vinie's mural - world-renowned 2021",
        "C215 mailboxes - 20+ painted boxes",
        "Jana & JS photorealistic portraits",
        "Various painted walls in old town"
      ],
      tips: [
        "Start at Le M.U.R. on Rue de la Moselle",
        "Walk to Rue de l'Arsenal for Vinie mural",
        "Hunt for C215 mailboxes throughout"
      ]
    },
    {
      id: 8,
      name: "Mulhouse - Graffitipolis",
      time: "18:00-19:00",
      location: "175 Avenue Robert Schuman, 68100 Mulhouse",
      apple_maps: "https://maps.apple.com/?address=175%20Avenue%20Robert%20Schuman,%2068100%20Mulhouse,%20France&ll=48.731944,7.355833",
      photo_spots: [
        "5-story parking garage with 60+ works",
        "Multiple styles: manga, photorealism",
        "Works by Oak Oak, Psychoze",
        "Each level different themes",
        "Unique urban art gallery concept"
      ],
      tips: [
        "Free pedestrian access",
        "Late afternoon light perfect for murals",
        "Kinépolis cinema parking lot",
        "Take stairs/elevator between levels"
      ]
    }
  ],
  equipment_checklist: [
    "Camera with charged batteries",
    "Wide-angle lens (14-24mm)",
    "50mm lens for details",
    "Polarizing filter",
    "Tripod for low light",
    "Multiple memory cards",
    "Phone with portable charger",
    "Weather protection",
    "Comfortable walking shoes"
  ]
};

// App state - stored in memory only (no localStorage per strict instructions)
let appState = {
  completedStops: new Set(),
  checkedPhotoSpots: new Set(),
  checkedEquipment: new Set(),
  expandedStops: new Set()
};

// DOM elements
let elements = {};

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
  initializeElements();
  updateCurrentTime();
  generateStopCards();
  generateEquipmentChecklist();
  bindEventHandlers();
  updateProgress();
  
  // Update time every minute
  setInterval(updateCurrentTime, 60000);
});

function initializeElements() {
  elements = {
    currentTime: document.getElementById('currentTime'),
    progressFill: document.getElementById('progressFill'),
    progressText: document.getElementById('progressText'),
    stopsContainer: document.getElementById('stopsContainer'),
    emergencyBtn: document.getElementById('emergencyBtn'),
    equipmentBtn: document.getElementById('equipmentBtn'),
    weatherBtn: document.getElementById('weatherBtn'),
    drivingBtn: document.getElementById('drivingBtn'),
    emergencyModal: document.getElementById('emergencyModal'),
    equipmentModal: document.getElementById('equipmentModal'),
    weatherModal: document.getElementById('weatherModal'),
    drivingModal: document.getElementById('drivingModal'),
    closeEmergency: document.getElementById('closeEmergency'),
    closeEquipment: document.getElementById('closeEquipment'),
    closeWeather: document.getElementById('closeWeather'),
    closeDriving: document.getElementById('closeDriving'),
    equipmentList: document.getElementById('equipmentList')
  };
}

function updateCurrentTime() {
  const now = new Date();
  const timeString = now.toLocaleTimeString('en-GB', { 
    hour: '2-digit', 
    minute: '2-digit',
    timeZone: 'Europe/Paris'
  });
  elements.currentTime.textContent = timeString;
}

function getCurrentStopStatus(stopId) {
  if (appState.completedStops.has(stopId)) {
    return 'completed';
  }
  
  // Determine current stop based on time
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentTime = currentHour * 60 + currentMinute;
  
  // Parse stop times and determine current stop
  for (let i = 0; i < tourData.stops.length; i++) {
    const stop = tourData.stops[i];
    const timeRange = stop.time.split('-');
    const startTime = parseTime(timeRange[0]);
    const endTime = parseTime(timeRange[1]);
    
    if (currentTime >= startTime && currentTime <= endTime && stop.id === stopId) {
      return 'current';
    }
  }
  
  return 'upcoming';
}

function parseTime(timeStr) {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
}

function generateStopCards() {
  const container = elements.stopsContainer;
  container.innerHTML = '';
  
  tourData.stops.forEach(stop => {
    const status = getCurrentStopStatus(stop.id);
    const isExpanded = appState.expandedStops.has(stop.id);
    
    const card = document.createElement('div');
    card.className = `stop-card ${status}${isExpanded ? ' expanded' : ''}`;
    card.dataset.stopId = stop.id;
    
    card.innerHTML = `
      <div class="stop-header" onclick="toggleStopDetails(${stop.id})">
        <div class="stop-title">
          <div class="stop-number">Stop ${stop.id}</div>
          <h3 class="stop-name">${stop.name}</h3>
          <div class="stop-time">${stop.time}</div>
        </div>
        <div class="stop-status">
          <div class="status-indicator ${status}"></div>
          <span class="expand-arrow">▼</span>
        </div>
      </div>
      
      <div class="stop-details">
        <button class="navigate-btn" onclick="navigateToStop('${stop.apple_maps}')">
          🗺️ Navigate with Apple Maps
        </button>
        
        <div class="photo-spots">
          <h4>📸 Photo Opportunities</h4>
          <div class="photo-checklist">
            ${stop.photo_spots.map((spot, index) => `
              <div class="checklist-item">
                <div class="checklist-checkbox ${appState.checkedPhotoSpots.has(`${stop.id}-${index}`) ? 'checked' : ''}" 
                     onclick="togglePhotoSpot(${stop.id}, ${index})"></div>
                <label class="checklist-label">${spot}</label>
              </div>
            `).join('')}
          </div>
        </div>
        
        <div class="tips">
          <h4>💡 Tips</h4>
          <ul class="tips-list">
            ${stop.tips.map(tip => `<li>${tip}</li>`).join('')}
          </ul>
        </div>
        
        <button class="complete-btn ${appState.completedStops.has(stop.id) ? 'completed' : ''}" 
                onclick="toggleStopComplete(${stop.id})" 
                ${appState.completedStops.has(stop.id) ? 'disabled' : ''}>
          ${appState.completedStops.has(stop.id) ? '✅ Completed' : '✅ Mark as Complete'}
        </button>
      </div>
    `;
    
    container.appendChild(card);
  });
}

function generateEquipmentChecklist() {
  const container = elements.equipmentList;
  container.innerHTML = '';
  
  tourData.equipment_checklist.forEach((item, index) => {
    const equipmentItem = document.createElement('div');
    equipmentItem.className = 'equipment-item';
    equipmentItem.innerHTML = `
      <div class="equipment-checkbox ${appState.checkedEquipment.has(index) ? 'checked' : ''}" 
           onclick="toggleEquipment(${index})"></div>
      <span>${item}</span>
    `;
    container.appendChild(equipmentItem);
  });
}

function toggleStopDetails(stopId) {
  if (appState.expandedStops.has(stopId)) {
    appState.expandedStops.delete(stopId);
  } else {
    appState.expandedStops.add(stopId);
  }
  
  const card = document.querySelector(`[data-stop-id="${stopId}"]`);
  card.classList.toggle('expanded');
}

function navigateToStop(mapsUrl) {
  window.open(mapsUrl, '_blank');
}

function togglePhotoSpot(stopId, spotIndex) {
  const spotKey = `${stopId}-${spotIndex}`;
  
  if (appState.checkedPhotoSpots.has(spotKey)) {
    appState.checkedPhotoSpots.delete(spotKey);
  } else {
    appState.checkedPhotoSpots.add(spotKey);
  }
  
  const checkbox = document.querySelector(`[data-stop-id="${stopId}"] .checklist-checkbox:nth-of-type(${spotIndex + 1})`);
  checkbox.classList.toggle('checked');
}

function toggleStopComplete(stopId) {
  if (!appState.completedStops.has(stopId)) {
    appState.completedStops.add(stopId);
    updateProgress();
    
    // Update the card appearance
    const card = document.querySelector(`[data-stop-id="${stopId}"]`);
    card.classList.remove('current', 'upcoming');
    card.classList.add('completed');
    
    // Update the button
    const button = card.querySelector('.complete-btn');
    button.textContent = '✅ Completed';
    button.classList.add('completed');
    button.disabled = true;
    
    // Update status indicator
    const indicator = card.querySelector('.status-indicator');
    indicator.className = 'status-indicator completed';
  }
}

function toggleEquipment(index) {
  if (appState.checkedEquipment.has(index)) {
    appState.checkedEquipment.delete(index);
  } else {
    appState.checkedEquipment.add(index);
  }
  
  const checkbox = document.querySelectorAll('.equipment-checkbox')[index];
  checkbox.classList.toggle('checked');
}

function updateProgress() {
  const completedCount = appState.completedStops.size;
  const totalCount = tourData.total_stops;
  const percentage = (completedCount / totalCount) * 100;
  
  elements.progressFill.style.width = `${percentage}%`;
  elements.progressText.textContent = `${completedCount} of ${totalCount} stops completed`;
}

function bindEventHandlers() {
  // Quick menu buttons
  elements.emergencyBtn.addEventListener('click', () => showModal('emergency'));
  elements.equipmentBtn.addEventListener('click', () => showModal('equipment'));
  elements.weatherBtn.addEventListener('click', () => showModal('weather'));
  elements.drivingBtn.addEventListener('click', () => showModal('driving'));
  
  // Modal close buttons
  elements.closeEmergency.addEventListener('click', () => hideModal('emergency'));
  elements.closeEquipment.addEventListener('click', () => hideModal('equipment'));
  elements.closeWeather.addEventListener('click', () => hideModal('weather'));
  elements.closeDriving.addEventListener('click', () => hideModal('driving'));
  
  // Close modals on backdrop click
  [elements.emergencyModal, elements.equipmentModal, elements.weatherModal, elements.drivingModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.add('hidden');
      }
    });
  });
  
  // Close modals on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideAllModals();
    }
  });
}

function showModal(type) {
  hideAllModals();
  const modal = elements[`${type}Modal`];
  modal.classList.remove('hidden');
}

function hideModal(type) {
  const modal = elements[`${type}Modal`];
  modal.classList.add('hidden');
}

function hideAllModals() {
  [elements.emergencyModal, elements.equipmentModal, elements.weatherModal, elements.drivingModal].forEach(modal => {
    modal.classList.add('hidden');
  });
}

// Global functions for inline event handlers
window.toggleStopDetails = toggleStopDetails;
window.navigateToStop = navigateToStop;
window.togglePhotoSpot = togglePhotoSpot;
window.toggleStopComplete = toggleStopComplete;
window.toggleEquipment = toggleEquipment;