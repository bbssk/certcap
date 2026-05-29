const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {

    const { Shipments, Packages } = this.entities;

    const RATES = { Air: 15, Sea: 5, Rail: 8 };

    this.after('READ', Shipments, async (shipments) => {
        const list = Array.isArray(shipments) ? shipments : [shipments];

        for (const shipment of list) {
            // If packages were not expanded, fetch them manually
            if (!shipment.packages) {
                shipment.packages = await SELECT.from(Packages)
                    .where({ parent_ID: shipment.ID });
            }
            for (let i = 0; i < shipment.packages.length; i++) {
                shipment.packages[i].weight = Number(shipment.packages[i].weight);
            }

            const pkgs = shipment.packages ?? [];
            const totalWeight = pkgs.reduce((sum, p) => sum + (p.weight ?? 0), 0);
            const rate = RATES[shipment.mode] ?? 0;

            shipment.totalWeight = Math.round(totalWeight * 100) / 100;
            shipment.shippingFee = Math.round(totalWeight * rate * 100) / 100;
        }
    });

});