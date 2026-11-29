#Poblacion profesional
db.profesional.insertMany([
{ tipo_doc: "DNI", nro_doc: "45123456", sexo:"M", nombre: "Mariano", apellido: "Pérez",
legajo: "LEG001", fecha_nacimiento: ISODate("1999-03-14"), matricula: "MP12345", fecha_vencimiento_matricula: ISODate("2027-12-31"), telefono: "2994001111",
direccion: { calle: "Av. Argentina", numero: "450" },  
tipo_profesional: "medico", zonas: ["centro"], 
turnos: [ { hora_Inicio: ISODate("2026-11-01T08:00:00-03:00"), hora_Fin: ISODate("2026-11-01T12:00:00-03:00") } ],  
especialidades: ["clinica medica","cardiologia"]},

{ tipo_doc: "DNI", nro_doc: "42456789", sexo:"F", nombre: "Ana", apellido: "Gomez",
legajo: "LEG002", fecha_nacimiento: ISODate("2001-07-22"), matricula: "MP23456", fecha_vencimiento_matricula: ISODate("2029-06-30"), telefono: "2994002222",
direccion: { calle: "Av. Argentina", numero: "450" },  
tipo_profesional: "medico", zonas: ["norte"], 
turnos: [ { hora_Inicio: ISODate("2026-11-01T13:00:00-03:00"), hora_Fin: ISODate("2026-11-01T17:00:00-03:00") } ],  
especialidades: ["pediatria"]},

{ tipo_doc: "DNI", nro_doc: "29789012", sexo:"F", nombre: "Marina", apellido: "Fernandez", legajo: "LEG003", fecha_nacimiento: ISODate("1985-11-05"), matricula: "MP34567", fecha_vencimiento_matricula: ISODate("2028-01-15"), telefono: "2994003333", direccion: { calle: "Roca", numero: "120" },  
tipo_profesional: "enfermero", zonas: ["centro"], 
turnos: [ { hora_Inicio: ISODate("2026-11-02T08:00:00-03:00"), hora_Fin: ISODate("2026-11-02T12:00:00-03:00") } ],  
kits_recibidos: [{ id_kit: 1, fecha: ISODate("2026-08-20")}, { id_kit: 2, fecha: ISODate("2026-08-22")}]},

{ tipo_doc: "DNI", nro_doc: "31234567", sexo:"M", nombre: "Carlos", apellido: "Ruiz",
legajo: "LEG004", fecha_nacimiento: ISODate("1990-02-18"), matricula: "MP45678", fecha_vencimiento_matricula: ISODate("2028-09-30"), telefono: "2994004444",
direccion: { calle: "Belgrano", numero: "900" },  
tipo_profesional: "enfermero", zonas: ["sur"], 
turnos: [ { hora_Inicio: ISODate("2026-11-02T14:00:00-03:00"), hora_Fin: ISODate("2026-11-02T18:00:00-03:00") } ],  
kits_recibidos: [{ id_kit: 4, fecha: ISODate("2026-08-21")}, { id_kit: 6, fecha: ISODate("2026-08-26")}]},

{ tipo_doc: "DNI", nro_doc: "46345678", sexo:"X", nombre: "Mariana", apellido: "Sosa",
legajo: "LEG005", fecha_nacimiento: ISODate("2004-05-30"), matricula: "MP56789", fecha_vencimiento_matricula: ISODate("2027-03-20"), telefono: "2994005555",
direccion: { calle: "Sarmiento", numero: "330" },  
tipo_profesional: "nutricionista", zonas: ["este"], 
turnos: [ { hora_Inicio: ISODate("2026-11-03T09:00:00-03:00"), hora_Fin: ISODate("2026-11-03T13:00:00-03:00") } ]},

{ tipo_doc: "DNI", nro_doc: "28567890", sexo:"X", nombre: "Pablo", apellido: "Diaz",
legajo: "LEG006", fecha_nacimiento: ISODate("1982-09-10"), matricula: "MP67890", fecha_vencimiento_matricula: ISODate("2028-11-11"), telefono: "2994006666",
direccion: { calle: "Chile", numero: "210" },  
tipo_profesional: "psicologo", zonas: ["norte"]}
])

#Poblacion historia clinica
db.historia_clinica.insertMany([
{ tipo_doc: "DNI", nro_doc: "30111222", sexo:"F",
vacunas: ["Antigripal 2026"],
alergias: ["penicilina"],
antecedentes_medicos: ["Hipertension arterial controlada"]},

{ tipo_doc: "DNI", nro_doc: "28555666", sexo:"M",
vacunas: ["COVID-19 refuerzo"],
alergias: ["polvo ambiental"],
antecedentes_medicos: ["Diabetes tipo 2"]},

{ tipo_doc: "DNI", nro_doc: "40222333", sexo:"F",
vacunas: ["Antitetanica"],
alergias: ["aspirina"],
antecedentes_medicos: ["Cirugia de rodilla en 2019"]},

{ tipo_doc: "DNI", nro_doc: "35444555", sexo:"M",
vacunas: ["Antigripal 2026"],
alergias: ["mariscos"],
antecedentes_medicos: ["Fractura de cadera en 2020"]},

{ tipo_doc: "DNI", nro_doc: "41666777", sexo:"X",
vacunas: ["Hepatitis B"],
alergias: ["ninguna conocida"],
antecedentes_medicos: ["EPOC"]},

{ tipo_doc: "DNI", nro_doc: "32888999", sexo:"F",
vacunas: ["COVID-19 refuerzo"],
alergias: ["ninguna conocida"],
antecedentes_medicos: ["Asma infantil"]}
])


#Poblacion paciente
#Para poblarlo usamos las ids de las historias clinicas anteriormente insertadas
db.paciente.insertMany([
{ tipo_doc: "DNI", nro_doc: "30111222", sexo:"F", nombre: "Maria", apellido: "Lopez",
nro_afiliado: 1001, fecha_afiliado: ISODate("2015-01-10"), fecha_nacimiento: ISODate("1950-04-12"), localidad: "Neuquén", telefono: "2994111111",
direccion: { calle: "Mitre", numero: "234" },
contactos_emergencia: [{ nro_telefono: "2994111199", nombre: "Pedro", apellido: "Lopez", parentesco: "hijo/a" }],
obra_social: { id_obra_social: 1, tipo:  "prepaga", plan: "Plan 210", cobertura: "Cobertura integral con internacion y ambulatorio", estado: "activa", nombre: "OSDE" },
historia_clinica: ObjectId("6b0263bfac224da86265afb0")},

{ tipo_doc: "DNI", nro_doc: "28555666", sexo:"M", nombre: "Jorge", apellido: "Martinez",
nro_afiliado: 1002, fecha_afiliado: ISODate("2010-06-15"), fecha_nacimiento: ISODate("1945-08-30"), localidad: "Cipolletti", telefono: "2994222222",
direccion: { calle: "Alsina", numero: "567" },
contactos_emergencia: [{ nro_telefono: "2994222299", nombre: "Marta", apellido: "Ibanez", parentesco: "esposo/a" }],
obra_social: { id_obra_social: 2, tipo: "estatal", plan: "PAMI Basico", cobertura: "Cobertura para jubilados y pensionados", estado: "activa", nombre: "PAMI" },
historia_clinica: ObjectId("6b0263bfac224da86265afb1")},

{ tipo_doc: "DNI", nro_doc: "40222333", sexo:"F",nombre: "Sofia", apellido: "Torres",
nro_afiliado: 1003, fecha_afiliado: ISODate("2020-03-01"), fecha_nacimiento: ISODate("2001-12-01"), localidad: "Allen", telefono: "2994333333",
direccion: { calle: "Yrigoyen", numero: "89" },
contactos_emergencia: [{ nro_telefono: "2994444499", nombre: "Lucia", apellido: "Suarez", parentesco: "hermano/a" }],
obra_social: { id_obra_social: 3, tipo: "prepaga", plan: "Bronce", cobertura: "Cobertura ambulatoria y guardia", estado: "activa", nombre: "Swiss Medical" },
historia_clinica: ObjectId("6b0263bfac224da86265afb2")},

{ tipo_doc: "DNI", nro_doc: "35444555", sexo:"M",nombre: "Diego", apellido: "Suarez",
nro_afiliado: 1004, fecha_afiliado: ISODate("2018-09-22"), fecha_nacimiento: ISODate("1988-06-20"), localidad: "General Roca", telefono: "2994444444",
direccion: { calle: "Colon", numero: "145" },
contactos_emergencia: [{ nro_telefono: "2994666699", nombre: "Sergio", apellido: "Nunez", parentesco: "hijo/a" }],
obra_social: { id_obra_social: 4, tipo: "sindical", plan: "Plan unico", cobertura: "Cobertura sindical de comercio", estado: "activa", nombre: "OSECAC" },
historia_clinica: ObjectId("6b0263bfac224da86265afb3")},

{ tipo_doc: "DNI", nro_doc: "41666777", sexo:"X",nombre: "Alex", apellido: "Fernandez",
nro_afiliado: 1005, fecha_afiliado: ISODate("2022-11-05"), fecha_nacimiento: ISODate("2001-02-14"), localidad: "Neuquén", telefono: "2994555555",
direccion: { calle: "Pellegrini", numero: "300" },
contactos_emergencia: [{ nro_telefono: "2994888899", nombre: "Carla", apellido: "Rivas", parentesco: "madre" }],
obra_social: { id_obra_social: 5, tipo: "estatal/provincial", plan: "ISSN Basico", cobertura: "Cobertura para empleados publicos de Neuquen", estado: "activa", nombre: "ISSN" },
historia_clinica: ObjectId("6b0263bfac224da86265afb4")},

{ tipo_doc: "DNI", nro_doc: "32888999", sexo:"F",nombre: "Valeria", apellido: "Paz",
nro_afiliado: 1006, fecha_afiliado: ISODate("2008-02-09"), fecha_nacimiento: ISODate("1958-01-27"), localidad: "Bariloche", telefono: "2994666666",
direccion: { calle: "Lamadrid", numero: "98" },
contactos_emergencia: [{ nro_telefono: "2994999999", nombre: "Andrea", apellido: "Ibarra", parentesco: "madre" }],
obra_social: { id_obra_social: 2, tipo: "estatal", plan: "PAMI Basico", cobertura: "Cobertura para jubilados y pensionados", estado: "activa", nombre: "PAMI" },
historia_clinica: ObjectId("6b0263bfac224da86265afb5")}
])

#Poblacion Farmacia
db.farmacia.insertMany([
{ direccion: "Av. Argentina 100", telefono: "2994100100", 
medicamentos: [{nombre: "Amoxicilina 500mg", tipo: "antibiotico", stock: 50}, {nombre: "Ibuprofeno 400mg", tipo: "antiinflamatorio", stock: 40}],
kits: [{ id_kit: 1, tipo: "diagnostico", stock: 20}, { id_kit: 2, tipo: "curacion", stock: 12}]},

{ direccion: "San Martin 500", telefono: "2994200200", 
medicamentos: [{ nombre: "Paracetamol 500mg", tipo: "analgesico", stock: 60}],
kits: [{ id_kit: 3, tipo: "curacion", stock: 10}, { id_kit: 4, tipo: "atencion", stock: 2}]},

{ direccion: "Roca 850", telefono: "2994300300", 
medicamentos: [{ nombre: "Omeprazol 20mg", tipo: "antiacido", stock: 25}, { nombre: "Enalapril 10mg", tipo: "antihipertensivo", stock: 30}],
kits: [{ id_kit: 1, tipo: "diagnostico", stock: 10}, { id_kit: 2, tipo: "atencion", stock: 15}]},

{ direccion: "Alberdi 220", telefono: "2994400400", 
medicamentos: [{ nombre: "Metformina 850mg", tipo: "antidiabetico", stock: 20}],
kits: [{ id_kit: 5, tipo: "emergencia", stock: 7}, { id_kit: 6, tipo: "curacion", stock: 12}]},

{ direccion: "Olascoaga 610", telefono: "2994500500", 
medicamentos: [{ nombre: "Heparina sodica", tipo: "anticoagulante", stock: 10}],
kits: [{ id_kit: 3, tipo: "medicacion", stock: 20}, { id_kit: 2, tipo: "medicacion", stock: 9}]},

{ direccion: "Tucuman 123", telefono: "2994700500", 
medicamentos: [{ nombre: "Clonazepam 0.5mg", tipo: "ansiolitico", stock: 15}],
kits: [{ id_kit: 1, tipo: "atencion", stock: 14}, { id_kit: 4, tipo: "medicacion", stock: 12}]}
])


#Poblacion Visita
db.visita.insertMany([
{ tipo_doc: "DNI", nro_doc: "30111222", sexo:"F", legajo: "LEG003", hora_Inicio: ISODate("2025-11-02T09:00:00-03:00"), hora_Fin: ISODate("2025-11-02T09:45:00-03:00"), estado: "cancelada"},
{ tipo_doc: "DNI", nro_doc: "28555666", sexo:"M", legajo: "LEG004", hora_Inicio: ISODate("2026-11-04T14:00:00-03:00"), hora_Fin: ISODate("2026-11-04T14:30:00-03:00"), estado: "fallada"},
{ tipo_doc: "DNI", nro_doc: "40222333", sexo:"F", legajo: "LEG001", hora_Inicio: ISODate("2024-11-05T10:00:00-03:00"), hora_Fin: ISODate("2024-11-05T10:30:00-03:00"), estado: "cancelada"},
{ tipo_doc: "DNI", nro_doc: "35444555", sexo:"M", legajo: "LEG002", hora_Inicio: ISODate("2026-11-30T10:00:00-03:00"), hora_Fin: ISODate("2026-11-30T11:00:00-03:00"), estado: "cancelada"},
{ tipo_doc: "DNI", nro_doc: "41666777", sexo:"X", legajo: "LEG005", hora_Inicio: ISODate("2026-11-23T10:00:00-03:00"), estado: "pendiente de reasignacion"},
{ tipo_doc: "DNI", nro_doc: "32888999", sexo:"F", legajo: "LEG006", hora_Inicio: ISODate("2026-11-05T10:00:00-03:00"), hora_Fin: ISODate("2026-11-05T10:30:00-03:00"), estado: "realizada"},
{ tipo_doc: "DNI", nro_doc: "40222333", sexo:"F", legajo: "LEG001", hora_Inicio: ISODate("2024-11-23T14:00:00-03:00"), estado: "pendiente de reasignacion"},
{ tipo_doc: "DNI", nro_doc: "35444555", sexo:"M", legajo: "LEG002", hora_Inicio: ISODate("2026-11-30T12:00:00-03:00"), estado: "programada"},
{ tipo_doc: "DNI", nro_doc: "41666777", sexo:"X", legajo: "LEG005", hora_Inicio: ISODate("2026-11-23T09:00:00-03:00"), estado: "pendiente de reasignacion"},
{ tipo_doc: "DNI", nro_doc: "32888999", sexo:"F", legajo: "LEG006", hora_Inicio: ISODate("2026-12-01T15:00:00-03:00"), estado: "programada"}])


#Poblacion Evolucion 
#Para poblarlo usamos los id de las historias clínicas y las visitas
db.evolucion.insertMany([
{ nro_evolucion: 1, estado_paciente: "Estable", diagnostico: "Cierre de herida completo", id_historia_clinica: ObjectId("6b0263bfac224da86265afb2"), legajo: "LEG001", medico:"LEG001", id_visita: ObjectId("6b03a3c1604da7a2f98bc9cf"), 
indicaciones: [{ id_indicacion: 1, dosis: "1 comprimido por dia", via: "oral", fecha: ISODate("2026-11-20"), enfermero: "LEG003", medicamentos: ["Ibuprofeno 400mg"]}],
lesiones: [{ id_lesion: 1, area: "Pierna derecha", tamanio: "5 cm", grado: "leve", tipo: "abrasion", detalle_curacion: "Limpieza y cambio de gasa", id_kit: [2]}]},

{ nro_evolucion: 1, estado_paciente: "Mejorando", id_historia_clinica: ObjectId("6b0263bfac224da86265afb0"), legajo: "LEG003", id_visita: ObjectId("6b03a3c1604da7a2f98bc9cd"), 
indicaciones: [{ id_indicacion: 2, dosis: "500 mg cada 8 horas", via: "oral", fecha: ISODate("2026-11-20"), enfermero: "LEG003", medicamentos: ["Amoxicilina 500mg"]}],
lesiones: [{ id_lesion: 2, area: "Brazo izquierdo", tamanio: "3 cm", grado: "moderado", tipo: "cortante", detalle_curacion: "Sutura y desinfeccion", id_kit: [1]}]},

{ nro_evolucion: 1, estado_paciente: "Con dolor", diagnostico: "Contusion leve en miembro inferior", id_historia_clinica: ObjectId("6b0263bfac224da86265afb3"), legajo: "LEG002", medico:"LEG002", id_visita: ObjectId("6b03a3c1604da7a2f98bc9d0"), 
indicaciones: [{ id_indicacion: 3, dosis: "10 mg", via: "intravenosa", fecha: ISODate("2026-11-21"), enfermero: "LEG004", medicamentos: ["Paracetamol 500mg"]}]},

{ nro_evolucion: 1, estado_paciente: "Estable", id_historia_clinica: ObjectId("6b0263bfac224da86265afb1"), legajo: "LEG004", id_visita: ObjectId("6b03a3c1604da7a2f98bc9ce"), 
indicaciones: [{ id_indicacion: 4, dosis: "Aplicacion topica 2 veces al dia", via: "topica", fecha: ISODate("2026-11-21"), enfermero: "LEG004", medicamentos: ["Omeprazol 20mg"]}]},

{ nro_evolucion: 1, estado_paciente: "Empeorando", id_historia_clinica: ObjectId("6b0263bfac224da86265afb4"), legajo: "LEG005", id_visita: ObjectId("6b03a3c1604da7a2f98bc9d1"), 
lesiones: [{ id_lesion: 3, area: "Espalda", tamanio: "8 cm", grado: "grave", tipo: "quemadura", detalle_curacion: "Curacion con antiseptico", id_kit: [4]}, { id_lesion: 4, area: "Talon", tamanio: "6 cm", grado: "grave", tipo: "ulcera", detalle_curacion: "Curacion de ulcera por presion", id_kit: [3]}]},

{ nro_evolucion: 1, estado_paciente: "Estable", id_historia_clinica: ObjectId("6b0263bfac224da86265afb5"), legajo: "LEG006",  id_visita: ObjectId("6b03a3c1604da7a2f98bc9d2"), 
indicaciones: [{ id_indicacion: 5, dosis: "5 mg en caso de dolor", via: "sublingual", fecha: ISODate("2026-11-23"), enfermero: "LEG003", medicamentos: ["Enalapril 10mg"]}]}
])

