// Electric motorbike guides. Figures in rupiah are illustrative examples only.
export const ELECTRIC_LESSONS = [
  {
    id: 'battery-degradation-warranty',
    title: 'Battery Degradation and Warranty Limits on Electric Motorbikes',
    summary: 'Every lithium battery loses capacity. Learn how to read warranty percentages, track your pack health, and protect the battery to get more years out of it.',
    category: 'electric',
    minutes: 10,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'What degradation looks like in daily use',
        paragraphs: [
          'Degradation is the slow loss of usable capacity. A pack that once gave 100 km per charge may later give 80 km, even though nothing is visibly wrong. The loss is gradual and often unnoticed until a route that used to be easy suddenly needs a mid-trip charge. Most of it comes from charge cycles, heat, and time spent at very high or very low charge.',
          'Expect some loss in every battery. The question is whether the pack keeps enough capacity for your daily route for the years you plan to own the bike.',
        ],
      },
      {
        heading: 'Reading the warranty fine print',
        paragraphs: [
          'Many warranties promise that the battery will keep a minimum percentage of its original capacity, such as 70 or 80 percent, within a set number of years or kilometers. Read whether the warranty counts years, cycles, or distance, and whether it applies to the battery alone or the whole controller and charger.',
          'Also check the exclusions. Damage from water entry, a non-approved charger, or a modified battery may void the cover. Keep the charger and the battery serial number with the warranty card, and photograph both at purchase.',
        ],
      },
      {
        heading: 'Habits that slow down capacity loss',
        paragraphs: [
          'Avoid leaving the battery at full charge or near empty for long periods. For many lithium packs, a storage level around 40 to 60 percent is kinder during a long parking break. Charge in shade or cool air, and avoid fast charging every day unless you truly need it.',
          'Keep the pack out of direct sun and away from heat sources. Good habits will not stop aging, but they can make a real difference over three to five years.',
        ],
      },
      {
        heading: 'Tracking your own pack health',
        paragraphs: [
          'Record the distance you ride on a full charge once a month, using the same route and the same riding style. A steady drop over time is the clearest sign of degradation. Many bikes show battery health in their app or display, so note that figure too. Compare the trend, not a single reading.',
          'If the trend falls faster than the warranty promises, contact the seller in writing and keep the evidence. A clear log makes a warranty claim much easier to discuss.',
        ],
      },
      {
        heading: 'Calendar aging still happens while parked',
        paragraphs: [
          'Lithium packs age even when they are not ridden. A bike parked for six months can lose more capacity than one used lightly every week, because time and storage charge level both count. Before a long break, note the battery level, set it to the storage range, and plan a short ride or top-up every few weeks to keep the pack in a healthy range.',
          'Keep the bike and charger somewhere dry, shaded, and moderate in temperature. A covered spot away from direct afternoon sun is usually better for the pack than a closed space that traps heat.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does a battery lose capacity if I do not ride it?',
        a: 'Yes, slowly, especially at high or very low charge. Store it at a moderate level and check it every couple of months if the bike sits for long periods.',
      },
      {
        q: 'Is fast charging bad for the battery?',
        a: 'It can add heat and stress. Occasional fast charging is usually fine, but daily fast charging often shortens pack life. Use the slow charger for routine charging when you can.',
      },
    ],
  },
  {
    id: 'charging-cost-vs-petrol',
    title: 'Charging Cost per Kilometer vs Petrol: The Honest Comparison',
    summary: 'Electric running costs are lower, but only if you count the right things. Learn how to compare electricity and petrol per kilometer, including battery wear.',
    category: 'electric',
    minutes: 9,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'The simple energy calculation',
        paragraphs: [
          'Start with the energy the bike uses per 100 km, which is printed in the specification or measured on your own trips. Multiply it by the cost of electricity per kWh on your tariff. For example, if the bike uses 2.5 kWh per 100 km and electricity costs Rp 1,500 per kWh, the energy cost is Rp 3,750 per 100 km, or about Rp 38 per km.',
          'Compare that to petrol. If the bike uses 2.2 liters per 100 km and petrol costs Rp 10,000 per liter, the cost is Rp 2,200 per 100 km, or about Rp 22 per km. On energy alone, petrol looks cheaper in this example, so the decision depends on more than the fuel line.',
        ],
      },
      {
        heading: 'Where the electric advantage comes from',
        paragraphs: [
          'Electric bikes usually cost much less in service. There are no oil changes, spark plugs, or air filters to replace, and regenerative braking can reduce brake pad wear. Over a year of heavy use, the service difference can exceed the energy difference. Include that saving in the comparison.',
          'Charging at home may also cost less if your tariff is favorable, or if you charge at off-peak hours. Check your electricity bill for the real per-kWh cost, including fixed charges, rather than guessing.',
        ],
      },
      {
        heading: 'Add battery wear to the comparison',
        paragraphs: [
          'A fair comparison includes the cost of the battery spread over its life. If a pack costs Rp 12,000,000 and gives 40,000 km of useful range before replacement, that is about Rp 300 per km. That is far more than the energy cost, which is why the battery is the real money question for electric bikes.',
          'Battery prices vary widely by model and by whether the pack is removable. Use a realistic life estimate, and treat any figure as a planning number rather than a promise.',
        ],
      },
      {
        heading: 'A decision table you can build in an hour',
        paragraphs: [
          'Make two columns, one for petrol and one for electric. Add the energy cost per km, service cost per km, tire cost per km, insurance per km, and the battery reserve per km. Then compare the totals at your yearly mileage. The result is usually clearer than any single advertised figure.',
        ],
      },
      {
        heading: 'Time-of-use tariffs and charger losses',
        paragraphs: [
          'Some electricity tariffs cost less during off-peak hours. If your provider offers a time-of-use plan, schedule charging overnight and recalculate the cost per kilometer using that rate. A tariff change can move the running cost more than a change in riding style does.',
          'Include charger losses too. Not every unit drawn from the wall reaches the battery. Measure the real figure by reading the meter before and after a full charge, then divide the energy used by the kilometers ridden. Your own measured number is more useful than any advertised efficiency.',
        ],
      },
    ],
    faq: [
      {
        q: 'Are electric bikes always cheaper to run?',
        a: 'Not always. Energy may cost similar or more depending on your tariff and efficiency, but service savings and fewer wear parts often tip the total in favor of electric for heavy riders.',
      },
      {
        q: 'Should I count the time spent charging?',
        a: 'Yes if it matters to your routine. Charging time is a real cost when you need the bike at a fixed time every day.',
      },
    ],
  },
  {
    id: 'electric-bike-insurance-gaps',
    title: 'Insuring an Electric Motorbike: The Battery Gaps Standard Policies Miss',
    summary: 'A standard motorbike policy may not cover the battery, charger, or software the way you expect. Learn what to check before you renew.',
    category: 'electric',
    minutes: 9,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'Why the battery changes the insurance',
        paragraphs: [
          'On an electric bike, the battery can be the most valuable single part, and it is expensive to replace. A standard policy that uses an agreed value for the whole bike may not reflect the true value of the pack. If the pack is damaged in a crash or a flood, the claim can be far below the replacement cost.',
          'Ask the insurer whether the battery is included in the sum insured, whether it has a separate limit, and whether it is covered for fire or water damage.',
        ],
      },
      {
        heading: 'Charger, cables, and accessories',
        paragraphs: [
          'The charger and charging cable are often treated as accessories with low limits. If they are stolen, a policy may pay only a small sublimit, even though a replacement charger can cost a meaningful amount. List each accessory with its value at renewal, and keep the receipts.',
          'Check whether a theft claim requires the charger to be locked with the bike or stored indoors. Some policies impose conditions that are easy to overlook.',
        ],
      },
      {
        heading: 'Software, connectivity, and theft tracking',
        paragraphs: [
          'Some electric bikes rely on an app, a GPS module, or a remote lock. If these parts fail or are removed, the insurer may ask for proof that the security system was active. Keep the device details, and make sure the app account is in your name so you can prove ownership.',
          'If the bike has tracking, check whether the insurer gives a discount for installed security. Ask for the discount in writing.',
        ],
      },
      {
        heading: 'Checklist before renewal',
        paragraphs: [
          'Confirm the battery value and whether it is separately insured. Confirm the charger, cables, and mounts are listed. Confirm the rules for fire, flood, and water damage. Confirm the sublimits for accessories, and whether the policy follows the battery if you sell the bike or swap the pack.',
        ],
      },
      {
        heading: 'Flood risk where the bike is charged',
        paragraphs: [
          'Many electric bikes are charged in a parking area that can flood during heavy rain. Ask whether water damage to the battery or charger is covered when the bike is parked in a flood-prone spot, and whether charging indoors is a condition of the policy. Some policies exclude damage from standing water unless the bike was kept in a specified location.',
          'Photograph the charging setup, including the outlet, the cable route, and the mounting point, and keep the photos with your policy papers. Clear evidence of a safe setup helps if the claim is checked later.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does the battery warranty replace insurance?',
        a: 'No. A battery warranty usually covers manufacturing defects or capacity loss under set conditions. Insurance covers accidents, theft, and certain damage. You may need both.',
      },
      {
        q: 'What if the battery is removable and I swap packs?',
        a: 'Tell the insurer about every pack you use. A pack that is not declared may not be covered, even if it is the one installed when the claim happens.',
      },
    ],
  },
  {
    id: 'maintenance-that-still-matters',
    title: 'Electric Bike Maintenance That Still Matters: Brakes, Tires, and Suspension',
    summary: 'Electric bikes skip oil changes but still need careful checks. Learn the parts that wear, the signs to watch for, and a simple schedule.',
    category: 'electric',
    minutes: 8,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'Why no oil does not mean no service',
        paragraphs: [
          'An electric motor has few moving parts, but the rest of the bike works the same way as any motorbike. Tires, brake pads, brake fluid, chain or belt, bearings, suspension, and lights all wear. Skipping these checks because the bike is electric is a common mistake, and it can be dangerous.',
          'Regenerative braking reduces pad wear, but it does not remove the need for inspection. Pads can still glaze or corrode if the bike sits wet.',
        ],
      },
      {
        heading: 'Parts to inspect every month',
        paragraphs: [
          'Check tire pressure with the tires cold, look for cracks and uneven wear, and inspect the brake fluid level if the bike has hydraulic brakes. Check the chain or belt tension, and listen for grinding from the bearings or the drive unit. Look for loose bolts on the mounts and the mirrors.',
          'Electric bikes are often heavier than petrol bikes of the same size. That extra weight wears tires faster, so monthly pressure checks matter even more.',
        ],
      },
      {
        heading: 'Water, cleaning, and the electrical system',
        paragraphs: [
          'Avoid high-pressure washing on the battery compartment, connectors, and the motor housing. Dry the connectors after rain, and check for corrosion on the charging port. Water in the connectors can cause faults that look like battery problems.',
          'If the bike has a fault code, write it down before you restart it, and ask the workshop for the code meaning. A clear code helps the technician fix the cause instead of replacing parts by guesswork.',
        ],
      },
      {
        heading: 'A simple yearly budget',
        paragraphs: [
          'As an example, planning for tires, brake pads, a brake fluid change, and general inspection may come to about Rp 900,000 to Rp 1,500,000 a year for a moderately used electric bike. That is usually less than a petrol bike, but it is not zero. Put the amount into your repair fund each month.',
        ],
      },
      {
        heading: 'Firmware updates belong in the service log',
        paragraphs: [
          'Many electric bikes receive firmware updates that change range, braking feel, or charging behavior. Record each update with its date and version number, and ask the workshop to note it on the service log. If a fault appears after an update, that record makes the cause much easier to trace and supports any warranty discussion.',
          'Ask the seller whether updates are free, and whether they can be done through the app or require a workshop visit. A setting lost after a change of workshop can leave the bike without features you paid for, so keep a note of the settings you rely on.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do electric motorbikes need an oil change?',
        a: 'No, the motor does not use engine oil. However, if the bike has a gearbox or a drive with oil, follow the manufacturer schedule for that part.',
      },
      {
        q: 'Can I wash my electric bike with a hose?',
        a: 'Use a gentle hose and avoid direct spray on sealed connectors, the charging port, and the motor housing. Dry the bike afterward and check for water in the lights.',
      },
    ],
  },
  {
    id: 'battery-replacement-plan',
    title: 'Planning the Battery Replacement Before It Hits Your Wallet',
    summary: 'A replacement pack can cost a large part of the bike\'s value. Learn how to plan the saving, judge when to replace, and compare options fairly.',
    category: 'electric',
    minutes: 10,
    updated: '2026-12-08',
    sections: [
      {
        heading: 'When a battery is truly due for replacement',
        paragraphs: [
          'Replacement is not always needed the moment the range drops. Judge the pack by how well it serves your real route. If you still complete your daily trip with a safe margin, the pack may have years of use left. If you need a charge in the middle of a regular route, or the bike shuts down under load, it is closer to the end.',
          'Ask a technician to test the pack, and ask for the capacity and cell balance readings. A test is cheaper than a wrong replacement.',
        ],
      },
      {
        heading: 'Building a battery reserve',
        paragraphs: [
          'Set a monthly reserve as soon as you buy the bike. If a replacement pack will cost Rp 10,000,000 in about four years, the monthly reserve is about Rp 208,000 for 48 months. That amount may feel large, but it is far easier than facing the bill all at once.',
          'Keep the reserve in a separate account, and do not use it for daily spending. If the pack lasts longer than expected, the saved money can go toward a bike upgrade or to your general savings.',
        ],
      },
      {
        heading: 'Comparing replacement options',
        paragraphs: [
          'Compare an original pack, a compatible third-party pack, and a battery-swap subscription if one is available in your area. Check the warranty, the expected capacity, the weight, and the charger compatibility. A cheaper pack can cost more over time if it degrades faster or voids the warranty.',
          'Ask the seller for written figures on cycle life and warranty conditions. Compare those numbers with your daily mileage, not with a general promise.',
        ],
      },
      {
        heading: 'Selling the bike with a battery in mind',
        paragraphs: [
          'Buyers of used electric bikes ask first about the battery. Keep the health log, the charger, the warranty card, and any test results. A clear report can support a fair price, and it reduces the buyer\'s fear of a surprise replacement cost.',
        ],
      },
      {
        heading: 'Matching the new pack to the bike, not just the range',
        paragraphs: [
          'When replacing a pack, check voltage, connector type, and physical size before you think about capacity. A larger pack may not fit the enclosure, and it may exceed what the controller and charger can handle. Ask the technician to confirm compatibility in writing, and check the weight, because a heavier pack changes handling and braking.',
          'Consider whether a smaller, lighter pack would serve your real route. For a short daily commute, the cheapest suitable pack can be a better decision than the largest one on offer, because you pay for capacity you rarely use.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is it better to wait for the battery to fail?',
        a: 'Waiting often means an unplanned expense and lost use of the bike. Testing the pack regularly and planning a reserve gives you a calmer choice.',
      },
      {
        q: 'Can a third-party battery void my warranty?',
        a: 'It can, depending on the manufacturer terms. Read the warranty conditions before you buy a non-original pack.',
      },
    ],
  },
];
