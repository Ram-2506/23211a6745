function knapsack(vehicles, maxHours) {
    const n = vehicles.length;

    const dp = Array.from({ length: n + 1 }, () =>
        Array(maxHours + 1).fill(0)
    );

    
    for (let i = 1; i <= n; i++) {
        const duration = vehicles[i - 1].Duration;
        const impact = vehicles[i - 1].Impact;

        for (let h = 0; h <= maxHours; h++) {
            if (duration <= h) {
                dp[i][h] = Math.max(
                    impact + dp[i - 1][h - duration],
                    dp[i - 1][h]
                );
            } else {
                dp[i][h] = dp[i - 1][h];
            }
        }
    }

    
    let selectedVehicles = [];
    let h = maxHours;

    for (let i = n; i > 0; i--) {
        if (dp[i][h] !== dp[i - 1][h]) {
            selectedVehicles.push(vehicles[i - 1]);
            h -= vehicles[i - 1].Duration;
        }
    }

    selectedVehicles.reverse();

    return {
        totalImpact: dp[n][maxHours],
        selectedVehicles
    };
}

module.exports = knapsack;