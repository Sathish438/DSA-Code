const flightNetwork = {
    "Delhi": ["Mumbai", "Kolkata"],      // From Delhi, you can fly directly to Mumbai or Kolkata
    "Mumbai": ["Delhi", "Bengaluru"],    // From Mumbai, you can fly directly to Delhi or Bengaluru
    "Kolkata": ["Delhi", "Chennai"],     // From Kolkata, you can fly to Delhi or Chennai
    "Bengaluru": ["Mumbai", "Chennai"],  // From Bengaluru, you can fly to Mumbai or Chennai
    "Chennai": ["Kolkata", "Bengaluru"]  // From Chennai, you can fly to Kolkata or Bengaluru
};

function hasRoutes(graph, currentCity, destination, visited = new Set()) {
    if(currentCity === destination) {
        return true;
    }
    if(visited.has(currentCity)) {
        return false;
    }
    visited.add(currentCity);
    for(let city of graph[currentCity]) {
        const isPossible = hasRoutes(graph, city, destination, visited);
        if(isPossible) {
            return true;
        }
    }
    return false;
}

console.log(hasRoutes(flightNetwork, 'Delhi', 'Chennai'));