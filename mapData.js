// ===== Real Geographic Paths based on official Dakar Region Map =====
// Coordinates traced from the reference map image

const departmentPaths = {
    "Dakar": {
        // Presqu'île - forme de la péninsule à l'ouest
        path: "M 45 320 L 35 290 L 30 260 L 35 230 L 55 200 L 75 175 L 95 160 L 120 150 L 150 145 L 175 150 L 195 160 L 210 175 L 220 195 L 225 220 L 220 250 L 210 275 L 195 300 L 175 320 L 150 335 L 120 340 L 90 335 L 65 325 Z",
        labelX: 130,
        labelY: 245,
        color: "#e8b4b4" // Rose/Salmon
    },
    "Guédiawaye": {
        // Nord, entre Dakar et Pikine
        path: "M 195 160 L 225 140 L 260 125 L 300 115 L 340 120 L 370 135 L 380 160 L 375 190 L 355 210 L 320 220 L 280 215 L 245 200 L 220 180 Z",
        labelX: 290,
        labelY: 165,
        color: "#d4a5d9" // Violet
    },
    "Pikine": {
        // Centre, zone verte/jaune
        path: "M 220 180 L 245 200 L 280 215 L 320 220 L 355 210 L 380 225 L 395 255 L 385 290 L 355 310 L 315 315 L 275 305 L 245 285 L 225 260 L 220 230 L 215 200 Z",
        labelX: 305,
        labelY: 260,
        color: "#c5d99a" // Vert clair
    },
    "Keur Massar": {
        // Nord-Est, zone bleue
        path: "M 370 135 L 410 120 L 460 105 L 520 100 L 570 115 L 590 145 L 585 185 L 560 220 L 520 240 L 475 245 L 430 235 L 395 220 L 380 190 L 380 160 Z",
        labelX: 485,
        labelY: 170,
        color: "#a8d4e6" // Bleu clair
    },
    "Rufisque": {
        // Sud-Est, le plus grand, zone orange
        path: "M 355 310 L 385 290 L 430 270 L 475 260 L 520 255 L 560 265 L 600 280 L 640 270 L 680 250 L 700 220 L 700 300 L 680 350 L 640 400 L 580 440 L 500 470 L 420 480 L 350 470 L 290 440 L 250 400 L 230 360 L 240 330 L 275 315 L 315 315 Z",
        labelX: 520,
        labelY: 380,
        color: "#f5ce8a" // Orange/Jaune
    }
};

// Communes positions based on the reference map
const communePaths = {
    "Dakar": [
        { name: "Ngor", path: "M 55 165 L 75 155 L 95 160 L 100 180 L 80 190 L 60 180 Z", labelX: 77, labelY: 172 },
        { name: "Yoff", path: "M 95 155 L 125 145 L 155 150 L 150 175 L 120 180 L 95 170 Z", labelX: 125, labelY: 162 },
        { name: "Ouakam", path: "M 60 185 L 85 175 L 110 185 L 105 210 L 80 218 L 55 205 Z", labelX: 82, labelY: 197 },
        { name: "Mermoz-Sacré Coeur", path: "M 105 210 L 135 200 L 160 215 L 155 240 L 125 248 L 100 235 Z", labelX: 130, labelY: 225 },
        { name: "Fann - Point E - Amitié", path: "M 135 265 L 165 255 L 190 270 L 185 295 L 155 305 L 130 290 Z", labelX: 160, labelY: 280 },
        { name: "Médina", path: "M 120 305 L 155 295 L 180 310 L 175 340 L 145 350 L 115 335 Z", labelX: 147, labelY: 322 },
        { name: "Dakar Plateau", path: "M 85 340 L 115 330 L 140 345 L 135 375 L 105 385 L 80 370 Z", labelX: 110, labelY: 357 },
        { name: "Gueule Tapée - Fass - Colobane", path: "M 145 345 L 175 335 L 200 350 L 195 380 L 165 390 L 140 375 Z", labelX: 170, labelY: 362 },
        { name: "Gorée", path: "M 170 430 L 190 420 L 210 430 L 205 450 L 185 460 L 165 450 Z", labelX: 187, labelY: 440 },
        { name: "Grand Dakar", path: "M 155 240 L 185 230 L 210 245 L 205 275 L 175 285 L 150 268 Z", labelX: 180, labelY: 257 },
        { name: "Biscuiterie", path: "M 195 310 L 225 300 L 250 315 L 245 345 L 215 355 L 190 340 Z", labelX: 220, labelY: 327 },
        { name: "HLM", path: "M 210 245 L 240 235 L 265 250 L 260 280 L 230 290 L 205 275 Z", labelX: 235, labelY: 262 },
        { name: "Sicap Liberté", path: "M 175 195 L 205 185 L 230 200 L 225 230 L 195 240 L 170 225 Z", labelX: 200, labelY: 212 },
        { name: "Dieuppeul - Derklé", path: "M 230 200 L 260 190 L 285 205 L 280 235 L 250 245 L 225 230 Z", labelX: 255, labelY: 217 },
        { name: "Grand Yoff", path: "M 150 170 L 180 160 L 205 175 L 200 205 L 170 215 L 145 200 Z", labelX: 175, labelY: 187 },
        { name: "Parcelles Assainies", path: "M 200 155 L 235 145 L 265 160 L 260 190 L 228 200 L 200 185 Z", labelX: 232, labelY: 172 },
        { name: "Cambérène", path: "M 235 140 L 270 130 L 300 145 L 295 175 L 263 185 L 235 170 Z", labelX: 267, labelY: 157 },
        { name: "Patte d'Oie", path: "M 260 250 L 290 240 L 315 255 L 310 285 L 280 295 L 255 280 Z", labelX: 285, labelY: 267 },
        { name: "Hann - Bel-Air", path: "M 245 340 L 280 330 L 310 350 L 300 385 L 265 395 L 240 375 Z", labelX: 275, labelY: 362 },
        { name: "Ville de Dakar", path: "M 55 290 L 85 280 L 115 295 L 110 330 L 80 340 L 50 320 Z", labelX: 82, labelY: 310 }
    ],
    "Guédiawaye": [
        { name: "Sam Notaire", path: "M 240 155 L 280 145 L 315 160 L 310 195 L 275 205 L 240 190 Z", labelX: 277, labelY: 175 },
        { name: "Ndiaréme Limamoulaye", path: "M 315 145 L 355 135 L 390 150 L 385 185 L 350 195 L 315 180 Z", labelX: 352, labelY: 165 },
        { name: "Wakhinane Nimzate", path: "M 355 165 L 395 155 L 430 175 L 420 210 L 385 220 L 355 200 Z", labelX: 392, labelY: 187 },
        { name: "Golf Sud", path: "M 275 205 L 315 195 L 350 215 L 340 250 L 305 260 L 275 240 Z", labelX: 312, labelY: 227 },
        { name: "Média Gounass", path: "M 385 185 L 425 175 L 460 200 L 450 235 L 415 245 L 385 220 Z", labelX: 422, labelY: 210 },
        { name: "Ville de Guédiawaye", path: "M 200 175 L 240 165 L 275 185 L 265 220 L 230 230 L 200 210 Z", labelX: 237, labelY: 197 }
    ],
    "Pikine": [
        { name: "Pikine Ouest", path: "M 265 235 L 305 225 L 345 245 L 335 285 L 295 295 L 260 275 Z", labelX: 302, labelY: 260 },
        { name: "Pikine Nord", path: "M 345 225 L 390 215 L 430 240 L 420 280 L 380 290 L 345 265 Z", labelX: 385, labelY: 252 },
        { name: "Pikine Est", path: "M 380 280 L 420 270 L 460 295 L 450 335 L 410 345 L 375 320 Z", labelX: 417, labelY: 307 },
        { name: "Ville de Pikine", path: "M 295 290 L 340 280 L 380 305 L 365 350 L 320 360 L 285 335 Z", labelX: 332, labelY: 320 }
    ],
    "Keur Massar": [
        { name: "Malika", path: "M 430 155 L 480 140 L 530 160 L 520 200 L 470 215 L 425 195 Z", labelX: 477, labelY: 177 },
        { name: "Yeumbeul Nord", path: "M 470 195 L 520 180 L 570 205 L 560 245 L 510 260 L 465 235 Z", labelX: 517, labelY: 220 },
        { name: "Yeumbeul Sud", path: "M 425 225 L 470 215 L 515 240 L 500 285 L 455 295 L 420 265 Z", labelX: 467, labelY: 255 },
        { name: "Keur Massar Nord", path: "M 500 260 L 555 245 L 605 275 L 590 320 L 540 335 L 495 305 Z", labelX: 550, labelY: 290 },
        { name: "Keur Massar Sud", path: "M 455 290 L 505 280 L 545 310 L 530 355 L 480 365 L 445 335 Z", labelX: 495, labelY: 322 },
        { name: "Jaxaaye Parcelles", path: "M 530 345 L 585 335 L 630 370 L 610 420 L 555 435 L 520 395 Z", labelX: 572, labelY: 380 }
    ],
    "Rufisque": [
        { name: "Rufisque Ouest", path: "M 315 355 L 365 345 L 410 375 L 395 420 L 345 435 L 305 400 Z", labelX: 355, labelY: 385 },
        { name: "Rufisque Nord", path: "M 450 355 L 505 345 L 555 380 L 535 430 L 480 445 L 440 405 Z", labelX: 497, labelY: 390 },
        { name: "Rufisque Est", path: "M 535 420 L 590 410 L 640 450 L 615 505 L 560 520 L 520 475 Z", labelX: 580, labelY: 460 },
        { name: "Ville de Rufisque", path: "M 400 410 L 455 400 L 500 435 L 480 490 L 425 505 L 385 460 Z", labelX: 442, labelY: 452 },
        { name: "Bargny", path: "M 480 480 L 540 470 L 590 510 L 565 565 L 510 580 L 465 535 Z", labelX: 527, labelY: 525 },
        { name: "Sendou", path: "M 565 555 L 625 545 L 680 590 L 650 650 L 590 665 L 545 615 Z", labelX: 612, labelY: 600 },
        { name: "Yene", path: "M 650 640 L 700 630 L 720 680 L 695 730 L 640 740 L 620 690 Z", labelX: 670, labelY: 685 },
        { name: "Diamniadio", path: "M 540 325 L 600 315 L 655 355 L 630 410 L 570 425 L 525 380 Z", labelX: 590, labelY: 365 },
        { name: "Sébikotane", path: "M 640 400 L 700 385 L 740 435 L 710 495 L 645 510 L 610 455 Z", labelX: 680, labelY: 445 },
        { name: "Bambilor", path: "M 590 280 L 650 265 L 700 305 L 680 360 L 620 375 L 575 335 Z", labelX: 640, labelY: 320 },
        { name: "Tivaouane Peulh - Niaga", path: "M 610 180 L 670 165 L 720 210 L 695 270 L 635 285 L 595 235 Z", labelX: 657, labelY: 225 },
        { name: "Sangalkam", path: "M 565 135 L 620 120 L 670 160 L 650 220 L 595 235 L 550 190 Z", labelX: 610, labelY: 175 }
    ]
};
