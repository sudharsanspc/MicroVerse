
const microorganismData = {
  air: [
    {
      name: "Influenza Virus",
      model: "influenza-virus.glb",
      type: "Virus",
      risk: "HARMFUL",
      riskClass: "danger",
      description: "Influenza is a respiratory virus that causes seasonal flu.",
      effects: "Can cause fever, cough, sore throat, body pain, headache and tiredness. Severe illness can occur in vulnerable people.",
      spread: "Mainly through respiratory droplets and particles released when an infected person coughs, sneezes or talks.",
      prevention: "Get recommended flu vaccination, wash hands, cover coughs and sneezes, improve ventilation and avoid close contact when sick.",
      habitat: "Human respiratory system and respiratory particles.",

      position: { x: -4, y: 1.8, z: -5 },
      scale: 0.6
    },

    {
      name: "Aspergillus",
      model: "aspergillus-fungus.glb",
      type: "Fungus",
      risk: "CAN BE HARMFUL IN SOME CASES",
      riskClass: "warning",
      description: "Aspergillus is a common environmental fungus found indoors and outdoors.",
      effects: "Many healthy people breathe in its spores without becoming ill. Some species can cause allergic reactions or lung infections, especially in people with weakened immune systems or lung disease.",
      spread: "People can develop infection by breathing in airborne spores. It does not normally spread from person to person.",
      prevention: "Avoid heavy exposure to dusty or mouldy environments. People at higher risk should follow medical advice to reduce exposure.",
      habitat: "Soil, decaying matter, dust and indoor or outdoor environments.",

      position: { x: 0, y: 1.8, z: -5 },
      scale: 0.6
    },

    {
      name: "Coronavirus",
      model: "coronavirus.glb",
      type: "Virus",
      risk: "HARMFUL",
      riskClass: "danger",
      description: "SARS-CoV-2 is the virus that causes COVID-19.",
      effects: "COVID-19 can cause fever, cough, tiredness and breathing difficulties. Some people may develop severe illness.",
      spread: "Mainly through respiratory particles released by infected people.",
      prevention: "Stay up to date with recommended vaccination, improve ventilation, maintain hand hygiene and follow public health guidance.",
      habitat: "Primarily infects cells in the human respiratory tract.",
      position: { x: 4, y: 1.8, z: -5 },
      scale: 0.7

    }
  ],

  water: [
    {
      name: "E. coli",
      model: "ecoli-bacteria.glb",
      type: "Bacterium",
      risk: "SOME STRAINS HARMFUL; MOST ARE HARMLESS",
      riskClass: "warning",
      description: "E. coli is a group of bacteria commonly found in the intestines of humans and animals.",
      effects: "Most strains are harmless. Certain strains can cause diarrhoea, stomach cramps and, in serious cases, complications affecting the kidneys.",
      spread: "Harmful strains can spread through contaminated food or water and contact with infected faecal material.",
      prevention: "Drink safe water, wash hands, wash produce and cook food thoroughly.",
      habitat: "Intestines of humans and animals; some strains may contaminate water and food."
    },

    {
      name: "Vibrio",
      model: "vibrio-models.glb",
      type: "Bacterium",
      risk: "VARIES BY SPECIES",
      riskClass: "warning",
      description: "Vibrio is a genus of bacteria commonly associated with aquatic and marine environments. The genus contains many different species.",
      effects: "Effects depend on the species. Some Vibrio species can cause foodborne or wound infections, while many environmental vibrios do not cause disease in people.",
      spread: "Certain disease-causing species may spread through contaminated seafood or water, or through exposure of wounds to contaminated coastal water.",
      prevention: "Use safe drinking water, cook seafood thoroughly, prevent cross-contamination in food preparation and protect open wounds when entering coastal or brackish water.",
      habitat: "Marine, coastal and brackish water environments."
    },

    {
      name: "Bacteriophage",
      model: "bacteriophage_1.glb",
      type: "Virus",
      risk: "GENERALLY HARMLESS TO HUMANS",
      riskClass: "safe",
      description: "A bacteriophage is a virus that infects specific bacteria.",
      effects: "It does not infect human cells. Some bacteriophages can destroy bacteria, including certain disease-causing bacteria.",
      spread: "Found wherever their bacterial hosts live, including water and soil.",
      prevention: "No specific human infection prevention is normally required for ordinary bacteriophages. This educational model does not represent every type of phage.",
      habitat: "Water, soil and other environments containing bacteria."
    }
  ],

  soil: [
    {
      name: "Aspergillus",
      model: "aspergillus-fungus.glb",
      type: "Fungus",
      risk: "CAN BE HARMFUL IN SOME CASES",
      riskClass: "warning",
      description: "Aspergillus is a common fungus found in soil and decaying organic matter.",
      effects: "Many people are not affected by its spores. Certain species can cause allergies or infections, especially in people with weakened immune systems or lung disease.",
      spread: "Exposure usually occurs by breathing in spores from the environment.",
      prevention: "Reduce exposure to mouldy or dusty areas, particularly if medically vulnerable.",
      habitat: "Soil, compost, decaying leaves and organic matter."
    },

    {
      name: "Bacillus subtilis",
      model: "bacillus-subtilis.glb",
      type: "Bacterium",
      risk: "GENERALLY LOW RISK; STRAIN AND CONTEXT MATTER",
      riskClass: "safe",
      description: "Bacillus subtilis is a rod-shaped, spore-forming bacterium commonly found in soil and associated with plant roots.",
      effects: "It is widely studied and used in biotechnology and enzyme production. It is generally considered low risk, although handling any microorganism should follow appropriate laboratory safety practices.",
      spread: "It persists in the environment partly through resistant spores and can be carried in soil and dust.",
      prevention: "For normal educational exploration, no special prevention is needed. In laboratory settings, follow the institution's biosafety and hygiene procedures.",
      habitat: "Soil, plant-root surroundings and decaying organic matter."
    },

    {
      name: "Fungus Model",
      model: "fungus-model.glb",
      type: "Fungus",
      risk: "UNKNOWN – SPECIES NOT IDENTIFIED",
      riskClass: "warning",
      description: "This is a general educational 3D representation of a fungus, not an identified species.",
      effects: "Health effects cannot be determined without identifying the species.",
      spread: "Different fungi spread through spores or other reproductive structures.",
      prevention: "Avoid inhaling visible mould or large amounts of dust. Do not handle unknown fungi.",
      habitat: "Fungi can grow in soil and decaying organic matter."
    }
  ]
};
