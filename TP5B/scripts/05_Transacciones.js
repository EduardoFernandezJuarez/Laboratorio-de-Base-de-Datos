db.visita.countDocuments({ tipo_doc: "DNI", nro_doc: "35444555", sexo: "M" })
db.paciente.findOne({ tipo_doc: "DNI", nro_doc: "35444555", sexo: "M" }, { _id: 0, nombre: 1, telefono: 1, localidad: 1 })

//a) Commit: insertar una visita y actualizar el telefono del paciente


const sesionA = db.getMongo().startSession();
const bdA = sesionA.getDatabase("homeCareDB");
sesionA.startTransaction(OPCIONES_TX);
try {
  bdA.visita.insertOne({
    tipo_doc: "DNI", nro_doc: "35444555", sexo: "M", legajo: "LEG002",
    hora_Inicio: ISODate("2026-12-03T10:00:00-03:00"), estado: "programada"
  });
  bdA.paciente.updateOne(PAC, { $set: { telefono: "2994440000" } });
  sesionA.commitTransaction();
  print("Transaccion A confirmada (commit)");
} catch (e) {
  sesionA.abortTransaction();
  print("Transaccion A abortada: " + e.message);
} finally {
  sesionA.endSession();
}



//b) Rollback provocado: la segunda operacion viola el validador de paciente (localidad fuera del enum), por lo que se aborta todo

const sesionB = db.getMongo().startSession();
const bdB = sesionB.getDatabase("homeCareDB");
sesionB.startTransaction(OPCIONES_TX);
try {
  bdB.visita.insertOne({
    tipo_doc: "DNI", nro_doc: "35444555", sexo: "M", legajo: "LEG002",
    hora_Inicio: ISODate("2026-12-04T10:00:00-03:00"), estado: "programada"
  });
  print("Insert de la visita B hecho dentro de la transaccion (todavia no confirmado)");
  bdB.paciente.updateOne(PAC, { $set: { localidad: "Plottier" } }); // falla: no esta en el enum
  sesionB.commitTransaction();
  print("Transaccion B confirmada (no deberia llegar aca)");
} catch (e) {
  sesionB.abortTransaction();
  print("Transaccion B abortada (rollback): " + e.message);
} finally {
  sesionB.endSession();
}
