const flightNetwork = {
    "Delhi": ["Mumbai", "Kolkata"],      // From Delhi, you can fly directly to Mumbai or Kolkata
    "Mumbai": ["Delhi", "Bengaluru"],    // From Mumbai, you can fly directly to Delhi or Bengaluru
    "Kolkata": ["Delhi", "Chennai"],     // From Kolkata, you can fly to Delhi or Chennai
    "Bengaluru": ["Mumbai", "Chennai"],  // From Bengaluru, you can fly to Mumbai or Chennai
    "Chennai": ["Kolkata", "Bengaluru"]  // From Chennai, you can fly to Kolkata or Bengaluru
};

function shortestPathBFS(graph, start, destination) {
    const queue = [[start, 0]];
    const visited = new Set([start]);
    while(queue.length > 0) {
        const [currentCity, distance] = queue.shift();
        if(currentCity === destination) {
            return distance;
        }
        for(let city of graph[currentCity]) {
            if(!visited.has(city)) {
                visited.add(city);
                queue.push([city, distance + 1]);
            }
        }
    }
}

console.log(shortestPathBFS(flightNetwork, 'Delhi', 'Bengaluru'));

function canFinish(numCourses, prerequisites) {
    const adjList = {};
    const inDegree = new Array(numCourses).fill(0);
    for(let i=0; i<numCourses; i++) {
        adjList[i] = [];
    }
    for(const [course, prerequisite] of prerequisites) {
        adjList[prerequisite].push(course);
        inDegree[course]++;
    }
    const queue = [];
    for(let i=0; i<numCourses; i++) {
        if(inDegree[i] === 0) {
            queue.push(i);
        }
    }
    console.log(queue, adjList)
    let completedCourses = 0
    while(queue.length > 0) {
        const completed = queue.shift();
        completedCourses++;
        for(const neighbor of adjList[completed]) {
            inDegree[neighbor]--;
            if(inDegree[neighbor] === 0) {
                queue.push(neighbor);
            }
        }
    }
    return completedCourses === numCourses;
}


const numCourses = 4;
const prerequisites = [[1, 0], [2, 0], [3, 1], [3, 2]]

console.log(canFinish(numCourses, prerequisites))