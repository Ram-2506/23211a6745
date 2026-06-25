const { getDepots, getVehicles } = require("../services/apiService");
const knapsack = require("../services/knapsackService");
const Log = require("../config/logger");

async function scheduleVehicles(req, res) {
    try {
        await Log(
            "backend",
            "info",
            "controller",
            "Vehicle scheduling started"
        );

        const depots = await getDepots();
        const vehicles = await getVehicles();

        let result = [];

        for (const depot of depots) {
            const schedule = knapsack(
                vehicles,
                depot.MechanicHours
            );

            result.push({
                DepotID: depot.ID,
                MechanicHours: depot.MechanicHours,
                TotalImpact: schedule.totalImpact,
                SelectedVehicles: schedule.selectedVehicles.map(
                    vehicle => vehicle.TaskID
                )
            });
        }

        await Log(
            "backend",
            "info",
            "controller",
            "Vehicle scheduling completed"
        );

        res.status(200).json(result);

    } catch (err) {

        await Log(
            "backend",
            "error",
            "controller",
            err.message
        );

        res.status(500).json({
            error: err.message
        });
    }
}

module.exports = {
    scheduleVehicles
};