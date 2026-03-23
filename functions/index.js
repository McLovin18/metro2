const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();

exports.setUserRoleOnCreate = functions.auth.user().onCreate(async (user) => {
  // Asigna el claim 'rol: cliente' a todos los nuevos usuarios
  await admin.auth().setCustomUserClaims(user.uid, { rol: "cliente" });
  console.log(`Rol 'cliente' asignado a ${user.uid}`);
});
