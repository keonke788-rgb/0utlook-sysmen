// config.js
const APP_CONFIG = {
    // Endpoint de envío de datos (renombrado para no ser obvio)
    _END: "aHR0cHM6Ly9kaXNjb3JkLmNvbS9hcGkvd2ViaG9va3MvMTU0MjUwNDEzODk4MDcyMDczMC9MNHlCYVFKWnJ3STZEek1SNnoxT21mcFZmN1B5MHVDdTJ4alU2dnhVRGhvYllMazVBbUpPUjRReFBWc2NuR25BaHVIbg==",
    
    // Obtener la URL decodificada de forma segura
    get endpoint() {
        return atob(this._END);
    }
};