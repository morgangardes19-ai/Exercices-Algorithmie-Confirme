// ================== EXERCICE 1 : Boucle for =====================
// let symbole = "*"
// let message = "";

// for (let index = 1; index <= 5; index++) {
//    message += `${symbole.repeat(index)} \n`;
// }
// console.log(message)
// ================================================================

// ================== EXERCICE 2 : Boucle forEach =================
// let heros = ["Spiderman", "Captain America", "Wolverine", "Superman" ];
// let message = "";

// heros.forEach(hero => {
//     message += `Je suis fan de ${hero}\n`
// });
// console.log(message)
// ================================================================

// ===================== EXERCICE 3 / Boucle while ================
// let decompte = 10;
// let message = "";

// while (decompte > 0) {
//    message += `${decompte} \n`;
//    decompte--;
// }
// if (decompte === 0) {
//     console.log(`${message} \n Décollage !`);
// }
// ================================================================

// ================ EXERCICE 4 : Boucles combinées ================
// function repetition(stringToRepeat, nombreRepetition) {
//   let resultat = "";
//   for (let index = 0; index < nombreRepetition; index++) {
//     resultat += `${stringToRepeat} `;
//   }
//   return resultat;
// }

// let prenoms = ["Lou", "Lou2", "Lou3"];
// let message = "";

// prenoms.forEach((prenom, key) => {
//   message += `${repetition(prenom, key + 1)}\n`;
// });

// console.log(message);
// // ================================================================

// =================== EXERCICE 5.1 ========================
// let nombre = -1;
//    while (nombre != 2) {
//       nombre = parseInt(prompt("Donnez un nombre compris entre 1 et 3."));
//       if (nombre != 2) {
//          alert("Réessayez.")
//       }
//    }

// alert("Vous avez le bon chiffre.");
// =========================================================

// =================== EXERCICE 5.2 ========================            =====> OK
// let nombre = -1;

// while (nombre <= 10 || nombre >= 20) {
//    nombre = parseInt(prompt("Donnez un nombre entre 10 et 20"));

//   if (nombre < 10) {
//     alert("Plus grand !");
//   }
//   if (nombre > 20) {
//     alert("Plus petit !");
//   }
// }
// alert("Vous avez un bon chiffre.");
//==========================================================

// ================== EXERCICE 5.3 =========================     
// let nombre = parseInt(prompt("Donnez un nombre."));
// let valeur = nombre + 10; 
// let message = "";                         
// while (nombre < valeur) {
//   nombre += 1;
//   message += `${nombre} \n`;
// }
// console.log(message);
// // =========================================================

// =================== EXERCICE 5.4 ========================
// let message = "";
// let nombre = parseInt(prompt("Donnez un nombre."));
// let valeur = nombre + 10; 

// for (let index = nombre +1; index <= valeur; index++) {
//     message += `${index} \n`;  
// }
// console.log(message);
// =========================================================

// ================== EXERCICE 5.5 =========================
// let demande = prompt("Donnez un nombre.");
// let tableMultiply = "";

// for (let index = 1; index <= 10; index++) {
//    tableMultiply += `${demande}*${index} = ${demande * index}\n`;
// }
// console.log(tableMultiply);
// ========================================================

// ================= EXERCICE 5.6 =========================
// let nombre = parseInt(prompt("Saisisez un nombre."));
// let resultat = 0;
// let message = "";

// for (let index = 1; index <= nombre; index++) {
//     // console.log(index);
//     resultat += index;
//     if (index === nombre) {
//         message += `${index} = `;
//         // continue;
//     }
//     else message += `${index} + `;
//         // message += `${index} + `;
// }
// // console.log(resultat);
// console.log(message + resultat);
// ========================================================

// ================== EXERXICE 5.7 ===========================
// let nombre = parseInt(prompt("Saisisez un nombre."));
// let resultat = 1;
// let message = `${resultat} * `;

// for (let index = 2; index <= nombre; index++) {
//     // console.log(index);
//     resultat *= index;
//     if (index === nombre) {
//         message += `${index} = `;
//         // continue;
//     }
//     else message += `${index} * `;
//         // message += `${index} + `;
// }
// // console.log(resultat);
// console.log(message + resultat);
// ===========================================================

// ====================== EXERCICE 5.8 =======================

// ===========================================================

//  ======================= EXERCICE 5.9 =====================

// ===========================================================

// =========================== EXERCICE 5.10 =================

// ===========================================================

// ======================== EXERCICE 5.11 =====================

// ============================================================

// ======================== EXERCICE 5.12 =====================

// ============================================================
